"use client";

import { Fragment, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { tech } from "@/data/techLogos";
import { chapters, kindLabel, legs, places, stacks } from "@/data/timeline";
import { jt } from "@/lib/journey";
import { clamp } from "@/lib/map";
import { setScrollSpeed, useScene } from "@/lib/stage";

// longer legs get a longer stretch of scroll: about 130vh for 280 km, 220vh for the 7,100 km flight home
const gapVh = (km: number) => 115 + 105 * Math.sqrt(km / 7200);

// how much the wheel moves the page through a place (1 is normal); only Bangalore is slowed
const wheelThrough: Record<string, number> = { bangalore: 0.35 };

const meta = { id: "timeline", kind: "journey" as const };

// The plain timeline, by place. Between two places sits a tall gap: while it scrolls past,
// the map behind travels from one place to the next.
export default function Timeline() {
  const { lang } = useLanguage();
  const gaps = useRef<(HTMLDivElement | null)[]>([]);
  const groups = useRef<Record<string, HTMLElement | null>>({});
  const boards = useRef<Record<string, HTMLElement | null>>({});
  const shown = useRef<Record<string, boolean>>({});
  const slowed = useRef(1);

  const ref = useScene<HTMLElement>(meta, () => {
    const line = window.innerHeight * 0.5;
    let t = 0;
    gaps.current.forEach((g, i) => {
      if (!g) return;
      const r = g.getBoundingClientRect();
      if (r.bottom <= line) t = i + 1;
      else if (r.top < line) t = i + clamp((line - r.top) / r.height);
    });
    jt.v = t;

    // each place's tech starts popping in a little before its heading reaches the middle, so a quick scroll still
    // meets it, and the wheel eases off from the moment a slowed place comes into view until it has gone by
    const vh = window.innerHeight;
    let speed = 1;
    for (const base of Object.keys(stacks)) {
      const r = groups.current[base]?.getBoundingClientRect();
      const inside = !!r && r.bottom >= line;
      const on = inside && r.top <= vh * 0.72;
      if (inside && r.top <= vh * 1.15) speed = Math.min(speed, wheelThrough[base] ?? 1);
      if (on !== !!shown.current[base]) {
        shown.current[base] = on;
        const b = boards.current[base];
        if (b) b.dataset.on = String(on);
      }
    }
    if (speed !== slowed.current) {
      slowed.current = speed;
      setScrollSpeed(speed);
    }
  });

  return (
    <section ref={ref} className="tone-a relative z-10 text-ink">
      {chapters.map((c, i) => {
        const place = places[c.base];
        return (
          <Fragment key={c.base}>
            <div
              id={`ch-${c.base}`}
              ref={(el) => {
                groups.current[c.base] = el;
              }}
              className={`px-[16px] md:ml-[50%] md:w-[min(40vw,560px)] md:px-0 ${stacks[c.base] ? (i === chapters.length - 1 ? "pb-[14vh]" : "pb-[60vh]") : "pb-[18vh]"}`}
            >
              <h2 className="t-title">{place.name}</h2>
              <p className="t-label mt-3 opacity-70">
                {place.country[lang]}, {place.span[lang]}
              </p>
              <ol className="mt-12 border-l border-[color-mix(in_srgb,var(--ink)_30%,transparent)]">
                {c.entries.map((m) => (
                  <li
                    key={m.title.en + m.when.en + (m.links?.[0]?.href ?? "")}
                    className={`relative pl-8 last:pb-0 ${stacks[c.base] ? (i === chapters.length - 1 ? "pb-[11vh]" : "pb-[30vh]") : "pb-12"}`}
                  >
                    <span className="absolute -left-[3px] top-[7px] h-[5px] w-[5px] bg-ink" />
                    {m.when[lang] && (
                      <p className="t-label flex flex-wrap gap-x-3">
                        <time>{m.when[lang]}</time>
                        <span className="opacity-60">{kindLabel[m.kind][lang]}</span>
                      </p>
                    )}
                    {m.title[lang] && (
                      <h3 className="mt-2 text-[22px] font-medium leading-tight tracking-[-0.02em] md:text-[26px]">{m.title[lang]}</h3>
                    )}
                    {m.where && <p className="t-label mt-1 opacity-60">{m.where}</p>}
                    {m.note[lang] && <p className="t-body mt-3 max-w-[44ch] opacity-80">{m.note[lang]}</p>}
                    {m.grades && (
                      <div className="t-body mt-4">
                        <p className="t-label opacity-60">{lang === "de" ? "Noten, beste zuerst (1,0 ist die beste)" : "Grades, best first (1.0 is the best)"}</p>
                        <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-[color:var(--route)]">
                          {[...m.grades].sort((a, b) => parseFloat(a.grade) - parseFloat(b.grade)).map((g) => (
                            <li key={g.subject}>
                              {g.subject}: <span className="num">{lang === "de" ? g.grade.replace(".", ",") : g.grade}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {m.links && (
                      <p className={`t-label flex flex-wrap gap-x-5 gap-y-2 ${m.when[lang] || m.title[lang] || m.note[lang] ? "mt-4" : ""}`}>
                        {m.links.map((l) => (
                          <a key={l.href} className="link" href={l.href} target="_blank" rel="noreferrer">
                            {typeof l.label === "string" ? l.label : l.label[lang]}
                          </a>
                        ))}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            </div>
            {i < chapters.length - 1 && (
              <div
                ref={(el) => {
                  gaps.current[i] = el;
                }}
                style={{ height: `${gapVh(legs[i])}vh` }}
                className="px-[16px] md:ml-[50%] md:w-[min(40vw,560px)] md:px-0"
                aria-hidden
              >
              </div>
            )}
          </Fragment>
        );
      })}

      {Object.entries(stacks).map(([base, rows]) => (
      <div
        key={base}
        ref={(el) => {
          boards.current[base] = el;
        }}
        data-on="false"
        className="stack fixed z-20 max-md:inset-x-0 max-md:bottom-0 max-md:flex max-md:flex-wrap max-md:gap-x-3 max-md:gap-y-2 max-md:border-t max-md:border-[color-mix(in_srgb,var(--ink)_25%,transparent)] max-md:bg-paper max-md:px-4 max-md:py-3"
        style={{ ["--n" as string]: rows.length }}
        role="list"
        aria-label={`Tech stack, ${places[base as keyof typeof places].name}`}
      >
        {rows.map((row, r) => (
          <div key={r} className="stack-row" style={{ ["--r" as string]: r, ["--len" as string]: row.length }} role="presentation">
            <span className="stack-line" />
            {row.map((id, k) => {
              const t = tech[id];
              return (
                <span
                  key={id}
                  role="listitem"
                  className="stack-item"
                  data-depth={k % 2}
                  style={{ ["--k" as string]: k }}
                >
                  <span className="stack-logo">
                    <svg
                      viewBox={t.view}
                      aria-hidden
                      {...(t.stroke
                        ? { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const }
                        : { fill: "currentColor" })}
                    >
                      <path d={t.d} />
                    </svg>
                    <span className="max-md:hidden">{t.name}</span>
                  </span>
                </span>
              );
            })}
          </div>
        ))}
      </div>
      ))}
    </section>
  );
}
