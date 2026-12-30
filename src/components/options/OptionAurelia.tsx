"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Check, Play, Sparkles } from "lucide-react";
import { PROCESS_STEPS, SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { PROJECTS } from "@/data/projects";
import { TEAM_MEMBERS } from "@/data/team";
import { ProjectPreview } from "@/components/visuals/ProjectPreview";
import { ServicePreview } from "@/components/visuals/ServicePreview";
import { cn } from "@/lib/utils";

const LAUNCH_CHAPTERS = [
  {
    id: "presence",
    label: "Web & Brand",
    eyebrow: "Launch Suite 01",
    title: "Digital identity crafted for first impressions that last.",
    description:
      "Bespoke marketing sites, expressive typography systems, and responsive UI/UX built on Next.js to turn curious visitors into serious conversations.",
    serviceIndices: [0, 6],
    preview: "websites" as const,
  },
  {
    id: "systems",
    label: "Apps & CRM",
    eyebrow: "Launch Suite 02",
    title: "Bespoke software aligned precisely to your operations.",
    description:
      "Replace fragile spreadsheets with serene custom CRMs, client portals, and internal web applications powered by FastAPI, Node.js, and PostgreSQL.",
    serviceIndices: [1, 2],
    preview: "crm" as const,
  },
  {
    id: "commerce",
    label: "Motion & Commerce",
    eyebrow: "Launch Suite 03",
    title: "Interactive experiences and storefronts designed to convert.",
    description:
      "Choreographed 60fps scroll motion paired with contemporary editorial e-commerce architecture that elevates product perception and mobile checkout.",
    serviceIndices: [3, 4],
    preview: "ecommerce" as const,
  },
  {
    id: "intelligence",
    label: "AI & Automation",
    eyebrow: "Launch Suite 04",
    title: "Practical intelligence integrated into daily workflows.",
    description:
      "Eliminate repetitive manual work with reliable webhooks, document pipelines, and human-in-the-loop LLM copilots built with clear guardrails.",
    serviceIndices: [5],
    preview: "ai" as const,
  },
] as const;

/**
 * OPTION 10 — AURELIA (LIGHT THEME ONLY)
 * Refined Private-Client Launch Page:
 * - Gallery Pearl (#FDFCFB), Mist (#F5F2EC), Midnight Sapphire (#0E1E38),
 *   Antique Brass (#B08A4E), Deep Merlot (#6E2334)
 * - Always light regardless of global theme toggle
 * - Grand unveiling hero, scroll-expanding showcase plinth,
 *   interactive Launch Suite selector, full 7-service spec ledger
 */
export function OptionAurelia() {
  const plinthRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: plinthScroll } = useScroll({
    target: plinthRef,
    offset: ["start end", "center center"],
  });
  const plinthScale = useTransform(plinthScroll, [0, 1], [0.91, 1]);
  const plinthY = useTransform(plinthScroll, [0, 1], [36, 0]);

  const [activeProjectSlug, setActiveProjectSlug] = useState(PROJECTS[0].slug);
  const [activeSuiteId, setActiveSuiteId] = useState<string>(LAUNCH_CHAPTERS[0].id);

  const activeProject =
    PROJECTS.find((p) => p.slug === activeProjectSlug) ?? PROJECTS[0];
  const activeSuite =
    LAUNCH_CHAPTERS.find((c) => c.id === activeSuiteId) ?? LAUNCH_CHAPTERS[0];

  return (
    <div
      data-light-only="true"
      style={{ colorScheme: "light" }}
      className="relative min-h-screen overflow-x-clip bg-[#FDFCFB] text-[#0E1E38]"
    >
      {/* Subtle Top Sapphire-Brass Atmospheric Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px]"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 0%, rgba(176,138,78,0.14), rgba(14,30,56,0.03) 50%, transparent 78%)",
        }}
      />

      {/* Grand Unveiling Hero */}
      <section className="relative mx-auto max-w-5xl px-6 pt-32 pb-16 text-center sm:pt-40 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="inline-flex items-center gap-2.5 rounded-full border border-[#E2D9C8] bg-white px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#0E1E38] shadow-sm"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#B08A4E]" />
          <span>Option 10 · Aurelia Launch · Light Only</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 font-display text-[clamp(3rem,7.8vw,6.6rem)] font-semibold leading-[0.96] tracking-[-0.045em] text-[#0E1E38]"
        >
          Introducing{" "}
          <span className="font-serif font-normal italic text-[#B08A4E]">
            TechPartner.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="mx-auto mt-6 max-w-xl font-serif text-2xl italic text-[#6E2334] sm:text-3xl"
        >
          {SITE_CONFIG.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.3 }}
          className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#4E5563]"
        >
          {SITE_CONFIG.positioning}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.38 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3.5"
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#0E1E38] px-8 py-4 text-sm font-medium text-[#FDFCFB] shadow-[0_16px_38px_-14px_rgba(14,30,56,0.45)] transition hover:bg-[#173056]"
          >
            <span>Reserve a Discovery Call</span>
            <ArrowUpRight className="h-4 w-4 text-[#DFBF86]" />
          </Link>
          <a
            href="#aurelia-plinth"
            className="inline-flex items-center gap-2 rounded-full border border-[#D8D0C2] bg-white px-7 py-4 text-sm font-medium text-[#0E1E38] transition hover:border-[#B08A4E]"
          >
            <Play className="h-3.5 w-3.5 text-[#B08A4E]" />
            <span>Preview the Showcase</span>
          </a>
        </motion.div>

        {/* Refined Launch Specs Strip */}
        <div className="mx-auto mt-14 grid max-w-2xl grid-cols-3 divide-x divide-[#E4DDD0] border-y border-[#E4DDD0] py-6">
          <div>
            <div className="font-display text-3xl font-semibold tracking-tight text-[#0E1E38]">
              03
            </div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7280]">
              Founding Partners
            </div>
          </div>
          <div>
            <div className="font-display text-3xl font-semibold tracking-tight text-[#B08A4E]">
              07
            </div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7280]">
              Service Suites
            </div>
          </div>
          <div>
            <div className="font-display text-3xl font-semibold tracking-tight text-[#6E2334]">
              04
            </div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7280]">
              Launch Phases
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-Expanding Showcase Plinth */}
      <section
        id="aurelia-plinth"
        ref={plinthRef}
        className="mx-auto max-w-6xl scroll-mt-24 px-6 py-8 lg:px-8"
      >
        <motion.div
          style={{ scale: plinthScale, y: plinthY }}
          className="overflow-hidden rounded-[2rem] border border-[#E2D9C8] bg-white p-4 shadow-[0_32px_90px_-36px_rgba(14,30,56,0.22)] sm:p-6"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#EFEAE0] pb-4">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#0E1E38]">
              <Sparkles className="h-3.5 w-3.5 text-[#B08A4E]" />
              <span>Demo Concept Spotlight · {activeProject.name}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PROJECTS.map((proj) => {
                const active = proj.slug === activeProjectSlug;
                return (
                  <button
                    key={proj.slug}
                    type="button"
                    onClick={() => setActiveProjectSlug(proj.slug)}
                    className={cn(
                      "relative rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition cursor-pointer",
                      active
                        ? "bg-[#0E1E38] text-[#FDFCFB]"
                        : "bg-[#F5F2EC] text-[#4E5563] hover:text-[#0E1E38]"
                    )}
                  >
                    {proj.name}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden rounded-2xl border border-[#E2D9C8]"
            >
              <ProjectPreview slug={activeProject.slug} />
            </motion.div>
          </AnimatePresence>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 px-1">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E2334]">
                {activeProject.category} · {activeProject.industry}
              </span>
              <p className="mt-1 text-sm text-[#4E5563]">
                {activeProject.shortDescription}
              </p>
            </div>
            <Link
              href={`/work/${activeProject.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0E1E38]/20 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#0E1E38] transition hover:border-[#0E1E38] hover:bg-[#0E1E38] hover:text-[#FDFCFB]"
            >
              <span>Inspect Concept</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Interactive Launch Suite Selector */}
      <section className="mt-20 border-y border-[#E4DDD0] bg-[#F5F2EC] py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="text-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6E2334]">
              Signature Suites
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.035em] text-[#0E1E38] sm:text-5xl">
              Tailored capabilities,{" "}
              <span className="font-serif font-normal italic text-[#B08A4E]">
                one refined standard.
              </span>
            </h2>
          </div>

          <div className="mx-auto mt-10 flex w-fit flex-wrap justify-center gap-1.5 rounded-full border border-[#DDD5C7] bg-white p-1.5 shadow-sm">
            {LAUNCH_CHAPTERS.map((suite) => {
              const active = suite.id === activeSuiteId;
              return (
                <button
                  key={suite.id}
                  type="button"
                  onClick={() => setActiveSuiteId(suite.id)}
                  className={cn(
                    "relative rounded-full px-5 py-2 text-xs font-medium transition cursor-pointer",
                    active ? "text-[#FDFCFB]" : "text-[#4E5563] hover:text-[#0E1E38]"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="aurelia-suite-pill"
                      className="absolute inset-0 rounded-full bg-[#0E1E38]"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{suite.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl border border-[#DDD5C7] bg-white p-6 shadow-[0_24px_60px_-34px_rgba(14,30,56,0.18)] sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSuite.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28 }}
                className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#B08A4E]">
                    {activeSuite.eyebrow}
                  </span>
                  <h3 className="mt-2 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-[#0E1E38]">
                    {activeSuite.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#4E5563] sm:text-base">
                    {activeSuite.description}
                  </p>
                  <div className="mt-6 space-y-2.5 border-t border-[#EFEAE0] pt-5">
                    {activeSuite.serviceIndices.map((idx) => {
                      const s = SERVICES[idx];
                      return (
                        <div key={s.id} className="flex items-start gap-2.5 text-sm">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B08A4E]" />
                          <div>
                            <span className="font-medium text-[#0E1E38]">{s.title}</span>
                            <span className="block text-xs text-[#6B7280]">{s.tagline}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <Link
                    href="/contact"
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#0E1E38] px-6 py-3 text-sm font-medium text-[#FDFCFB] transition hover:bg-[#173056]"
                  >
                    <span>Inquire About {activeSuite.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#DFBF86]" />
                  </Link>
                </div>

                <div className="lg:col-span-6">
                  <ServicePreview type={activeSuite.preview} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Full 7-Capability Spec Index */}
      <section className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E4DDD0] pb-8 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6E2334]">
              Complete Catalogue
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-[#0E1E38] sm:text-4xl">
              All 7 Services at a Glance
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex w-fit items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#0E1E38] transition hover:text-[#B08A4E]"
          >
            <span>Open Detailed Page</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-[#E4DDD0]">
          {SERVICES.map((svc) => (
            <Link
              key={svc.id}
              href={`/services#${svc.id}`}
              className="group grid items-center gap-4 py-5 transition hover:bg-[#F5F2EC]/70 sm:px-3 md:grid-cols-12"
            >
              <span className="font-mono text-xs text-[#B08A4E] md:col-span-1">
                {svc.number}
              </span>
              <span className="font-display text-lg font-semibold text-[#0E1E38] transition group-hover:text-[#6E2334] md:col-span-4">
                {svc.title}
              </span>
              <span className="text-sm text-[#565E6B] md:col-span-5">
                {svc.tagline}
              </span>
              <span className="flex justify-end md:col-span-2">
                <ArrowUpRight className="h-4 w-4 text-[#9AA0AA] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0E1E38]" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Launch Roadmap Timeline */}
      <section className="border-y border-[#E4DDD0] bg-[#F5F2EC] py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="text-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B08A4E]">
              Launch Sequence
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-[#0E1E38] sm:text-5xl">
              Four measured steps to go live.
            </h2>
          </div>

          <div className="relative mt-14">
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="hidden h-px w-full origin-left bg-gradient-to-r from-[#0E1E38] via-[#B08A4E] to-[#6E2334] lg:block"
            />
            <div className="mt-0 grid gap-6 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl border border-[#DDD5C7] bg-white p-6"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
                    <span className="text-[#B08A4E]">{step.number}</span>
                    <span className="text-[#6B7280]">{step.duration}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-[#0E1E38]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4E5563]">
                    {step.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founding Partners */}
      <section className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
        <div className="text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6E2334]">
            The Founding Trio
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-[#0E1E38] sm:text-5xl">
            Three partners. Direct accountability.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              className="rounded-3xl border border-[#E2D9C8] bg-white p-8 text-center shadow-[0_18px_45px_-30px_rgba(14,30,56,0.16)]"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#B08A4E] bg-[#0E1E38] font-serif text-xl italic text-[#FDFCFB]">
                {member.monogram}
              </div>
              <div className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#B08A4E]">
                {member.nodeLabel}
              </div>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#0E1E38]">
                {member.name}
              </h3>
              <p className="mt-1 text-xs text-[#6B7280]">
                {member.role.replace(" [Editable]", "")}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#4E5563]">
                {member.bio}
              </p>
            </div>
          ))}
        </div>

        {/* Midnight Sapphire Private Launch CTA */}
        <div className="relative mt-24 overflow-hidden rounded-[2.25rem] bg-[#0E1E38] px-8 py-14 text-center text-[#FDFCFB] shadow-[0_32px_80px_-28px_rgba(14,30,56,0.45)] sm:px-16 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-[#B08A4E]/28 blur-[100px]"
          />
          <span className="relative z-10 font-mono text-[11px] uppercase tracking-[0.2em] text-[#DFBF86]">
            Now Accepting Select Projects
          </span>
          <h2 className="relative z-10 mx-auto mt-4 max-w-2xl font-display text-4xl font-semibold tracking-[-0.035em] sm:text-6xl">
            Ready to launch{" "}
            <span className="font-serif font-normal italic text-[#DFBF86]">
              with poise?
            </span>
          </h2>
          <p className="relative z-10 mx-auto mt-5 max-w-lg text-base text-[#CFD5DF]">
            Share your goals with Heer, Chintan, and Smit—let&apos;s turn your next
            idea into a timeless digital flagship.
          </p>
          <div className="relative z-10 mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#DFBF86] px-8 py-4 text-sm font-medium text-[#0E1E38] transition hover:brightness-105"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-4 text-sm font-medium text-[#FDFCFB] transition hover:border-[#DFBF86]"
            >
              <span>View Concept Work</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
