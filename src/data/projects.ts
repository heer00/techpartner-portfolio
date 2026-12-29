export type ProjectCategory =
  | "All"
  | "Corporate Website"
  | "CRM Platform"
  | "E-commerce"
  | "Interactive Website"
  | "Business Application";

export interface ProjectItem {
  slug: string;
  index: string;
  name: string;
  category: Exclude<ProjectCategory, "All">;
  shortDescription: string;
  fullDescription: string;
  challenge: string;
  solution: string;
  stack: string[];
  year: string;
  industry: string;
  accent: string;
  surfaceTint: string;
  highlights: { label: string; value: string }[];
  deliverables: string[];
  featured: boolean;
  isDemo: true;
  demoDisclaimer: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Corporate Website",
  "CRM Platform",
  "E-commerce",
  "Interactive Website",
  "Business Application",
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "nexora",
    index: "01",
    name: "Nexora",
    category: "Corporate Website",
    shortDescription: "A modern digital presence for a growing business.",
    fullDescription:
      "Nexora is a concept flagship website designed for an ambitious B2B technology and strategy firm. It balances disciplined corporate clarity with expressive typography, editorial spacing, and quiet motion.",
    challenge:
      "B2B corporate sites often oscillate between dull, rigid templates and overly experimental sites that obscure what the company actually does.",
    solution:
      "We crafted a crisp modular grid with high-contrast typographic hierarchy, interactive service briefings, and seamless scroll-driven storytelling that leads clearly toward inquiry.",
    stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    year: "Concept · 2026",
    industry: "B2B Advisory & Technology",
    accent: "#A5F36B",
    surfaceTint: "#161B15",
    highlights: [
      { label: "Status", value: "Demo Concept" },
      { label: "Focus", value: "Identity & Conversion" },
      { label: "Architecture", value: "App Router + Motion" },
    ],
    deliverables: [
      "Brand Direction & Type System",
      "Multi-page Marketing Architecture",
      "Interactive Service Modules",
      "Responsive Mobile System",
    ],
    featured: true,
    isDemo: true,
    demoDisclaimer:
      "Fictional demonstration project created by TechPartner to showcase design and engineering capabilities.",
  },
  {
    slug: "flowdesk",
    index: "02",
    name: "FlowDesk",
    category: "CRM Platform",
    shortDescription:
      "A centralized platform for managing customers, leads and business operations.",
    fullDescription:
      "FlowDesk is a concept operational CRM built to eliminate scattered spreadsheets and noisy pipelines. It pairs a high-density dark command interface with intuitive deal stages, instant filtering, and calm activity timelines.",
    challenge:
      "Growing teams lose hours switching between email, notes, and cluttered legacy CRMs that overwhelm users with irrelevant fields.",
    solution:
      "We designed a keyboard-friendly workspace centered around active pipeline velocity, structured contact profiles, and automated follow-up cues powered by a fast Python API layer.",
    stack: ["React", "FastAPI", "PostgreSQL"],
    year: "Concept · 2026",
    industry: "Sales & Operations SaaS",
    accent: "#6BE7F3",
    surfaceTint: "#13191D",
    highlights: [
      { label: "Status", value: "Demo Concept" },
      { label: "Focus", value: "Pipeline & Ops Clarity" },
      { label: "Backend", value: "FastAPI + PostgreSQL" },
    ],
    deliverables: [
      "Product UX & Design System",
      "Interactive Pipeline Board",
      "Unified Contact Timeline",
      "REST API Data Modeling",
    ],
    featured: true,
    isDemo: true,
    demoDisclaimer:
      "Fictional demonstration project created by TechPartner to showcase product engineering and CRM UX.",
  },
  {
    slug: "aura-commerce",
    index: "03",
    name: "Aura Commerce",
    category: "E-commerce",
    shortDescription: "A contemporary online shopping experience.",
    fullDescription:
      "Aura Commerce reimagines modern retail as an editorial gallery paired with frictionless buying mechanics. Clean typography, tactile variant switching, and an animated slide-over bag elevate everyday browsing.",
    challenge:
      "Most storefronts bury product craft under noisy banners, popups, and cramped card grids that feel indistinguishable from one another.",
    solution:
      "We designed a breathable editorial storefront with sharp product framing, live colorway & size state previews, and a streamlined checkout funnel engineered for mobile shoppers.",
    stack: ["Next.js", "Node.js"],
    year: "Concept · 2026",
    industry: "Modern Consumer Retail",
    accent: "#F3C66B",
    surfaceTint: "#1D1913",
    highlights: [
      { label: "Status", value: "Demo Concept" },
      { label: "Focus", value: "Editorial Merchandising" },
      { label: "Platform", value: "Headless Next.js + Node" },
    ],
    deliverables: [
      "Editorial Storefront System",
      "Interactive Product Detail View",
      "Slide-Over Cart Experience",
      "API Catalog Blueprint",
    ],
    featured: true,
    isDemo: true,
    demoDisclaimer:
      "Fictional demonstration project created by TechPartner to showcase contemporary e-commerce design.",
  },
  {
    slug: "lumio",
    index: "04",
    name: "Lumio",
    category: "Interactive Website",
    shortDescription:
      "An immersive digital brand experience with sophisticated motion.",
    fullDescription:
      "Lumio is an art-directed interactive experience crafted around light, geometry, and scroll choreography. Every transition responds smoothly to pointer position and scroll velocity while staying silky at 60fps.",
    challenge:
      "Creating an unforgettable motion-driven brand showcase that feels tactile and alive without harming accessibility, battery life, or mobile usability.",
    solution:
      "We combined GSAP ScrollTrigger timelines with lightweight CSS/SVG light fields and kinetic typography that gracefully simplify when reduced motion is preferred.",
    stack: ["React", "GSAP"],
    year: "Concept · 2026",
    industry: "Creative Hardware & Lighting",
    accent: "#C59BFF",
    surfaceTint: "#18141F",
    highlights: [
      { label: "Status", value: "Demo Concept" },
      { label: "Focus", value: "Motion & Storytelling" },
      { label: "Engine", value: "React + GSAP Timelines" },
    ],
    deliverables: [
      "Motion Direction & Storyboard",
      "Scroll-Choreographed Scenes",
      "Interactive Optical Preview",
      "Reduced-Motion Parity",
    ],
    featured: true,
    isDemo: true,
    demoDisclaimer:
      "Fictional demonstration project created by TechPartner to showcase interactive web motion.",
  },
  {
    slug: "taskpilot",
    index: "05",
    name: "TaskPilot",
    category: "Business Application",
    shortDescription: "A productivity and business management platform.",
    fullDescription:
      "TaskPilot is a concept internal workspace bringing sprint planning, team capacity, approvals, and milestone health into a single serene interface tailored for lean agile teams.",
    challenge:
      "Small teams often juggle bloated enterprise suites built for 500-person org charts, causing constant friction and missed context.",
    solution:
      "We designed a focused, opinionated task and milestone tracker featuring real-time priority lanes, clean status summaries, and distraction-free daily views.",
    stack: ["React", "FastAPI"],
    year: "Concept · 2026",
    industry: "Productivity & Workflow Software",
    accent: "#6BF3A8",
    surfaceTint: "#131C18",
    highlights: [
      { label: "Status", value: "Demo Concept" },
      { label: "Focus", value: "Agile Team Clarity" },
      { label: "Stack", value: "React + FastAPI" },
    ],
    deliverables: [
      "Workspace Information Architecture",
      "Interactive Sprint Matrix",
      "Capacity & Velocity Panels",
      "FastAPI Schema Design",
    ],
    featured: false,
    isDemo: true,
    demoDisclaimer:
      "Fictional demonstration project created by TechPartner to showcase custom business application design.",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
