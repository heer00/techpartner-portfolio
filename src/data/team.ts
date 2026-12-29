export interface TeamMember {
  id: string;
  index: string;
  name: string;
  role: string;
  monogram: string;
  intro: string;
  bio: string;
  skills: string[];
  accentColor: string;
  nodeLabel: string;
  imageUrl?: string; // Optional: replace with real /images/heer.jpg etc. later
  socials: {
    github?: string;
    linkedin?: string;
    x?: string;
  };
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "heer-mehta",
    index: "01",
    name: "Heer Mehta",
    role: "Design & Creative Direction [Editable]",
    monogram: "HM",
    intro:
      "Co-founder at TechPartner. Role description and portrait can be customized anytime.",
    bio: "Shapes brand systems, UI/UX flows, and expressive typography—ensuring every interface feels intentional, cohesive, and unmistakable.",
    skills: ["UI/UX Design", "Brand Systems", "Prototyping", "Motion Direction"],
    accentColor: "#A5F36B",
    nodeLabel: "DESIGN",
    socials: {
      linkedin: "#heer-mehta-linkedin",
      x: "#heer-mehta-x",
    },
  },
  {
    id: "chintan-mankodia",
    index: "02",
    name: "Chintan Mankodia",
    role: "Frontend & Interaction Engineering [Editable]",
    monogram: "CM",
    intro:
      "Co-founder at TechPartner. Role description and portrait can be customized anytime.",
    bio: "Translates creative ambition into crisp, responsive React and Next.js interfaces driven by smooth 60fps animations and accessible architecture.",
    skills: ["Next.js", "TypeScript", "GSAP", "Framer Motion"],
    accentColor: "#6BE7F3",
    nodeLabel: "FRONTEND",
    socials: {
      github: "#chintan-mankodia-github",
      linkedin: "#chintan-mankodia-linkedin",
    },
  },
  {
    id: "smit-parikh",
    index: "03",
    name: "Smit Parikh",
    role: "Full-Stack Systems & Automation [Editable]",
    monogram: "SP",
    intro:
      "Co-founder at TechPartner. Role description and portrait can be customized anytime.",
    bio: "Architects reliable APIs, CRM data models, backend services, and AI workflow automations that keep businesses running effortlessly.",
    skills: ["FastAPI", "Node.js", "PostgreSQL", "AI Automation"],
    accentColor: "#F3C66B",
    nodeLabel: "SYSTEMS",
    socials: {
      github: "#smit-parikh-github",
      linkedin: "#smit-parikh-linkedin",
    },
  },
];

export const TECH_STACK_GROUPS = [
  {
    category: "Frontend & Motion",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "GSAP",
      "Lenis",
      "HTML5 / SVG",
    ],
  },
  {
    category: "Backend & Data",
    items: [
      "Node.js",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "REST APIs",
      "Auth Systems",
      "Webhooks",
    ],
  },
  {
    category: "Product & Design",
    items: [
      "Figma",
      "Design Systems",
      "Interactive Prototyping",
      "Brand Direction",
      "Responsive UX",
      "Accessibility",
    ],
  },
  {
    category: "AI & Operations",
    items: [
      "LLM Integrations",
      "Workflow Automation",
      "CRM Architecture",
      "Analytics Setup",
      "SEO Foundations",
      "Performance Audits",
    ],
  },
] as const;
