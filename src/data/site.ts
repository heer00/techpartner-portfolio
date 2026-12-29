export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  configured: boolean;
}

const rawFormUrl = process.env.NEXT_PUBLIC_GOOGLE_FORM_URL?.trim();
const rawEmail = process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim();
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE_CONFIG = {
  name: "TechPartner",
  shortMark: "TP",
  tagline: "Your ideas. Our technology. Better possibilities.",
  positioning:
    "We help businesses build a stronger digital identity, streamline their operations and turn ambitious ideas into functional digital products.",
  philosophy:
    "TechPartner is not just another web development company. We combine technology, creativity and business understanding to create digital experiences that help brands stand out.",
  url: rawSiteUrl || "https://techpartner.example",
  teamSize: 3,

  // Replace these in .env.local or directly below when ready.
  googleFormUrl: rawFormUrl || "[GOOGLE_FORM_URL]",
  businessEmail: rawEmail || "[BUSINESS_EMAIL]",
  emailSubject: "New Project Inquiry — TechPartner",
  responseTime: "Typical reply within 1–2 business days (placeholder)",
  availabilityLabel: "Open for select new projects",

  isGoogleFormConfigured:
    Boolean(rawFormUrl) &&
    rawFormUrl !== "[GOOGLE_FORM_URL]" &&
    /^https?:\/\//.test(rawFormUrl || ""),
  isEmailConfigured:
    Boolean(rawEmail) &&
    rawEmail !== "[BUSINESS_EMAIL]" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail || ""),

  get mailtoHref() {
    const email = this.isEmailConfigured ? this.businessEmail : "";
    const subject = encodeURIComponent(this.emailSubject);
    return email ? `mailto:${email}?subject=${subject}` : "#contact-email-config";
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] as const,

  socials: [
    {
      label: "GitHub",
      href: process.env.NEXT_PUBLIC_GITHUB_URL || "#social-github",
      handle: "[GITHUB_HANDLE]",
      configured: Boolean(process.env.NEXT_PUBLIC_GITHUB_URL),
    },
    {
      label: "LinkedIn",
      href: process.env.NEXT_PUBLIC_LINKEDIN_URL || "#social-linkedin",
      handle: "[LINKEDIN_HANDLE]",
      configured: Boolean(process.env.NEXT_PUBLIC_LINKEDIN_URL),
    },
    {
      label: "X / Twitter",
      href: process.env.NEXT_PUBLIC_X_URL || "#social-x",
      handle: "[X_HANDLE]",
      configured: Boolean(process.env.NEXT_PUBLIC_X_URL),
    },
    {
      label: "Dribbble",
      href: process.env.NEXT_PUBLIC_DRIBBBLE_URL || "#social-dribbble",
      handle: "[DRIBBBLE_HANDLE]",
      configured: Boolean(process.env.NEXT_PUBLIC_DRIBBBLE_URL),
    },
  ] satisfies SocialLink[],
};

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discover",
    summary:
      "We map your business goals, user journeys, operational bottlenecks, and technical constraints before a single line of code is written.",
    deliverables: ["Scope & Goals Brief", "System Architecture", "Project Roadmap"],
    duration: "Week 1",
  },
  {
    number: "02",
    title: "Design",
    summary:
      "We craft expressive visual systems, interactive prototypes, and motion direction that turn complex workflows into clear, memorable experiences.",
    deliverables: ["Visual Identity Direction", "UI/UX Prototypes", "Motion Spec"],
    duration: "Weeks 2–3",
  },
  {
    number: "03",
    title: "Develop",
    summary:
      "Clean, scalable engineering across frontend, backend, APIs, and integrations—built in transparent milestones you can inspect live.",
    deliverables: ["Full-Stack Build", "API & Data Layer", "Performance Tuning"],
    duration: "Weeks 3–6",
  },
  {
    number: "04",
    title: "Deliver",
    summary:
      "Rigorous QA across devices, smooth deployment, clear documentation, and collaborative handover so your team moves forward with confidence.",
    deliverables: ["QA & Launch", "Handover Docs", "Post-Launch Support"],
    duration: "Launch & Beyond",
  },
] as const;

export const STUDIO_PRINCIPLES = [
  {
    index: "01",
    title: "Small team, zero layers",
    description:
      "You talk directly with the three people designing, architecting, and building your product—never account managers playing telephone.",
  },
  {
    index: "02",
    title: "Business outcomes first",
    description:
      "Visual craft matters only when it serves clarity, conversion, and operational efficiency. Every interaction earns its place.",
  },
  {
    index: "03",
    title: "Engineering with taste",
    description:
      "From database schema to 60fps micro-interactions, we treat architecture and aesthetics as one continuous craft.",
  },
  {
    index: "04",
    title: "Ownership from zero to one",
    description:
      "Concept, design system, frontend, backend, deployment, and handover—we stay accountable across the entire lifecycle.",
  },
] as const;
