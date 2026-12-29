"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Minus, Plus } from "lucide-react";
import { PROCESS_STEPS, SITE_CONFIG, STUDIO_PRINCIPLES } from "@/data/site";
import { SERVICES } from "@/data/services";
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from "@/data/projects";
import { TEAM_MEMBERS } from "@/data/team";
import { ProjectPreview } from "@/components/visuals/ProjectPreview";
import { useTheme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";

/**
 * OPTION 02 — MONOLITH
 * Swiss Editorial / Neo-Brutalist Gallery aesthetic:
 * - Zero border-radius, razor-sharp 1px structural rules
 * - Vermilion signal red (#E63B2E) accent against newsprint / graphite
 * - Mechanical clip-path wipes & expandable Swiss ledger rows
 */
export function OptionMonolith() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  const [openService, setOpenService] = useState<string | null>(SERVICES[0].id);
  const [activeCat, setActiveCat] = useState<ProjectCategory>("All");
  const [hoveredDiscipline, setHoveredDiscipline] = useState<number>(0);

  const bg = isLight ? "bg-[#F5F2EB] text-[#0E0E0D]" : "bg-[#111110] text-[#F5F2EB]";
  const rule = isLight ? "border-[#0E0E0D]/20" : "border-[#F5F2EB]/18";
  const ruleStrong = isLight ? "border-[#0E0E0D]" : "border-[#F5F2EB]";
  const muted = isLight ? "text-[#4D4A44]" : "text-[#A7A39B]";
  const panelBg = isLight ? "bg-[#ECE8DF]" : "bg-[#181816]";
  const accent = "#E63B2E";

  const disciplines = [
    {
      code: "01",
      title: "Brand & Identity",
      lead: "Heer Mehta",
      note: "Editorial type systems, UI/UX flows, and visual languages that refuse to blend in.",
    },
    {
      code: "02",
      title: "Interactive Web",
      lead: "Chintan Mankodia",
      note: "Next.js experiences choreographed with crisp motion and accessible speed.",
    },
    {
      code: "03",
      title: "Systems & AI",
      lead: "Smit Parikh",
      note: "Custom CRMs, FastAPI backends, PostgreSQL models, and workflow automation.",
    },
  ];

  const filteredProjects =
    activeCat === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === activeCat);

  return (
    <div
      data-preserve-dark={!isLight ? "true" : undefined}
      className={cn("min-h-screen pt-20 font-sans transition-colors duration-300", bg)}
    >
      {/* Swiss Masthead Strip */}
      <div className={cn("border-y", ruleStrong)}>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] lg:px-8">
          <span className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 bg-[#E63B2E]" />
            <span>Option 02 / Monolith Editorial</span>
          </span>
          <span className={muted}>Issue 2026 · 3-Member Studio</span>
          <span className="hidden md:inline">
            Heer Mehta · Chintan Mankodia · Smit Parikh
          </span>
        </div>
      </div>

      {/* Poster-Scale Typographic Hero */}
      <section className={cn("border-b", ruleStrong)}>
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <motion.div
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            animate={{ clipPath: "inset(0 0% 0 0)" }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 inline-block bg-[#E63B2E] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-white"
          >
            Creative Technology Studio
          </motion.div>

          <h1 className="font-display text-[clamp(3rem,8.4vw,7.4rem)] font-bold uppercase leading-[0.9] tracking-[-0.05em]">
            <motion.span
              className="block"
              initial={{ opacity: 0, x: -32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              Good Ideas
            </motion.span>
            <motion.span
              className="block font-serif font-normal italic lowercase tracking-[-0.02em] text-[#E63B2E]"
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              deserve extraordinary
            </motion.span>
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              Digital Work.
            </motion.span>
          </h1>

          {/* Brutalist 3-column index strip */}
          <div className={cn("mt-14 grid border-t pt-8 lg:grid-cols-12 lg:gap-10", rule)}>
            <div className="lg:col-span-5">
              <p className={cn("text-base leading-relaxed sm:text-lg", muted)}>
                {SITE_CONFIG.positioning}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 bg-[#E63B2E] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-white transition hover:bg-[#c82d21]"
                >
                  <span>Explore Plates</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className={cn(
                    "inline-flex items-center gap-2 border px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] transition",
                    ruleStrong,
                    isLight
                      ? "hover:bg-[#0E0E0D] hover:text-[#F5F2EB]"
                      : "hover:bg-[#F5F2EB] hover:text-[#0E0E0D]"
                  )}
                >
                  <span>Start a Project</span>
                </Link>
              </div>
            </div>

            {/* Interactive hover discipline index */}
            <div className={cn("mt-10 border-t lg:col-span-7 lg:mt-0 lg:border-t-0 lg:border-l lg:pl-10", rule)}>
              {disciplines.map((item, i) => {
                const active = hoveredDiscipline === i;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onMouseEnter={() => setHoveredDiscipline(i)}
                    onFocus={() => setHoveredDiscipline(i)}
                    onClick={() => setHoveredDiscipline(i)}
                    className={cn(
                      "flex w-full items-start justify-between gap-4 border-b py-4 text-left transition cursor-pointer",
                      rule,
                      active && (isLight ? "bg-[#0E0E0D]/[0.03]" : "bg-white/[0.04]")
                    )}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className="font-mono text-xs"
                        style={{ color: active ? accent : undefined }}
                      >
                        {item.code}
                      </span>
                      <div>
                        <div className="font-display text-xl font-semibold uppercase tracking-[-0.02em]">
                          {item.title}
                        </div>
                        <AnimatePresence initial={false}>
                          {active && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.22 }}
                              className={cn("mt-1 max-w-md text-xs leading-relaxed", muted)}
                            >
                              {item.note}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-[#E63B2E]">
                      {item.lead}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Kinetic Ticker Banner */}
      <div className="overflow-hidden border-b border-[#0E0E0D] bg-[#E63B2E] py-3 text-white">
        <div className="animate-marquee items-center gap-10 font-mono text-xs uppercase tracking-[0.2em]">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="inline-flex shrink-0 items-center gap-10">
              <span>{SITE_CONFIG.tagline}</span>
              <span>■</span>
              <span>7 Capabilities</span>
              <span>■</span>
              <span>3 Builders · Zero Layers</span>
              <span>■</span>
            </span>
          ))}
        </div>
      </div>

      {/* Expandable Swiss Services Ledger */}
      <section className={cn("border-b", ruleStrong)}>
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E63B2E]">
                Section 01 / Services Ledger
              </div>
              <h2 className="mt-3 font-display text-4xl font-bold uppercase tracking-[-0.04em] sm:text-6xl">
                Seven Disciplines.
              </h2>
            </div>
            <p className={cn("max-w-sm text-sm", muted)}>
              Select any row to expand the business problem, our engineering approach,
              and core technology stack.
            </p>
          </div>

          <div className={cn("border-t", ruleStrong)}>
            {SERVICES.map((svc) => {
              const isOpen = openService === svc.id;
              return (
                <div key={svc.id} className={cn("border-b", rule)}>
                  <button
                    type="button"
                    onClick={() => setOpenService(isOpen ? null : svc.id)}
                    aria-expanded={isOpen}
                    className={cn(
                      "group flex w-full items-center justify-between gap-4 py-6 text-left transition cursor-pointer",
                      isOpen && panelBg,
                      isOpen ? "px-4" : "px-0 hover:px-2"
                    )}
                  >
                    <div className="flex items-baseline gap-6">
                      <span className="font-mono text-sm font-medium text-[#E63B2E]">
                        {svc.number}
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-semibold tracking-[-0.02em] sm:text-3xl">
                          {svc.title}
                        </h3>
                        <p className={cn("mt-1 hidden text-xs sm:block", muted)}>
                          {svc.tagline}
                        </p>
                      </div>
                    </div>
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center border transition",
                        ruleStrong,
                        isOpen && "bg-[#E63B2E] border-[#E63B2E] text-white"
                      )}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className={cn("grid gap-8 px-4 pb-8 pt-2 lg:grid-cols-12", panelBg)}>
                          <div className="lg:col-span-5">
                            <p className="text-sm leading-relaxed">{svc.description}</p>
                            <div className="mt-5 flex flex-wrap gap-2">
                              {svc.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className={cn("border px-2.5 py-1 font-mono text-[10px] uppercase", rule)}
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                            <div className={cn("border-l-2 border-[#E63B2E] pl-4")}>
                              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E63B2E]">
                                Problem
                              </div>
                              <p className={cn("mt-2 text-xs leading-relaxed", muted)}>
                                {svc.problem}
                              </p>
                            </div>
                            <div className={cn("border-l pl-4", ruleStrong)}>
                              <div className="font-mono text-[10px] uppercase tracking-[0.14em]">
                                Approach
                              </div>
                              <p className={cn("mt-2 text-xs leading-relaxed", muted)}>
                                {svc.approach}
                              </p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Plates — Concept Work */}
      <section className={cn("border-b", ruleStrong)}>
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E63B2E]">
                Section 02 / Selected Plates (Demo Concepts)
              </div>
              <h2 className="mt-3 font-display text-4xl font-bold uppercase tracking-[-0.04em] sm:text-6xl">
                Concept Archive.
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {PROJECT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className={cn(
                    "border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition cursor-pointer",
                    activeCat === cat
                      ? "border-[#E63B2E] bg-[#E63B2E] text-white"
                      : cn(rule, "hover:border-[#E63B2E]")
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className={cn("mt-12 grid border-t border-l md:grid-cols-2", rule)}>
            {filteredProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className={cn(
                  "group relative flex flex-col justify-between border-r border-b p-6 transition sm:p-8",
                  rule,
                  isLight ? "hover:bg-[#ECE8DF]" : "hover:bg-[#191916]"
                )}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                    <span className="text-[#E63B2E]">PLATE {project.index}</span>
                    <span className={muted}>{project.category}</span>
                  </div>

                  <div className={cn("overflow-hidden border", ruleStrong)}>
                    <div className="transition-transform duration-500 group-hover:scale-[1.03]">
                      <ProjectPreview slug={project.slug} compact />
                    </div>
                  </div>

                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-3xl font-bold uppercase tracking-[-0.03em] transition group-hover:text-[#E63B2E]">
                      {project.name}
                    </h3>
                    <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
                  </div>
                  <p className={cn("mt-2 text-sm leading-relaxed", muted)}>
                    {project.shortDescription}
                  </p>
                </div>

                <div className={cn("mt-5 flex flex-wrap gap-2 border-t pt-4 font-mono text-[10px] uppercase", rule)}>
                  {project.stack.map((tech) => (
                    <span key={tech} className={muted}>
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Process 4-Column Spec Grid */}
      <section className={cn("border-b", ruleStrong, panelBg)}>
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E63B2E]">
            Section 03 / Method
          </div>
          <h2 className="mt-3 font-display text-4xl font-bold uppercase tracking-[-0.04em] sm:text-5xl">
            Four-Step Execution.
          </h2>
          <div className={cn("mt-12 grid border-t border-l sm:grid-cols-2 lg:grid-cols-4", rule)}>
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className={cn("border-r border-b p-6", rule)}>
                <div className="flex items-baseline justify-between">
                  <span className="font-serif text-5xl italic text-[#E63B2E]">
                    {step.number}
                  </span>
                  <span className={cn("font-mono text-[10px] uppercase", muted)}>
                    {step.duration}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold uppercase tracking-[-0.02em]">
                  {step.title}
                </h3>
                <p className={cn("mt-3 text-sm leading-relaxed", muted)}>
                  {step.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brutalist Team Manifesto */}
      <section className={cn("border-b", ruleStrong)}>
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E63B2E]">
                Section 04 / Roster
              </div>
              <h2 className="mt-3 font-display text-4xl font-bold uppercase tracking-[-0.04em] sm:text-6xl">
                Three Minds.{" "}
                <span className="font-serif font-normal italic lowercase text-[#E63B2E]">
                  one studio.
                </span>
              </h2>
            </div>
            <div className={cn("text-sm leading-relaxed lg:col-span-5", muted)}>
              {STUDIO_PRINCIPLES[0].description}
            </div>
          </div>

          <div className={cn("grid border-t border-l md:grid-cols-3", rule)}>
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className={cn(
                  "relative overflow-hidden border-r border-b p-7 sm:p-8",
                  rule
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute -right-4 -bottom-10 font-serif text-[180px] italic leading-none select-none",
                    isLight ? "text-[#0E0E0D]/[0.05]" : "text-white/[0.04]"
                  )}
                >
                  {member.name.charAt(0)}
                </span>
                <div className="relative z-10">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                    <span className="text-[#E63B2E]">NO. {member.index}</span>
                    <span className={muted}>{member.nodeLabel}</span>
                  </div>
                  <h3 className="mt-8 font-display text-3xl font-bold tracking-[-0.03em]">
                    {member.name}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase text-[#E63B2E]">
                    {member.role.replace(" [Editable]", "")}
                  </p>
                  <p className={cn("mt-4 text-sm leading-relaxed", muted)}>
                    {member.bio}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className={cn("border px-2 py-0.5 font-mono text-[10px]", rule)}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bold Closing CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E63B2E]">
              Initiate Project
            </div>
            <h2 className="mt-3 font-display text-5xl font-bold uppercase leading-[0.94] tracking-[-0.045em] sm:text-7xl">
              Have something{" "}
              <span className="font-serif font-normal italic lowercase text-[#E63B2E]">
                exciting
              </span>{" "}
              in mind?
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-[#E63B2E] px-8 py-4 font-mono text-xs uppercase tracking-[0.16em] text-white transition hover:bg-[#c82d21]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
