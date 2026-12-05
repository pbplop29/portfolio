"use client";

import { useEffect, useRef } from "react";
import { de } from "@/data/countryNames";
import { useLanguage } from "@/context/LanguageContext";
import { places, route } from "@/data/timeline";
import { tOf } from "@/lib/journey";
import { clamp, ease, onLeg, pts } from "@/lib/map";
import { subscribe } from "@/lib/stage";

const LEGS = route.length - 1;

// The whole route as a fixed backdrop: the camera rests on each place and pulls out to follow the
// marker while the timeline travels between two of them. Drawn imperatively, never via React state.
export default function MapBg() {
  const { lang } = useLanguage();
  const langRef = useRef(lang);
  langRef.current = lang;
  const redraw = useRef<() => void>(() => {});
  useEffect(() => redraw.current(), [lang]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvasRef.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    let alive = true;
    let W = 0;
    let H = 0;
    let dpr = 1;
    let ink = "238,238,238";
    let route$ = "240,101,58";
    let family = "sans-serif";
    let t = 0;
    type Shape = { lived: boolean; p: Path2D; b: [number, number, number, number] };
    let paths: (Shape & { n: string; c: [number, number]; a: number })[] = [];
    let low: Shape[] = [];

    const render = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, c.width, c.height);
      if (!W || !H) return;
      const i = Math.min(LEGS - 1, Math.max(0, Math.floor(t)));
      const e = ease(clamp(t - i));
      const a = pts[i];
      const b = pts[i + 1];
      const car = onLeg(i, e);
      const s = Math.sin(Math.PI * e);
      const rest = H > W ? 800 : 640;
      const fit = Math.max(Math.abs(b[0] - a[0]) * 1.9, Math.abs(b[1] - a[1]) * 1.9 * (W / H), rest);
      const viewW = rest + (fit - rest) * s;
      const k = W / viewW;
      const cx = car.x + ((a[0] + b[0]) / 2 - car.x) * s;
      const cy = car.y + ((a[1] + b[1]) / 2 - car.y) * s;
      ctx.setTransform(dpr * k, 0, 0, dpr * k, dpr * (W / 2 - cx * k), dpr * (H / 2 - cy * k));
      ctx.lineJoin = "round";

      // graticule
      ctx.lineWidth = 1 / k;
      ctx.strokeStyle = `rgba(${ink},0.035)`;
      ctx.beginPath();
      for (let lon = 0; lon <= 100; lon += 10) {
        const x = (lon - 4) * 24;
        ctx.moveTo(x, -4000);
        ctx.lineTo(x, 4000);
      }
      for (let lat = 0; lat <= 60; lat += 10) {
        const y = (Math.asinh(Math.tan((58 * Math.PI) / 180)) - Math.asinh(Math.tan((lat * Math.PI) / 180))) * ((24 * 180) / Math.PI);
        ctx.moveTo(-4000, y);
        ctx.lineTo(4000, y);
      }
      ctx.stroke();

      // borders, the countries lived in a little stronger
      ctx.lineWidth = 0.9 / k;
      ctx.strokeStyle = `rgba(${ink},0.09)`;
      // only what is on screen, and the coarse outlines while the whole route is in view
      const vx0 = cx - viewW / 2;
      const vx1 = cx + viewW / 2;
      const vy0 = cy - (viewW * H) / W / 2;
      const vy1 = cy + (viewW * H) / W / 2;
      const set = (k < 1.1 && low.length ? low : paths).filter((x) => x.b[2] >= vx0 && x.b[0] <= vx1 && x.b[3] >= vy0 && x.b[1] <= vy1);
      for (const x of set) if (!x.lived) ctx.stroke(x.p);
      ctx.lineWidth = 1.3 / k;
      ctx.strokeStyle = `rgba(${ink},0.22)`;
      for (const x of set) if (x.lived) ctx.stroke(x.p);

      // names of the countries lived in, only where the country is big enough on screen to hold its name
      ctx.font = `500 ${10.5 / k}px ${family}`;
      ctx.textAlign = "center";
      ctx.fillStyle = `rgba(${ink},0.3)`;
      for (const x of paths) {
        if (!x.lived) continue;
        const name = (langRef.current === "de" ? de[x.n] ?? x.n : x.n).toUpperCase();
        if (Math.sqrt(x.a) * k < ctx.measureText(name).width * k * 1.1) continue;
        if (Math.abs(x.c[0] - cx) > viewW * 0.55 || Math.abs(x.c[1] - cy) > (viewW * 0.55 * H) / W) continue;
        ctx.fillText(name, x.c[0], x.c[1]);
      }
      ctx.textAlign = "start";

      // the route: dashed ahead, solid behind
      ctx.setLineDash([5 / k, 6 / k]);
      ctx.lineWidth = 1 / k;
      ctx.strokeStyle = `rgba(${route$},0.6)`;
      for (let l = 0; l < LEGS; l++) {
        ctx.beginPath();
        for (let st = 0; st <= 60; st++) {
          const q = onLeg(l, st / 60);
          st ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y);
        }
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.lineWidth = 2 / k;
      ctx.strokeStyle = `rgb(${route$})`;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let l = 0; l <= i; l++) {
        const end = l < i ? 1 : e;
        for (let st = 1; st <= 60 * end; st++) {
          const q = onLeg(l, st / 60);
          ctx.lineTo(q.x, q.y);
        }
        const q = onLeg(l, end);
        ctx.lineTo(q.x, q.y);
        if (l < i) ctx.moveTo(q.x, q.y);
      }
      ctx.stroke();

      // places: a plus mark and a name
      ctx.font = `500 ${12.5 / k}px ${family}`;
      ctx.textBaseline = "alphabetic";
      route.forEach((key, n) => {
        const [x, y] = pts[n];
        if (Math.abs(x - cx) > viewW * 0.55 || Math.abs(y - cy) > (viewW * 0.55 * H) / W) return;
        const mine = Math.abs(n - t) < 0.5;
        const sz = (mine ? 7 : 4.5) / k;
        ctx.lineWidth = (mine ? 1.6 : 1) / k;
        ctx.strokeStyle = `rgba(${route$},${mine ? 1 : 0.7})`;
        ctx.beginPath();
        ctx.moveTo(x - sz, y);
        ctx.lineTo(x + sz, y);
        ctx.moveTo(x, y - sz);
        ctx.lineTo(x, y + sz);
        ctx.stroke();
        ctx.fillStyle = `rgba(${ink},${mine ? 0.8 : 0.45})`;
        ctx.textAlign = "right";
        ctx.fillText(places[key].name, x - 11 / k, y - 9 / k);
        ctx.textAlign = "start";
      });

      // the marker
      const m = 10 / k;
      ctx.lineWidth = 2.6 / k;
      ctx.strokeStyle = `rgb(${route$})`;
      ctx.beginPath();
      ctx.moveTo(car.x - m, car.y);
      ctx.lineTo(car.x + m, car.y);
      ctx.moveTo(car.x, car.y - m);
      ctx.lineTo(car.x, car.y + m);
      ctx.stroke();
      ctx.lineWidth = 1 / k;
      ctx.beginPath();
      ctx.arc(car.x, car.y, 6 / k, 0, Math.PI * 2);
      ctx.stroke();
    };

    const readTheme = () => {
      const m = getComputedStyle(c).color.match(/[\d.]+/g);
      if (m) ink = `${m[0]},${m[1]},${m[2]}`;
      const h = getComputedStyle(c).getPropertyValue("--route").trim().replace("#", "");
      if (h.length === 6) route$ = [0, 2, 4].map((n) => parseInt(h.slice(n, n + 2), 16)).join(",");
      family = getComputedStyle(document.body).fontFamily;
      render();
    };
    const size = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = c.clientWidth;
      H = c.clientHeight;
      c.width = Math.round(W * dpr);
      c.height = Math.round(H * dpr);
      render();
    };

    // the camera glides toward where the scroll says we are, so jumps and hard stops never snap
    let target = 0;
    let raf = 0;
    let last = 0;
    const glide = (now: number) => {
      raf = 0;
      const dt = Math.min(0.25, Math.max(0, now - last) / 1000);
      last = now;
      const d = target - t;
      // frame-rate independent: about 0.07s to close most of the gap, however slow the frames are
      t = Math.abs(d) < 0.0004 ? target : t + d * (1 - Math.exp(-dt / 0.07));
      render();
      if (t !== target) raf = requestAnimationFrame(glide);
    };
    const off = subscribe((f) => {
      target = tOf(f);
      if (!raf && target !== t) {
        last = performance.now();
        raf = requestAnimationFrame(glide);
      }
    });
    redraw.current = render;
    readTheme();
    size();
    import("@/data/mapData").then((m) => {
      if (!alive) return;
      paths = m.countries.map((x) => ({ n: x.n, lived: x.lived, p: new Path2D(x.d), c: x.c, a: x.a, b: x.b }));
      low = m.countriesLow.map((x) => ({ lived: x.lived, p: new Path2D(x.d), b: x.b }));
      render();
    });
    const ro = new ResizeObserver(size);
    ro.observe(c);
    document.fonts?.ready.then(readTheme);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      off();
      ro.disconnect();
    };
  }, []);

  return (
    <div className="tone-a fixed inset-0 z-0 bg-paper text-ink" aria-hidden>
      <canvas ref={canvasRef} className="h-full w-full text-ink" />
    </div>
  );
}
