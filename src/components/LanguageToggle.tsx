"use client";

import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className="flex items-center rounded-full border border-ink-300 p-0.5 font-mono text-[11px]"
      role="tablist"
      aria-label="Language"
    >
      {(["en", "de"] as const).map((l) => (
        <button
          key={l}
          role="tab"
          aria-selected={lang === l}
          onClick={() => setLang(l)}
          className={cn(
            "rounded-full px-2.5 py-1 font-semibold uppercase transition-colors",
            lang === l ? "bg-ink-950 text-ink-50" : "text-ink-600 hover:text-ink-950"
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
