# TechPartner — Creative Technology Studio Website

Flagship website for **TechPartner**, a three-member creative technology and software development studio.

> *"Your ideas. Our technology. Better possibilities."*

## Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 with custom dark design tokens (`#101014`, `#1C1C22`, `#A5F36B`, `#F2F0EA`, `#A3A3AD`, `#303038`)
- **Typography:** Space Grotesk, Instrument Serif, Inter, JetBrains Mono (via `next/font/google`)
- **Motion:** Framer Motion + GSAP (`ScrollTrigger`) + Lenis smooth scroll (all respecting `prefers-reduced-motion`)
- **Icons:** Lucide React

## Routes

| Route | Description |
| --- | --- |
| `/` | Flagship home page (Hero with interactive console, Intro & marquee, Services bento, Selected Work demos, GSAP 4-step Approach timeline, Connected 3-member Team, Final CTA) |
| `/services` | Alternating deep-dive sections for all 7 services with interactive UI previews & accordions |
| `/work` | Interactive concept portfolio with animated category filters |
| `/work/[slug]` | Dedicated concept detail views (`nexora`, `flowdesk`, `aura-commerce`, `lumio`, `taskpilot`) |
| `/about` | Studio philosophy, 3-member connected team showcase, and technology matrix |
| `/contact` | Configurable Google Form embed (`[GOOGLE_FORM_URL]`) + direct email (`[BUSINESS_EMAIL]`) |
| `/concepts` | Comparison hub for all 10 design directions + Semi-Final build |
| `/option-2` | **Option 02 — Monolith** (Swiss Editorial / Neo-Brutalist Gallery) |
| `/option-3` | **Option 03 — Prism** (Spatial Aurora / Glassmorphic Lab) |
| `/option-4` | **Option 04 — Forge** (Kinetic Terminal / Industrial Instrument) |
| `/option-5` | **Option 05 — Float** (Scrolling Parallax & Floating Drift) |
| `/option-6` | **Option 06 — Keynote** (Cinematic Product Launch Page) |
| `/option-7` | **Option 07 — Vercel Concept** (Live embedded preview of `company-portfolio-theta-kohl.vercel.app`) |
| `/option-8` | **Option 08 — 3D Main Street & 5 Scenes** (Live embedded preview of `company-portfolio-3d.vercel.app/option-1.html` through `option-6.html`) |
| `/option-9` | **Option 09 — Atelier** (Light-only storyline monograph in ivory, emerald & champagne gold) |
| `/option-10` | **Option 10 — Aurelia** (Light-only launch page in pearl, midnight sapphire, antique brass & merlot) |
| `/semi-final` | **Semi-Final — Atelier × Prism** (Option 09 storyline layout with Option 03 dark & light Prism color options) |
| `/sitemap.xml` | Auto-generated SEO sitemap |
| `/robots.txt` | Auto-generated robots configuration |

> **Note:** All five showcase projects (**Nexora**, **FlowDesk**, **Aura Commerce**, **Lumio**, **TaskPilot**) are fictional demonstration concepts and are explicitly labeled as such in the UI.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Configuration & Editing Content

Copy `.env.example` to `.env.local` and supply your real endpoints:

```env
NEXT_PUBLIC_SITE_URL="https://yourdomain.com"
NEXT_PUBLIC_GOOGLE_FORM_URL="https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform?embedded=true"
NEXT_PUBLIC_BUSINESS_EMAIL="hello@yourdomain.com"
NEXT_PUBLIC_GITHUB_URL="https://github.com/..."
NEXT_PUBLIC_LINKEDIN_URL="https://linkedin.com/company/..."
NEXT_PUBLIC_X_URL="https://x.com/..."
NEXT_PUBLIC_DRIBBBLE_URL="https://dribbble.com/..."
```

All copy and structured data live in `src/data/`:

- `src/data/site.ts` — Brand metadata, contact placeholders, socials, process steps, principles
- `src/data/services.ts` — All 7 service definitions
- `src/data/projects.ts` — Concept portfolio projects
- `src/data/team.ts` — Editable 3-member team placeholders (`Team Member 01–03`) & tech stack matrix

## Keyboard Shortcut

Press `Cmd + K` (macOS) or `Ctrl + K` (Windows/Linux) anywhere on the site to open the quick-jump command palette.
