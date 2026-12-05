"use client";

import { useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ui } from "@/data/i18n";
import { clamp } from "@/lib/map";
import { useScene } from "@/lib/stage";

const meta = { id: "finish", kind: "finish" as const };

export default function Finish() {
  const { lang } = useLanguage();
  const head = useRef<HTMLHeadingElement>(null);
  const side = useRef<HTMLDivElement>(null);

  const ref = useScene<HTMLElement>(meta, (p) => {
    const f = clamp(p * 4);
    if (head.current) head.current.style.transform = `translate3d(0, ${(1 - f) * 6}vh, 0)`;
    if (side.current) side.current.style.opacity = String(clamp((p - 0.1) * 4));
  });

  return (
    <section id="finish" ref={ref} className="scene tone-a" style={{ height: "150vh" }} aria-label={ui.finishHead[lang]}>
      <div className="stage axes">
        <h2
          ref={head}
          className="t-place absolute left-[12px] top-[88px] md:left-[18px] md:top-1/2 md:-translate-y-[58%]"
          style={{ ["--len" as string]: 8.6 }}
        >
          {ui.finishHead[lang]}
        </h2>
        <div
          ref={side}
          className="absolute inset-x-[16px] bottom-[56px] opacity-0 md:inset-x-auto md:bottom-auto md:right-[22px] md:top-1/2 md:w-[min(33vw,520px)] md:-translate-y-1/2"
        >
          <p className="t-title">{ui.finishSeek[lang]}</p>
        </div>
      </div>
    </section>
  );
}
