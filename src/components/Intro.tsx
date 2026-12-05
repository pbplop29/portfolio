"use client";

import LanguageToggle from "./LanguageToggle";
import { useLanguage } from "@/context/LanguageContext";
import { profile } from "@/data/content";
import { ui } from "@/data/i18n";

const link =
  "underline decoration-ink-300 underline-offset-4 transition-colors hover:decoration-ink-950";

export default function Intro() {
  const { lang } = useLanguage();

  return (
    <header className="mx-auto max-w-2xl px-6 pb-16 pt-6">
      <div className="flex justify-end">
        <LanguageToggle />
      </div>
      <h1 className="mt-16 text-5xl font-bold tracking-tight sm:text-7xl">{profile.name}</h1>
      <p className="mt-5 max-w-lg text-lg text-ink-700">{profile.intro[lang]}</p>
      <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-sm text-ink-700">
        <a className={link} href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a className={link} href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a className={link} href={`mailto:${profile.email}`}>
          {ui.email[lang]}
        </a>
        <a className={link} href={profile.resumeUrl} download>
          {ui.resume[lang]}
        </a>
      </p>
    </header>
  );
}
