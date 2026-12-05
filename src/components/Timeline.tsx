"use client";

import { useLanguage } from "@/context/LanguageContext";
import { kindLabel, timeline } from "@/data/timeline";
import { cn } from "@/lib/utils";

export default function Timeline() {
  const { lang } = useLanguage();

  return (
    <section className="mx-auto max-w-2xl px-6 pb-32">
      <ol className="border-l border-ink-300">
        {timeline.map((m) => (
          <li key={m.title.en + m.when.en} className="relative pb-12 pl-8 last:pb-0">
            <span
              className={cn(
                "absolute -left-[5.5px] top-1.5 h-2.5 w-2.5 rounded-full",
                m.now ? "bg-software" : "bg-ink-950"
              )}
            />
            <p className="flex flex-wrap items-baseline gap-x-3 font-mono text-xs">
              <time className="text-ink-700">{m.when[lang]}</time>
              <span className="uppercase tracking-widest text-ink-500">{kindLabel[m.kind][lang]}</span>
            </p>
            <h2 className="mt-1 text-lg font-semibold">{m.title[lang]}</h2>
            {m.where && <p className="text-sm text-ink-600">{m.where}</p>}
            <p className="mt-2 text-ink-700">{m.note[lang]}</p>
            {m.links && (
              <p className="mt-2 flex gap-x-4 font-mono text-sm">
                {m.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-ink-300 underline-offset-4 transition-colors hover:decoration-ink-950"
                  >
                    {l.label}
                  </a>
                ))}
              </p>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
