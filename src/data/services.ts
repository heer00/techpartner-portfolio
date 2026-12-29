export type ServicePreviewKey =
  | "websites"
  | "webapps"
  | "crm"
  | "interactive"
  | "ecommerce"
  | "ai"
  | "branding";

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  problem: string;
  approach: string;
  outcomes: string[];
  stack: string[];
  previewKey: ServicePreviewKey;
  featuredOnHome: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "website-design-development",
    number: "01",
    title: "Website Design & Development",
    shortTitle: "Websites",
    tagline: "Flagship digital presence engineered for speed and clarity.",
    description:
      "High-contrast, responsive marketing and corporate websites designed around your brand story, search visibility, and conversion paths—never generic templates.",
    problem:
      "Outdated or cookie-cutter websites blur your brand into competitors, load slowly on mobile, and fail to turn curious visitors into qualified inquiries.",
    approach:
      "We pair editorial art direction with semantic Next.js engineering, modular CMS-ready structures, and Core Web Vitals optimization from day one.",
    outcomes: [
      "Bespoke visual language & responsive grid",
      "SEO-ready structure, metadata & sitemap",
      "Sub-second page transitions & clean code",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    previewKey: "websites",
    featuredOnHome: true,
  },
  {
    id: "custom-web-applications",
    number: "02",
    title: "Custom Web Application Development",
    shortTitle: "Web Apps",
    tagline: "Tailored software built around the way your team actually works.",
    description:
      "End-to-end product engineering for dashboards, client portals, internal operations tools, and SaaS MVPs designed to scale cleanly as requirements evolve.",
    problem:
      "Off-the-shelf tools force awkward workarounds, scattered spreadsheets, and manual data entry that slow your team down as complexity grows.",
    approach:
      "We model your workflows directly into clean APIs, relational databases, role-based access, and crisp interfaces that feel effortless to use daily.",
    outcomes: [
      "Modular full-stack architecture",
      "Auth, roles & real-time state workflows",
      "Maintainable, well-typed codebase",
    ],
    stack: ["React", "Next.js", "FastAPI", "Node.js", "PostgreSQL"],
    previewKey: "webapps",
    featuredOnHome: true,
  },
  {
    id: "crm-development-management",
    number: "03",
    title: "CRM Development & Management",
    shortTitle: "CRM Systems",
    tagline: "One calm command center for leads, clients, and pipelines.",
    description:
      "Custom CRM platforms and tailored workflow management built to centralize contacts, automate follow-ups, track deal velocity, and keep your team aligned.",
    problem:
      "Leads slip through the cracks across email threads, chat apps, and disconnected spreadsheets—leaving leadership without reliable visibility.",
    approach:
      "We architect focused pipelines, activity logs, smart filters, and clean reporting views tailored precisely to your sales and delivery process.",
    outcomes: [
      "Unified client & pipeline records",
      "Automated status triggers & reminders",
      "Executive visibility with zero clutter",
    ],
    stack: ["React", "FastAPI", "PostgreSQL", "REST APIs"],
    previewKey: "crm",
    featuredOnHome: true,
  },
  {
    id: "animated-interactive-websites",
    number: "04",
    title: "Animated & Interactive Websites",
    shortTitle: "Interactive",
    tagline: "Purposeful motion that makes stories impossible to ignore.",
    description:
      "Choreographed scroll storytelling, tactile micro-interactions, kinetic typography, and interactive product demos crafted for smooth 60fps performance.",
    problem:
      "Static pages feel flat and forgettable—while over-animated sites feel sluggish, chaotic, and frustrating to navigate on real devices.",
    approach:
      "We choreograph GSAP ScrollTrigger timelines and Framer Motion transitions with restraint, physics, GPU-composited transforms, and full reduced-motion support.",
    outcomes: [
      "60fps GPU-friendly choreography",
      "Accessible prefers-reduced-motion fallback",
      "Distinctive brand recall & delight",
    ],
    stack: ["GSAP", "ScrollTrigger", "Framer Motion", "Lenis", "SVG"],
    previewKey: "interactive",
    featuredOnHome: true,
  },
  {
    id: "ecommerce-development",
    number: "05",
    title: "E-commerce Development",
    shortTitle: "E-commerce",
    tagline: "Storefronts designed to convert, merchandise, and scale.",
    description:
      "Contemporary online stores with refined product storytelling, fast filtering, frictionless cart/checkout experiences, and maintainable inventory workflows.",
    problem:
      "Clunky store templates dilute product quality, create mobile checkout friction, and limit how creatively you can merchandise launches.",
    approach:
      "We build sharp editorial storefronts backed by reliable Node.js APIs, structured product variants, optimistic cart state, and clean payment integrations.",
    outcomes: [
      "Editorial product detail experiences",
      "Instant filtering & slide-over cart UX",
      "Scalable catalog & order architecture",
    ],
    stack: ["Next.js", "Node.js", "Stripe-ready", "PostgreSQL"],
    previewKey: "ecommerce",
    featuredOnHome: true,
  },
  {
    id: "ai-integration-automation",
    number: "06",
    title: "AI Integration & Business Automation",
    shortTitle: "AI & Automation",
    tagline: "Practical intelligence wired straight into daily operations.",
    description:
      "Custom workflow automations, intelligent assistants, document processing pipelines, and LLM-powered tools that eliminate repetitive manual effort.",
    problem:
      "Teams burn hours sorting emails, summarizing documents, routing requests, and copying data across tools instead of focusing on high-value work.",
    approach:
      "We identify high-leverage bottlenecks first, then ship reliable human-in-the-loop automations with clear guardrails, observability, and measurable time savings.",
    outcomes: [
      "Workflow orchestration & API glue",
      "Context-aware internal copilots",
      "Reliable monitoring & human review loops",
    ],
    stack: ["Python", "FastAPI", "LLM APIs", "Webhooks", "Automation"],
    previewKey: "ai",
    featuredOnHome: true,
  },
  {
    id: "ui-ux-design-branding",
    number: "07",
    title: "UI/UX Design & Branding",
    shortTitle: "UI/UX & Brand",
    tagline: "Visual systems that unify identity across every touchpoint.",
    description:
      "Product UX architecture, scalable design systems, typography direction, visual identity guidelines, and high-fidelity interactive prototypes.",
    problem:
      "Inconsistent screens, vague visual direction, and unsystematic UI erode trust and slow down development every time a new feature ships.",
    approach:
      "We craft cohesive token systems—color, type scale, spacing, components, and motion principles—that bridge brand personality directly into code.",
    outcomes: [
      "Shared design tokens & component kit",
      "User flows & clickable prototypes",
      "Consistent identity across web & app",
    ],
    stack: ["Figma", "Design Tokens", "Prototyping", "Accessibility"],
    previewKey: "branding",
    featuredOnHome: false,
  },
];
