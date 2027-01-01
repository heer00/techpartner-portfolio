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
  externalUrl?: string;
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
  {
    id: "float",
    number: "05",
    name: "Float",
    subtitle: "Scrolling Parallax / Floating Drift",
    href: "/option-5",
    palette: ["#0D0D11", "#15151B", "#5EEAD4", "#FB7185"],
    typography: "Split Grotesk + Editorial Serif Italic",
    motionStyle: "Scroll-Linked Parallax & Levitation",
    signatureElement: "Opposite-Track Ribbons & Vertical Scroll Spine",
    description:
      "Multi-depth parallax hero artifacts, sticky services narrative, opposite-direction project ribbons, and gently levitating team cards.",
  },
  {
    id: "keynote",
    number: "06",
    name: "Keynote",
    subtitle: "Cinematic Product Launch Page",
    href: "/option-6",
    palette: ["#050507", "#0E1015", "#D4FF4D", "#F5F7FA"],
    typography: "Monumental Launch Grotesk + Serif Accent",
    motionStyle: "Spotlight Reveal & Expanding Stage",
    signatureElement: "Keynote Stage Viewport & Build-Track Selector",
    description:
      "Apple/Linear-inspired studio debut with overhead spotlight glow, scroll-expanding showcase frame, feature chapters, and launch invite CTA.",
  },
  {
    id: "vercel-live",
    number: "07",
    name: "Vercel Concept",
    subtitle: "External Live Deployment (Preview)",
    href: "/option-7",
    palette: ["#111827", "#1F2937", "#60A5FA", "#F9FAFB"],
    typography: "Live Deployed Site (Embedded)",
    motionStyle: "Interactive External Preview",
    signatureElement: "Responsive Device Switcher & Live Embed",
    description:
      "Live preview of company-portfolio-theta-kohl.vercel.app — websites for shops, startups, charities, and companies (Ahmedabad).",
    externalUrl: "https://company-portfolio-theta-kohl.vercel.app/",
  },
  {
    id: "3d-scenes",
    number: "08",
    name: "3D Main Street",
    subtitle: "6 Interactive 3D Web Designs (Embedded)",
    href: "/option-8",
    palette: ["#3A1230", "#F6A98F", "#FFB01F", "#FFF8F1"],
    typography: "Baloo 2 + Playful 3D Scenes",
    motionStyle: "Scroll-Driven 3D Camera & Worlds",
    signatureElement: "Main Street Default + 5 More 3D Scenes",
    description:
      "Live preview of company-portfolio-3d.vercel.app starting at option-1.html (Main Street), with instant tabs for Six Sides, Colour Dust, Marble Run, Kite Day, and Open Layers.",
    externalUrl: "https://company-portfolio-3d.vercel.app/option-1.html",
  },
  {
    id: "atelier",
    number: "09",
    name: "Atelier",
    subtitle: "Light-Only Storyline / Emerald & Gold",
    href: "/option-9",
    palette: ["#FAF6F0", "#16362B", "#A97E3D", "#9B4A3C"],
    typography: "Space Grotesk + Instrument Serif Italic",
    motionStyle: "Scroll-Drawn Thread & Floating Chapters",
    signatureElement: "Chapter Tracker Dock & Parallax Plates",
    description:
      "Strictly light-theme editorial monograph in warm ivory silk, British racing emerald, champagne gold, and terracotta—guided chapter by chapter on scroll.",
  },
  {
    id: "aurelia",
    number: "10",
    name: "Aurelia",
    subtitle: "Light-Only Launch / Sapphire & Brass",
    href: "/option-10",
    palette: ["#FDFCFB", "#0E1E38", "#B08A4E", "#6E2334"],
    typography: "Grand Display Grotesk + Classical Serif",
    motionStyle: "Unveiling Hero & Expanding Plinth",
    signatureElement: "Launch Suite Selector & Plinth Stage",
    description:
      "Strictly light-theme private-client launch page pairing gallery pearl, midnight sapphire, antique brass, and deep merlot with serene unveiling motion.",
  },
  {
    id: "semi-final",
    number: "SF",
    name: "Atelier × Prism",
    subtitle: "Semi-Final · Opt 09 Design + Opt 03 Colors",
    href: "/semi-final",
    palette: ["#070812", "#EEF2FA", "#38BDF8", "#A78BFA"],
    typography: "Space Grotesk + Instrument Serif Italic",
    motionStyle: "Scroll-Drawn Prism Thread & Floating Chapters",
    signatureElement: "Chapter Tracker, Parallax Plates & Dual Theme",
    description:
      "Semi-finalist uniting Option 09's storyline monograph layout and chapter choreography with Option 03's full dark & light Prism color system (cyan, violet, and mint).",
  },
];
