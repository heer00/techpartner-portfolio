"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Info } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from "@/data/projects";
import { ProjectPreview } from "@/components/visuals/ProjectPreview";
import { MaskedHeadline, SectionEyebrow } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function WorkClient() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-[#101014] pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Hero */}
        <SectionEyebrow index="WORK" label="Concept Portfolio" />
        <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.6rem,5.4vw,4.9rem)] font-semibold leading-[1.01] tracking-[-0.04em] text-[#F2F0EA]">
          <MaskedHeadline
            lines={[
              <>Selected concepts built</>,
              <>
                to{" "}
                <span className="font-serif font-normal italic text-[#A5F36B]">
                  demonstrate
                </span>{" "}
                our craft.
              </>,
            ]}
          />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.55 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-[#A3A3AD] sm:text-lg"
        >
          Each project below explores a distinct product category, visual language,
          and technical architecture—from editorial corporate sites to custom CRMs and
          interactive brand worlds.
        </motion.p>

        {/* Transparent demo disclaimer */}
        <div className="mt-7 inline-flex max-w-2xl items-start gap-2.5 rounded-2xl border border-[#303038] bg-[#15151A] px-4 py-3 text-xs leading-relaxed text-[#A3A3AD]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A5F36B]" />
          <span>
            <strong className="font-medium text-[#F2F0EA]">Demonstration Showcase:</strong>{" "}
            Nexora, FlowDesk, Aura Commerce, Lumio, and TaskPilot are fictional portfolio
            concepts created by TechPartner—not real client engagements.
          </span>
        </div>

        {/* Category Filters */}
        <div className="mt-12 flex flex-wrap items-center gap-2 border-b border-[#303038] pb-6">
          {PROJECT_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "relative rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition cursor-pointer",
                  active
                    ? "text-[#0B0B0E]"
                    : "border border-[#303038] bg-[#15151A] text-[#A3A3AD] hover:border-[#A5F36B]/50 hover:text-[#F2F0EA]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="work-filter-pill"
                    className="absolute inset-0 rounded-full bg-[#A5F36B]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="mt-10 grid gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.38,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  idx === 0 && activeCategory === "All" && "md:col-span-2"
                )}
              >
                <Link
                  href={`/work/${project.slug}`}
                  data-cursor="OPEN"
                  className="group block h-full overflow-hidden rounded-2xl border border-[#303038] bg-[#141419] transition hover:border-[#A5F36B]/55"
                >
                  <div className="overflow-hidden border-b border-[#303038]">
                    <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                      <ProjectPreview
                        slug={project.slug}
                        className={
                          idx === 0 && activeCategory === "All"
                            ? "aspect-[16/9] md:aspect-[21/9]"
                            : undefined
                        }
                      />
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6f6f79]">
                        {project.index} · {project.year}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#303038] bg-[#101014] px-3 py-0.5 font-mono text-[10px] text-[#F2F0EA]">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: project.accent }}
                        />
                        <span>{project.category}</span>
                      </span>
                    </div>

                    <div className="mt-3 flex items-start justify-between gap-4">
                      <div>
                        <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#F2F0EA] transition group-hover:text-[#A5F36B] sm:text-3xl">
                          {project.name}
                        </h2>
                        <p className="mt-1 font-mono text-[11px] text-[#A3A3AD]">
                          {project.industry}
                        </p>
                      </div>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#303038] bg-[#101014] text-[#A3A3AD] transition group-hover:border-[#A5F36B] group-hover:bg-[#A5F36B] group-hover:text-[#0B0B0E]">
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A3A3AD] sm:text-[15px]">
                      {project.shortDescription}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#303038] bg-[#101014] px-2.5 py-1 font-mono text-[10px] text-[#A3A3AD]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
