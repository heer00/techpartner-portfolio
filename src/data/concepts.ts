export interface DesignConcept {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  href: string;
  palette: [string, string, string, string];
  typography: string;
  motionStyle: string;
  signatureElement: string;
  description: string;
  isCurrentDefault?: boolean;
}

export const DESIGN_CONCEPTS: DesignConcept[] = [
  {
    id: "obsidian",
    number: "01",
    name: "Obsidian Grid",
    subtitle: "Hardware-Inspired Dark / Alabaster Light",
    href: "/",
    palette: ["#101014", "#1C1C22", "#A5F36B", "#F2F0EA"],
    typography: "Space Grotesk + Instrument Serif",
    motionStyle: "Smooth & Weighted (Lenis + GSAP)",
    signatureElement: "3D-Tilt Studio Console & Floating Nav Island",
    description:
      "The original flagship direction pairing modular charcoal surfaces, electric lime highlights, and a warm alabaster light theme toggle.",
    isCurrentDefault: true,
  },
  {
    id: "monolith",
    number: "02",
    name: "Monolith",
    subtitle: "Swiss Editorial / Neo-Brutalist Gallery",
    href: "/option-2",
    palette: ["#F5F2EB", "#0E0E0D", "#E63B2E", "#D8D2C5"],
    typography: "Monumental Grotesk + Serif Pull Quotes",
    motionStyle: "Mechanical & Crisp (Clip-Path Wipes)",
    signatureElement: "Expandable Services Ledger & Plate Stack",
    description:
      "Zero rounded corners, razor-sharp 1px structural grids, vermilion signal accents, newspaper masthead, and poster-scale typography.",
  },
  {
    id: "prism",
    number: "03",
    name: "Prism",
    subtitle: "Spatial Aurora / Glassmorphic Lab",
    href: "/option-3",
    palette: ["#070812", "#14182D", "#38BDF8", "#A78BFA"],
    typography: "Airy Space Grotesk + Soft Tracking",
    motionStyle: "Weightless & Orbital (Spring + Blur)",
    signatureElement: "Orbital Ring Hero & Radial Process Dial",
    description:
      "Deep cosmic slate with soft cyan-violet atmospheric light, frosted glass capsules, interactive tab deck, and snap work carousel.",
  },
  {
    id: "forge",
    number: "04",
    name: "Forge",
    subtitle: "Kinetic Terminal / Industrial Instrument",
    href: "/option-4",
    palette: ["#141614", "#1E221F", "#F5A623", "#4FD1C5"],
    typography: "JetBrains Mono Lead + Stencil Display",
    motionStyle: "Snappy & Tactile (Keycap + Stepper)",
    signatureElement: "Patch-Bay Stack Builder & Blueprint Monitor",
    description:
      "Teenage Engineering-inspired hardware aesthetic with phosphor amber LEDs, interactive CLI hero tabs, and ID-badge team passes.",
  },
];
