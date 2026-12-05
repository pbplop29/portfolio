"use client";

import { useRef } from "react";
import { clamp } from "@/lib/map";
import { useScene } from "@/lib/stage";

const meta = { id: "hero", kind: "hero" as const };

export default function Hero() {
  const mark = useRef<HTMLDivElement>(null);
  const cue = useRef<HTMLDivElement>(null);

  const ref = useScene<HTMLElement>(meta, (p) => {
    if (mark.current) mark.current.style.transform = `translate3d(0, ${-p * 16}vh, 0)`;
    if (cue.current) cue.current.style.opacity = String(1 - clamp(p * 6));
  });

  return (
    <section id="top" ref={ref} className="scene tone-a" style={{ height: "170vh" }}>
      <div className="stage axes">
        <div ref={mark} className="absolute left-[0.9vw] top-[58px] md:top-[62px]">
          <h1 className="t-mark">
            <span className="block">Biplov</span>
            <span className="block">Pokhrel</span>
          </h1>
        </div>
        <div
          ref={cue}
          className="absolute bottom-[26px] left-1/2 flex -translate-x-1/2 flex-col items-center gap-3"
          style={{ color: "var(--route)" }}
          aria-hidden
        >
          <div className="cue-drop flex flex-col items-center gap-3">
            <span className="cue-mouse" />
            <span className="cue-chev" />
          </div>
        </div>
      </div>
    </section>
  );
}
