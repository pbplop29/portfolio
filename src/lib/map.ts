import { places, route } from "@/data/timeline";

// must match scripts/build-map.mjs (Mercator, 24 map units per degree of longitude)
const LON0 = 4;
const LAT0 = 58;
const PER = 24;
const R = (PER * 180) / Math.PI;
const my = (lat: number) => Math.asinh(Math.tan((lat * Math.PI) / 180));

export const project = (lon: number, lat: number): [number, number] => [(lon - LON0) * PER, (my(LAT0) - my(lat)) * R];
export const pts = route.map((k) => project(places[k].lon, places[k].lat));

// each leg is a quadratic curve bowed like a flight arc
export const legCtrl = pts.slice(1).map((b, i): [number, number] => {
  const a = pts[i];
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  return [(a[0] + b[0]) / 2 - (dy / len) * len * 0.2, (a[1] + b[1]) / 2 + (dx / len) * len * 0.2];
});

// point and heading on leg i at fraction f
export function onLeg(i: number, f: number) {
  const [a, c, b] = [pts[i], legCtrl[i], pts[i + 1]];
  const m = 1 - f;
  return {
    x: m * m * a[0] + 2 * m * f * c[0] + f * f * b[0],
    y: m * m * a[1] + 2 * m * f * c[1] + f * f * b[1],
  };
}

// part sine in-out, part linear: no rush mid-leg, and the marker is already moving the moment a leg begins
export const ease = (x: number) => 0.35 * x + 0.65 * (0.5 - Math.cos(Math.PI * x) / 2);
export const clamp = (x: number) => Math.min(1, Math.max(0, x));
