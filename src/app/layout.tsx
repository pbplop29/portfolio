import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const sans = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Biplov Pokhrel",
  description:
    "Biplov Pokhrel, software engineer turned automotive software engineering student. The route from Dang to Chemnitz, told as a scroll.",
};

const contract = `
THESIS: the journey as a monochrome scroll film, in the manner of a Swiss architecture studio: light pinned chapters named by place, dark full-bleed map scenes between them where the route draws itself. It refuses cards, the narrow poster strip, and any accent colour.
OWN-WORLD: drafting-paper grey with a fine grid and centre axes, near-black ink, dark scenes by inversion; one light grotesque at huge size against 11px labels; hairlines only; the map as line work; frame UI blended by difference; no radius, shadow, icon or colour.
STORY: scrolling travels from Dang to Chemnitz. Place names, a kilometre counter and a drawn route say where; it ends on "Still driving" with the contact links.
FIRST VIEWPORT: the heavy wordmark BIPLOV POKHREL across the full width under a hairline nav of places, tiny labels, a scroll cue.
FORM: pinned by the user's reference (santalarch.com); no roll. Seed key c5b09367 belongs to the superseded road-book roll.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={sans.variable}>
      <body className="font-sans antialiased">
        <div hidden dangerouslySetInnerHTML={{ __html: `<!--${contract}-->` }} />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
