import type { Lang } from "@/data/content";

const cache: Partial<Record<Lang, Intl.NumberFormat>> = {};

// one formatter per language; building them every frame would be wasted work
export function nf(lang: Lang) {
  return (cache[lang] ??= new Intl.NumberFormat(lang === "de" ? "de-DE" : "en-US"));
}
