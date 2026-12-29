"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Compass, Cpu, Palette } from "lucide-react";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/site";
import { Reveal, SectionEyebrow } from "@/components/ui/Reveal";

const PILLARS = [
  {
    icon: Palette,
    label: "Creative Direction",
    desc: "Identity, typography, UI/UX, and interaction craft that make brands stand out immediately.",
  },
  {
    icon: Cpu,
    label: "Full-Stack Engineering",
    desc: "Clean Next.js frontends, robust FastAPI & Node.js backends, and scalable data models.",
  },
  {
    icon: Compass,
    label: "Business Thinking",
    desc: "Decisions anchored to clarity, lead flow, operational efficiency, and real growth goals.",
  },
];

const CAPABILITY_MARQUEE = [
  "Next.js",
  "TypeScript",
  "React",
  "Tailwind CSS",
  "Framer Motion",
  "GSAP ScrollTrigger",
  "FastAPI",
  "Node.js",
  "PostgreSQL",
  "CRM Systems",
  "AI Automation",
  "E-commerce",
  "UI/UX Systems",
];

export function HomeIntro() {
  return (
    <section
      id="intro"
      className="relative border-t border-[#303038] bg-[#0B0B0E] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <Reveal>
              <SectionEyebrow index="01" label="Who we are" />
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#F2F0EA] sm:text-5xl">
                More than developers.{" "}
                <span className="font-serif font-normal italic text-[#A5F36B]">
                  Your digital growth partners.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 text-base leading-relaxed text-[#A3A3AD]">
                {SITE_CONFIG.positioning}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-4 text-sm leading-relaxed text-[#6f6f79]">
                {SITE_CONFIG.philosophy} Because we are a tight, three-person studio,
                there are no handoff gaps or diluted vision—just direct collaboration
                and full ownership from first sketch to launch.
              </p>
            </Reveal>
            <Reveal delay={0.26}>
              <Link
                href="/about"
                className="group mt-8 inline-flex items-center gap-2 border-b border-[#303038] pb-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#F2F0EA] transition hover:border-[#A5F36B] hover:text-[#A5F36B]"
              >
                <span>More about our studio</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>

          {/* Right interactive triad stack */}
          <div className="lg:col-span-6 flex flex-col justify-center gap-4">
            {PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.label} delay={0.08 * i}>
                  <motion.div
                    whileHover={{ x: 6 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="group flex items-start gap-4 rounded-2xl border border-[#303038] bg-[#141419] p-5 transition hover:border-[#A5F36B]/45 hover:bg-[#191920]"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#303038] bg-[#101014] text-[#A5F36B] transition group-hover:border-[#A5F36B]/40 group-hover:bg-[#A5F36B]/10">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-[#6f6f79]">
                          0{i + 1}
                        </span>
                        <h3 className="font-display text-lg font-medium text-[#F2F0EA]">
                          {pillar.label}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#A3A3AD]">
                        {pillar.desc}
                      </p>
                    </div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* Pausable tech marquee inspired by nadhir.dev */}
      <div className="mt-20 overflow-hidden border-y border-[#303038]/70 bg-[#101014] py-4">
        <div className="animate-marquee items-center gap-8">
          {[...CAPABILITY_MARQUEE, ...CAPABILITY_MARQUEE].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex shrink-0 items-center gap-8 font-mono text-xs uppercase tracking-[0.14em] text-[#A3A3AD] transition hover:text-[#A5F36B]"
            >
              <span>{item}</span>
              <span className="h-1 w-1 rounded-full bg-[#A5F36B]/70" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
