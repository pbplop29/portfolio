"use client";

import Lenis from "lenis";
import { useEffect, useRef } from "react";

// A "scene" is a tall wrapper holding a sticky, viewport-high stage. While the stage is pinned,
// progress runs 0 to 1. One scroll loop drives every scene and the fixed frame imperatively,
// so React never re-renders while scrolling.

export interface SceneMeta {
  id: string;
  kind: "hero" | "journey" | "finish";
}

interface Scene {
  el: HTMLElement;
  meta: SceneMeta;
  onProgress: (p: number) => void;
  top: number;
  h: number;
  last: number;
}

export interface Frame {
  sy: number;
  max: number;
  meta: SceneMeta;
  p: number;
  /** progress through the whole page, 0 to 1 */
  total: number;
}

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const scenes: Scene[] = [];
const listeners = new Set<(f: Frame) => void>();
let lenis: Lenis | null = null;
let started = false;
let vh = 0;
let max = 0;

function measure() {
  vh = window.innerHeight;
  max = Math.max(0, document.documentElement.scrollHeight - vh);
  for (const s of scenes) {
    s.top = s.el.getBoundingClientRect().top + window.scrollY;
    s.h = s.el.offsetHeight;
  }
  scenes.sort((a, b) => a.top - b.top);
}

function update() {
  if (!scenes.length) return;
  const sy = lenis ? lenis.animatedScroll : window.scrollY;
  let cur = scenes[0];
  for (const s of scenes) {
    const p = clamp((sy - s.top) / Math.max(1, s.h - vh));
    const near = sy > s.top - vh && sy < s.top + s.h + vh;
    // the journey also reads where things sit on screen, so it runs on every scroll while near, even after its own progress has maxed out
    if ((near && (s.meta.kind === "journey" || Math.abs(p - s.last) > 0.00025)) || (!near && p !== s.last)) {
      s.last = p;
      s.onProgress(p);
    }
    if (s.top <= sy + vh * 0.5) cur = s;
  }
  const p = clamp((sy - cur.top) / Math.max(1, cur.h - vh));
  const frame: Frame = { sy, max, meta: cur.meta, p, total: max ? clamp(sy / max) : 0 };
  listeners.forEach((fn) => fn(frame));
}

function start() {
  if (started) return;
  started = true;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
    lenis.on("scroll", update);
    const tick = (t: number) => {
      // one bad frame must never end the loop, or the whole page stops following the scroll
      try {
        lenis?.raf(t);
      } catch (e) {
        console.error("[stage]", e);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  } else {
    window.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
  }
  const remeasure = () => {
    measure();
    update();
  };
  window.addEventListener("resize", remeasure);
  new ResizeObserver(remeasure).observe(document.body);
  document.fonts?.ready.then(remeasure);
}

export function addScene(el: HTMLElement, meta: SceneMeta, onProgress: (p: number) => void) {
  const scene: Scene = { el, meta, onProgress, top: 0, h: 0, last: -1 };
  scenes.push(scene);
  start();
  measure();
  update();
  return () => {
    scenes.splice(scenes.indexOf(scene), 1);
  };
}

export function subscribe(fn: (f: Frame) => void) {
  listeners.add(fn);
  update();
  return () => {
    listeners.delete(fn);
  };
}

// roll to a scene (or any element) by id; `at` is how far into a scene (0 to 1)
export function jumpTo(id: string, at = 0) {
  const s = scenes.find((x) => x.meta.id === id);
  const el = s ? null : document.getElementById(id);
  if (!s && !el) return;
  const y = s ? s.top + Math.max(0, s.h - vh) * at + (at === 0 ? 2 : 0) : el!.getBoundingClientRect().top + window.scrollY - 100;
  if (lenis) lenis.scrollTo(y, { duration: 1.8, easing: (x) => 1 - Math.pow(1 - x, 4) });
  else window.scrollTo({ top: y });
}

// 1 is normal; below 1 the wheel moves the page less, for stretches that should not be skimmed past
export function setScrollSpeed(m: number) {
  if (lenis) lenis.options.wheelMultiplier = m;
}

export function useScene<T extends HTMLElement>(meta: SceneMeta, onProgress: (p: number) => void) {
  const ref = useRef<T>(null);
  const cb = useRef(onProgress);
  cb.current = onProgress;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return addScene(el, meta, (p) => cb.current(p));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [meta.id]);
  return ref;
}
