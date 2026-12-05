import type { L } from "./content";
import { km } from "@/lib/geo";

export type Kind = "study" | "work" | "build";

// Dang and Kathmandu years come from the school certificates (SLC 2016; Grade XI and XII exams 2074 and 2075 BS)
export const places = {
  dang: { name: "Dang", country: { en: "Nepal", de: "Nepal" } as L, span: { en: "Until 2016", de: "Bis 2016" } as L, lat: 28.04, lon: 82.49 },
  kathmandu: { name: "Kathmandu", country: { en: "Nepal", de: "Nepal" } as L, span: { en: "2016 – 2018", de: "2016 – 2018" } as L, lat: 27.72, lon: 85.32 },
  rourkela: { name: "Rourkela", country: { en: "India", de: "Indien" } as L, span: { en: "2019 – 2023", de: "2019 – 2023" } as L, lat: 22.26, lon: 84.85 },
  bangalore: { name: "Bangalore", country: { en: "India", de: "Indien" } as L, span: { en: "2023 – 2025", de: "2023 – 2025" } as L, lat: 12.97, lon: 77.59 },
  chemnitz: { name: "Chemnitz", country: { en: "Germany", de: "Deutschland" } as L, span: { en: "2025 – now", de: "2025 – heute" } as L, lat: 50.83, lon: 12.92 },
};
export type Base = keyof typeof places;
export const route: Base[] = ["dang", "kathmandu", "rourkela", "bangalore", "chemnitz"];

// straight-line km between where I lived, and the running total at each base
export const legKm = (a: Base, b: Base) => km(places[a], places[b]);
export const legs = route.slice(1).map((b, i) => legKm(route[i], b));
export const odo = Object.fromEntries(
  route.map((b, i) => [b, legs.slice(0, i).reduce((x, y) => x + y, 0)])
) as Record<Base, number>;

// km driven at journey position t (0 = Dang ... 4 = Chemnitz, fractional while between bases)
export const odoAt = (t: number) => {
  const i = Math.min(route.length - 2, Math.max(0, Math.floor(t)));
  const f = Math.min(1, Math.max(0, t - i));
  return Math.round(odo[route[i]] + (odo[route[i + 1]] - odo[route[i]]) * f);
};

export interface Moment {
  when: L;
  year: string;
  mon?: L;
  base: Base;
  kind: Kind;
  title: L;
  where?: string;
  note: L;
  links?: { label: string | L; href: string }[];
  /** subjects with their grades, shown as bullets */
  grades?: { subject: string; grade: string }[];
  now?: boolean;
}

export const kindLabel: Record<Kind, L> = {
  study: { en: "Study", de: "Studium" },
  work: { en: "Work", de: "Arbeit" },
  build: { en: "Built", de: "Gebaut" },
};

// oldest first
export const timeline: Moment[] = [
  {
    when: { en: "Until 2016", de: "Bis 2016" },
    year: "2016",
    mon: { en: "UNTIL", de: "BIS" },
    base: "dang",
    kind: "study",
    title: { en: "School up to 10th grade", de: "Schule bis zur 10. Klasse" },
    where: "Siddhartha Academy, Ghorahi, Dang, Nepal",
    note: {
      en: "Where it started: born in Nepal, and school in Dang up to the 10th grade, finished with the School Leaving Certificate in 2016 at a GPA of 3.85.",
      de: "Hier hat alles angefangen: in Nepal geboren und in Dang zur Schule gegangen, bis zur 10. Klasse, abgeschlossen 2016 mit dem School Leaving Certificate (GPA 3,85).",
    },
    links: [
      { label: { en: "10th certificate", de: "10.-Klasse-Zeugnis" }, href: "/docs/School10thCertificate_BiplovPokhrel.pdf" },
      { label: { en: "10th gradesheet", de: "Notenblatt 10. Klasse" }, href: "/docs/School10thGradeSheet_BiplovPokhrel.pdf" },
    ],
  },
  {
    when: { en: "2016 – 2018", de: "2016 – 2018" },
    year: "2018",
    mon: { en: "2016 →", de: "2016 →" },
    base: "kathmandu",
    kind: "study",
    title: { en: "11th and 12th grade", de: "11. und 12. Klasse" },
    where: "St. Xavier's College, Kathmandu, Nepal",
    note: {
      en: "Moved to Kathmandu to finish school, then left Nepal for engineering.",
      de: "Für die letzten Schuljahre nach Kathmandu gezogen, dann für das Ingenieurstudium aus Nepal weg.",
    },
    links: [
      { label: { en: "Provisional certificate", de: "Vorläufiges Zeugnis" }, href: "/docs/SchoolProvisionalCertificate_BiplovPokhrel.pdf" },
      { label: { en: "Grade 11 gradesheet", de: "Notenblatt Klasse 11" }, href: "/docs/SchoolGrade11GradeSheet_BiplovPokhrel.pdf" },
      { label: { en: "Grade 12 gradesheet", de: "Notenblatt Klasse 12" }, href: "/docs/SchoolGrade12GradeSheet_BiplovPokhrel.pdf" },
      { label: { en: "Transcript", de: "Notenübersicht" }, href: "/docs/SchoolAcademicTranscript_BiplovPokhrel.pdf" },
    ],
  },
  {
    when: { en: "Jun 2019", de: "Juni 2019" },
    year: "2019",
    mon: { en: "JUN", de: "JUN" },
    base: "rourkela",
    kind: "study",
    title: {
      en: "Started B.Tech in Electronics and Communication Engineering",
      de: "Beginn des B.Tech in Elektronik und Nachrichtentechnik",
    },
    where: "NIT Rourkela, India",
    note: {
      en: "Four years of electronics, signals, and code.",
      de: "Vier Jahre Elektronik, Signale und Code.",
    },
  },
  {
    when: { en: "Apr 2022", de: "Apr. 2022" },
    year: "2022",
    mon: { en: "APR", de: "APR" },
    base: "rourkela",
    kind: "build",
    title: {
      en: "AI crowd and breach detection",
      de: "KI-gestützte Erkennung von Menschenmengen und Zutrittsverletzungen",
    },
    note: {
      en: "Python, OpenCV and PyTorch/TensorFlow spotting crowds and perimeter breaches at 92% accuracy, with a MERN dashboard raising real-time alerts.",
      de: "Python, OpenCV und PyTorch/TensorFlow erkennen Menschenmengen und Perimeterverletzungen mit 92 % Genauigkeit, ein MERN-Dashboard schlägt in Echtzeit Alarm.",
    },
  },
  {
    when: { en: "2022", de: "2022" },
    year: "2022",
    base: "rourkela",
    kind: "work",
    title: { en: "Intern at DRDO", de: "Praktikum bei DRDO" },
    where: "Proof and Experimental Establishment, Chandipur, India",
    note: {
      en: "Pulled object coordinates out of featureless terrain with photogrammetry, camera calibration, and machine learning.",
      de: "Objektkoordinaten aus merkmalslosem Gelände gewonnen, mit Photogrammetrie, Kamerakalibrierung und Machine Learning.",
    },
    links: [
      { label: { en: "Certificate", de: "Zertifikat" }, href: "/docs/DRDOInternshipCertificate_BiplovPokhrel.pdf" },
    ],
  },
  {
    when: { en: "Apr 2023", de: "Apr. 2023" },
    year: "2023",
    mon: { en: "APR", de: "APR" },
    base: "rourkela",
    kind: "build",
    title: {
      en: "IoT pulse oximeter (B.Tech thesis)",
      de: "IoT-Pulsoximeter (B.Tech-Abschlussarbeit)",
    },
    note: {
      en: "A low-power transimpedance amplifier front end streaming live SpO2 and heart rate through Firebase into a React dashboard.",
      de: "Ein stromsparender Transimpedanzverstärker streamt SpO2 und Herzfrequenz live über Firebase in ein React-Dashboard.",
    },
    links: [
      { label: "Firmware", href: "https://github.com/pbplop29/RPArduino" },
      { label: "Website", href: "https://github.com/pbplop29/RPWebsite" },
      { label: { en: "Thesis", de: "Abschlussarbeit" }, href: "/docs/BTechThesis_BiplovPokhrel.pdf" },
    ],
  },
  {
    when: { en: "May 2023", de: "Mai 2023" },
    year: "2023",
    mon: { en: "MAY", de: "MAI" },
    base: "rourkela",
    kind: "study",
    title: { en: "Graduated, B.Tech with grade 1.6", de: "Abschluss: B.Tech mit Note 1,6" },
    where: "NIT Rourkela, India",
    note: {
      en: "Electronics and Communication Engineering.",
      de: "Elektronik und Nachrichtentechnik.",
    },
    links: [
      { label: { en: "Degree", de: "Urkunde" }, href: "/docs/BTechDegree_BiplovPokhrel.pdf" },
      { label: { en: "Transcript", de: "Notenübersicht" }, href: "/docs/BTechTranscript_BiplovPokhrel.pdf" },
      { label: { en: "Migration certificate", de: "Migrationszertifikat" }, href: "/docs/BTechMigrationCertificate_BiplovPokhrel.pdf" },
    ],
  },
  {
    when: { en: "Jun 2023", de: "Juni 2023" },
    year: "2023",
    mon: { en: "JUN", de: "JUN" },
    base: "bangalore",
    kind: "work",
    title: {
      en: "Associate Software Engineer at Lowe's",
      de: "Associate Software Engineer bei Lowe's",
    },
    where: "Bangalore, India",
    note: {
      en: "Backend microservices in Java, Spring Boot and WebFlux for enterprise retail, React front ends, Kafka/Camel/NiFi integrations, and plenty of tests and code reviews.",
      de: "Backend-Microservices in Java, Spring Boot und WebFlux für den Einzelhandel, React-Frontends, Kafka-/Camel-/NiFi-Integrationen und viele Tests und Code-Reviews.",
    },
    links: [
      { label: { en: "Spot award", de: "Spot Award" }, href: "/docs/LowesSpotAward_BiplovPokhrel.pdf" },
      { label: { en: "Table tennis certificate", de: "Tischtennis-Zertifikat" }, href: "/docs/LowesTableTennisCertificate_BiplovPokhrel.pdf" },
    ],
  },
  {
    when: { en: "May 2025", de: "Mai 2025" },
    year: "2025",
    mon: { en: "MAY", de: "MAI" },
    base: "bangalore",
    kind: "work",
    title: { en: "Software Engineer at Lowe's", de: "Software Engineer bei Lowe's" },
    where: "Bangalore, India",
    note: {
      en: "Owned features end to end, wrote architecture docs, brought OpenAI into the stack to digitize handwritten data, and built migration tooling to replace a NiFi pipeline.",
      de: "Features von Anfang bis Ende verantwortet, Architekturdokumente geschrieben, OpenAI zur Digitalisierung handschriftlicher Daten eingebunden und Migrationswerkzeuge als Ersatz für eine NiFi-Pipeline gebaut.",
    },
    links: [
      { label: { en: "Experience letter", de: "Arbeitszeugnis" }, href: "/docs/LowesExperienceLetter_BiplovPokhrel.pdf" },
    ],
  },
  {
    when: { en: "", de: "" },
    year: "2025",
    mon: { en: "PAPERS", de: "PAPIERE" },
    base: "chemnitz",
    kind: "study",
    title: { en: "", de: "" },
    note: { en: "", de: "" },
    links: [
      { label: { en: "IELTS", de: "IELTS" }, href: "/docs/IELTSCertificate_BiplovPokhrel.pdf" },
      { label: { en: "German B2", de: "Deutsch B2" }, href: "/docs/GermanB2Certificate_BiplovPokhrel.pdf" },
      { label: { en: "Residence permit", de: "Aufenthaltstitel" }, href: "/docs/ResidencePermit_BiplovPokhrel.pdf" },
      { label: { en: "Work permit", de: "Zusatzblatt Erwerbstätigkeit" }, href: "/docs/WorkPermit_BiplovPokhrel.pdf" },
    ],
  },
  {
    when: { en: "Oct 2025 – present", de: "Okt. 2025 – heute" },
    year: "2025",
    mon: { en: "OCT → NOW", de: "OKT → HEUTE" },
    base: "chemnitz",
    kind: "study",
    title: {
      en: "M.Sc. Automotive Software Engineering",
      de: "M.Sc. Automotive Software Engineering",
    },
    where: "TU Chemnitz, Germany",
    note: {
      en: "Hardware-software codesign, VHDL, embedded and real-time systems, automotive sensor systems, neurocomputing.",
      de: "Hardware-Software-Codesign, VHDL, eingebettete Systeme und Echtzeitsysteme, automobile Sensorsysteme, Neurocomputing.",
    },
    grades: [
      { subject: "Automotive Software Engineering", grade: "1.3" },
      { subject: "Neurocomputing", grade: "3.3" },
      { subject: "Advanced Platforms for Automotive Systems", grade: "1.0" },
      { subject: "Hardware/Software-Codesign I", grade: "1.0" },
      { subject: "Embedded Software Lab", grade: "1.0" },
      { subject: "Automotive Sensor Systems", grade: "1.6" },
      { subject: "Software Service Engineering", grade: "2.3" },
      { subject: "Real-time Systems", grade: "1.3" },
      { subject: "Hardware Development with VHDL", grade: "1.0" },
      { subject: "German as a Foreign Language I (A1)", grade: "1.0" },
      { subject: "German as a Foreign Language II (A2)", grade: "1.0" },
    ],
    now: true,
    links: [
      { label: { en: "Transcript", de: "Notenübersicht" }, href: "/docs/MScTranscript_BiplovPokhrel.pdf" },
      { label: { en: "Study regulations", de: "Studienordnung" }, href: "/docs/MScStudyRegulations_BiplovPokhrel.pdf" },
      { label: { en: "Enrolment certificate", de: "Immatrikulationsbescheinigung" }, href: "/docs/EnrolmentCertificate_BiplovPokhrel.pdf" },
      { label: { en: "Internship requirement", de: "Nachweis Pflichtpraktikum" }, href: "/docs/MandatoryInternshipProof_BiplovPokhrel.pdf" },
    ],
  },
  {
    when: { en: "May – Jul 2026", de: "Mai – Jul. 2026" },
    year: "2026",
    mon: { en: "MAY – JUL", de: "MAI – JUL" },
    base: "chemnitz",
    kind: "build",
    title: { en: "RASPNet", de: "RASPNet" },
    note: {
      en: "A bare-metal ring network on ATmega328Ps: bit-serial protocol stack in C with CRC-32 and ISR-driven clock sync, plus a Python web terminal for debugging.",
      de: "Ein Bare-Metal-Ringnetzwerk auf ATmega328Ps: bit-serieller Protokollstack in C mit CRC-32 und ISR-getriebener Taktsynchronisation, dazu ein Python-Webterminal zum Debuggen.",
    },
    links: [{ label: "Code", href: "https://github.com/pbplop29/RASPNet" }],
  },
  {
    when: { en: "2026", de: "2026" },
    year: "2026",
    base: "chemnitz",
    kind: "build",
    title: { en: "CANbusDrive", de: "CANbusDrive" },
    note: {
      en: "Four ECUs talking over a virtual CAN bus (DBC, python-can) to drive a racing game from an Xbox controller.",
      de: "Vier ECUs kommunizieren über einen virtuellen CAN-Bus (DBC, python-can) und steuern ein Rennspiel per Xbox-Controller.",
    },
    links: [{ label: "Code", href: "https://github.com/pbplop29/canbusdrive" }],
  },
  {
    when: { en: "2026", de: "2026" },
    year: "2026",
    base: "chemnitz",
    kind: "build",
    title: {
      en: "Paper: magnetic rotor position sensors for EV motors",
      de: "Paper: Magnetische Rotorlagesensoren für E-Fahrzeugmotoren",
    },
    note: {
      en: "Co-authored a comparison of Hall, AMR and GMR sensors for PMSM control in electric vehicles.",
      de: "Gemeinsam verfasster Vergleich von Hall-, AMR- und GMR-Sensoren für die PMSM-Regelung in Elektrofahrzeugen.",
    },
    links: [{ label: "Read", href: "/docs/SensorSystemsPaper_BiplovPokhrel.pdf" }],
  },
  {
    when: { en: "2026", de: "2026" },
    year: "2026",
    base: "chemnitz",
    kind: "build",
    title: { en: "TVCast", de: "TVCast" },
    note: {
      en: "Turns any phone on the LAN into a TV remote, and a German vocab quiz takes over the screen when the queue is idle.",
      de: "Macht jedes Handy im LAN zur Fernbedienung, und wenn die Warteschlange leer ist, übernimmt ein Vokabelquiz den Bildschirm.",
    },
    links: [{ label: "Code", href: "https://github.com/pbplop29/tvcast" }],
  },
  {
    when: { en: "2026", de: "2026" },
    year: "2026",
    base: "chemnitz",
    kind: "build",
    title: { en: "GymGraph", de: "GymGraph" },
    note: {
      en: "An installable workout tracker with a consistency heatmap, running on Cloudflare Workers.",
      de: "Ein installierbarer Workout-Tracker mit Konsistenz-Heatmap, der auf Cloudflare Workers läuft.",
    },
    links: [
      { label: "Code", href: "https://github.com/pbplop29/tracker" },
      { label: "Live", href: "https://gym.biplovpokhrel.com.np/" },
    ],
  },
];

// the journey, place by place
// tech shown as logos for the whole of a place (ids from techLogos); each row is a group, nearest the centre line first
export const stacks: Partial<Record<Base, string[][]>> = {
  bangalore: [
    ["java", "springboot", "webflux"],
    ["openai", "windsurf", "copilot", "claudecode"],
    ["postgresql", "sql", "mongodb"],
    ["kafka", "nifi", "camel"],
    ["react", "javascript", "html", "css", "storybook"],
    ["junit", "mockito", "cypress", "karate"],
    ["docker", "kubernetes", "jenkins", "sonar", "snyk"],
    ["git", "bitbucket", "jira", "confluence"],
    ["postman", "swagger", "rapidapi"],
    ["superset", "kibana", "grafana"],
  ],
  chemnitz: [
    ["c", "python", "vhdl"],
    ["atmega", "embedded", "isr", "realtime"],
    ["automotive", "autosar", "sensors"],
    ["canbus", "flexray", "ethernet"],
    ["codesign", "neuro"],
    ["fastapi", "websockets", "mpv", "cfworkers"],
  ],
};

export const chapters = route.map((base, idx) => ({ base, idx, entries: timeline.filter((m) => m.base === base) }));
