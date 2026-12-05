"use client";

import { Check, FileText, Folder, Gamepad2, Github, Linkedin, Mail, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { profile } from "@/data/content";
import { ui } from "@/data/i18n";

function Social({ icon: Icon, label, href, onClick }: { icon: LucideIcon; label: string; href?: string; onClick?: () => void }) {
  const body = (
    <>
      <Icon size={18} strokeWidth={1.6} />
      <span className="pointer-events-none absolute left-0 top-full mt-2 whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        {label}
      </span>
    </>
  );
  return href ? (
    <a className="group" aria-label={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
      {body}
    </a>
  ) : (
    <button className="group" aria-label={label} onClick={onClick}>
      {body}
    </button>
  );
}

// The fixed frame, always in reach: socials top left, Resume and the language switch top right.
export default function Frame() {
  const { lang, toggle } = useLanguage();
  const [copied, setCopied] = useState(false);

  const copyDiscord = () => {
    navigator.clipboard?.writeText(profile.discord).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div className="frame pointer-events-none fixed inset-x-[16px] top-[10px] z-50 flex items-start justify-between md:inset-x-[22px]">
      <div className="island socials pointer-events-auto">
        <Social icon={Github} label="GitHub, pbplop29" href={profile.github} />
        <Social icon={Linkedin} label="LinkedIn, biplov-nitrkl" href={profile.linkedin} />
        <Social icon={Mail} label={profile.email} href={`mailto:${profile.email}`} />
        <Social icon={Phone} label={profile.phone} href={`tel:${profile.phone.replace(/\s/g, "")}`} />
        <Social
          icon={copied ? Check : MessageCircle}
          label={copied ? ui.copied[lang] : `Discord, ${profile.discord}`}
          onClick={copyDiscord}
        />
        <Social icon={Gamepad2} label={`Steam, ${profile.steam}`} href={profile.steamUrl} />
      </div>
      <div className="island frame-island pointer-events-auto">
        <a href={profile.resumeUrl} download aria-label={ui.resume[lang]}>
          <span className="max-md:hidden">{ui.resume[lang]}</span>
          <FileText size={16} strokeWidth={1.6} className="md:hidden" />
        </a>
        <a href="/docs/AllDocuments_BiplovPokhrel.pdf" target="_blank" rel="noreferrer" aria-label={ui.documents[lang]}>
          <span className="max-md:hidden">{ui.documents[lang]}</span>
          <Folder size={16} strokeWidth={1.6} className="md:hidden" />
        </a>
        <button className="lang" onClick={toggle} aria-label="Language, EN / DE">
          <span data-on={String(lang === "en")}>EN</span>
          <span data-on={String(lang === "de")}>DE</span>
        </button>
      </div>
    </div>
  );
}
