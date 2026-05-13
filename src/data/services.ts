export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  bullets: string[];
  icon: "scaffold" | "roof" | "insulation" | "metal" | "solar" | "window" | "inspection";
};

export const services: Service[] = [
  {
    slug: "geruestbau",
    title: "Gerüstbau",
    short: "Arbeits-, Schutz- und Fassadengerüste",
    description:
      "Sichere und normgerechte Gerüste für Bau, Sanierung und Industrie — vom Einfamilienhaus bis zum Großobjekt.",
    bullets: [
      "Arbeits- und Schutzgerüste nach DIN EN 12811",
      "Fassaden- und Raumgerüste",
      "Wetter- und Staubschutz",
      "Sonderkonstruktionen & Hängegerüste",
    ],
    icon: "scaffold",
  },
  {
    slug: "dachdeckerei",
    title: "Dachdeckerei",
    short: "Neueindeckung, Sanierung & Reparatur",
    description:
      "Klassische Dachdecker-Arbeiten in Meisterqualität — Steildach, Flachdach, Reparatur und vollständige Sanierung.",
    bullets: [
      "Neueindeckung & Umdeckung",
      "Flach- und Steildach-Sanierung",
      "Reparatur nach Sturm- & Wasserschaden",
      "Notdienst für akute Schäden",
    ],
    icon: "roof",
  },
  {
    slug: "waermedaemmung",
    title: "Wärmedämmung",
    short: "Energieeffizient & förderfähig",
    description:
      "Dach- und Aufsparrendämmung nach aktueller GEG-Norm. Wir senken Heizkosten und steigern den Immobilienwert.",
    bullets: [
      "Aufsparren- und Zwischensparrendämmung",
      "Flachdach-Dämmung",
      "Beratung zu BAFA- und KfW-Förderung",
      "Diffusionsoffene Aufbauten",
    ],
    icon: "insulation",
  },
  {
    slug: "bauklempnerei",
    title: "Bauklempnerei",
    short: "Dachentwässerung & Metallarbeiten",
    description:
      "Profilierte Blech-Verkleidungen, Dachrinnen, Fallrohre und Einfassungen in Titanzink, Kupfer oder Aluminium.",
    bullets: [
      "Dachrinnen und Fallrohre",
      "Kamin- und Wand-Einfassungen",
      "Attika- und Mauerabdeckungen",
      "Metallverkleidungen in Zink & Kupfer",
    ],
    icon: "metal",
  },
  {
    slug: "photovoltaik",
    title: "Photovoltaik-Montage",
    short: "PV-Anlagen montagefertig aufs Dach",
    description:
      "Statisch geprüfte Unterkonstruktionen und fachgerechte Montage Ihrer PV-Module — dicht, sicher, langlebig.",
    bullets: [
      "Unterkonstruktion & Montage",
      "Kombinationen mit Neueindeckung",
      "Zusammenarbeit mit Elektrofachbetrieben",
      "Dichtigkeit garantiert",
    ],
    icon: "solar",
  },
  {
    slug: "dachfenster",
    title: "Dachfenster",
    short: "Velux & Roto fachgerecht eingebaut",
    description:
      "Mehr Tageslicht im Ausbau: Dachfenster und Gauben — inklusive Eindeckrahmen, Innen-Bekleidung und Dämmung.",
    bullets: [
      "Velux-, Roto- und FAKRO-Fenster",
      "Austausch ohne Innenraum-Chaos",
      "Eindeckung & Innenfutter",
      "Sonnenschutz & Verdunkelung",
    ],
    icon: "window",
  },
  {
    slug: "dachinspektion",
    title: "Dachinspektion & Wartung",
    short: "Schäden erkennen, bevor sie teuer werden",
    description:
      "Regelmäßige Inspektion verlängert die Lebensdauer Ihres Dachs deutlich. Wir prüfen, dokumentieren und melden.",
    bullets: [
      "Sicht- und Funktionsprüfung",
      "Foto-Protokoll für die Versicherung",
      "Reinigung von Rinnen & Abläufen",
      "Wartungs-Verträge möglich",
    ],
    icon: "inspection",
  },
];
