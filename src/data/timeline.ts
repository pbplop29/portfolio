import type { L } from "./content";

export type Kind = "study" | "work" | "build";

export interface Moment {
  when: L;
  kind: Kind;
  title: L;
  where?: string;
  note: L;
  links?: { label: string; href: string }[];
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
    when: { en: "Jun 2019", de: "Juni 2019" },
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
    kind: "work",
    title: { en: "Intern at DRDO", de: "Praktikum bei DRDO" },
    where: "Proof and Experimental Establishment, Chandipur, India",
    note: {
      en: "Pulled object coordinates out of featureless terrain with photogrammetry, camera calibration, and machine learning.",
      de: "Objektkoordinaten aus merkmalslosem Gelände gewonnen, mit Photogrammetrie, Kamerakalibrierung und Machine Learning.",
    },
  },
  {
    when: { en: "Apr 2023", de: "Apr. 2023" },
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
    ],
  },
  {
    when: { en: "May 2023", de: "Mai 2023" },
    kind: "study",
    title: { en: "Graduated, B.Tech with grade 1.6", de: "Abschluss: B.Tech mit Note 1,6" },
    where: "NIT Rourkela, India",
    note: {
      en: "Electronics and Communication Engineering.",
      de: "Elektronik und Nachrichtentechnik.",
    },
  },
  {
    when: { en: "Jun 2023", de: "Juni 2023" },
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
  },
  {
    when: { en: "May 2025", de: "Mai 2025" },
    kind: "work",
    title: { en: "Software Engineer at Lowe's", de: "Software Engineer bei Lowe's" },
    where: "Bangalore, India",
    note: {
      en: "Owned features end to end, wrote architecture docs, brought OpenAI into the stack to digitize handwritten data, and built migration tooling to replace a NiFi pipeline.",
      de: "Features von Anfang bis Ende verantwortet, Architekturdokumente geschrieben, OpenAI zur Digitalisierung handschriftlicher Daten eingebunden und Migrationswerkzeuge als Ersatz für eine NiFi-Pipeline gebaut.",
    },
  },
  {
    when: { en: "Oct 2025 – present", de: "Okt. 2025 – heute" },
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
    now: true,
  },
  {
    when: { en: "May – Jul 2026", de: "Mai – Jul. 2026" },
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
    kind: "build",
    title: {
      en: "Paper: magnetic rotor position sensors for EV motors",
      de: "Paper: Magnetische Rotorlagesensoren für E-Fahrzeugmotoren",
    },
    note: {
      en: "Co-authored a comparison of Hall, AMR and GMR sensors for PMSM control in electric vehicles.",
      de: "Gemeinsam verfasster Vergleich von Hall-, AMR- und GMR-Sensoren für die PMSM-Regelung in Elektrofahrzeugen.",
    },
    links: [{ label: "Read", href: "/docs/automotive-sensor-systems-paper.pdf" }],
  },
  {
    when: { en: "2026", de: "2026" },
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
