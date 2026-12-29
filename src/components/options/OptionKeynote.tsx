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
import { useTheme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";

/**
 * OPTION 06 — KEYNOTE
 * Cinematic Product Launch Page aesthetic:
 * - Pure carbon spotlight stage (#050507) / gallery white (#FFFFFF)
 * - Overhead radial keynote spotlight beam
 * - Expanding viewport reveal frame driven by scroll
 * - Build-Track segmented selector & founder launch debut
 */
export function OptionKeynote() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: stageScroll } = useScroll({
    target: stageRef,
    offset: ["start end", "center center"],
  });
  const stageScale = useTransform(stageScroll, [0, 1], [0.88, 1]);
  const stageOpacity = useTransform(stageScroll, [0, 0.7], [0.55, 1]);

  const [trackIdx, setTrackIdx] = useState(0);
  const [showcaseSlug, setShowcaseSlug] = useState(PROJECTS[0].slug);

  const selectedTrack = SERVICES[trackIdx];
  const showcaseProject = PROJECTS.find((p) => p.slug === showcaseSlug) || PROJECTS[0];

  const bg = isLight ? "bg-[#FFFFFF] text-[#090A0C]" : "bg-[#050507] text-[#F5F7FA]";
  const surface = isLight
    ? "bg-[#F5F6F8] border-[#E2E5EB]"
    : "bg-[#0E1015] border-white/[0.09]";
  const muted = isLight ? "text-[#525866]" : "text-[#949BAA]";
  const accentBtn = isLight
    ? "bg-[#090A0C] text-white hover:bg-[#1E222A]"
    : "bg-[#D4FF4D] text-[#050507] hover:brightness-105";
  const accentText = isLight ? "text-[#2563EB]" : "text-[#D4FF4D]";

  const featureChapters = [
    {
      kicker: "Chapter 01 · Presence",
      title: "Websites that command attention from pixel one.",
      body: "High-contrast typography, responsive grids, SEO-ready architecture, and smooth motion tuned to convert ambitious visitors into conversations.",
      preview: "websites" as const,
    },
    {
      kicker: "Chapter 02 · Operations",
      title: "Custom CRMs & web apps built around your team.",
      body: "Replace messy spreadsheets with focused internal tools, clean client portals, FastAPI backends, and PostgreSQL data models tailored to your flow.",
      preview: "crm" as const,
    },
    {
      kicker: "Chapter 03 · Leverage",
      title: "Motion & AI automation wired directly into growth.",
      body: "From 60fps interactive storytelling to human-in-the-loop LLM automations, we ship practical craft that saves hours every week.",
      preview: "ai" as const,
    },
  ];

  return (
    <div
      data-preserve-dark={!isLight ? "true" : undefined}
      className={cn("relative min-h-screen overflow-x-clip pt-24 transition-colors duration-300", bg)}
    >
      {/* Overhead Keynote Stage Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px]"
        style={{
          background: isLight
            ? "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(37,99,235,0.09), transparent 72%)"
            : "radial-gradient(ellipse 62% 55% at 50% 0%, rgba(212,255,77,0.12), transparent 70%)",
        }}
      />

      {/* Cinematic Opening Hero */}
      <section className="relative mx-auto max-w-5xl px-6 pt-16 pb-16 text-center sm:pt-24 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em]",
            surface
          )}
        >
          <span className={cn("h-1.5 w-1.5 rounded-full", isLight ? "bg-[#2563EB]" : "bg-[#D4FF4D]")} />
          <span>Option 06 · Keynote Launch · Studio 01</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 font-display text-[clamp(3rem,8vw,6.8rem)] font-semibold leading-[0.96] tracking-[-0.045em]"
        >
          Introducing{" "}
          <span className="font-serif font-normal italic">TechPartner.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className={cn("mx-auto mt-6 max-w-xl text-lg leading-relaxed sm:text-xl", muted)}
        >
          {SITE_CONFIG.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className={cn("mx-auto mt-4 max-w-2xl text-sm leading-relaxed", muted)}
        >
          {SITE_CONFIG.positioning}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3.5"
        >
          <Link
            href="/contact"
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition",
              accentBtn
            )}
          >
            <span>Reserve a Project Slot</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <a
            href="#launch-stage"
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-7 py-3.5 text-sm font-medium transition",
              surface
            )}
          >
            <Play className="h-3.5 w-3.5" />
            <span>Scroll the Reveal</span>
          </a>
        </motion.div>
      </section>

      {/* Expanding Scroll-Reveal Stage Viewport */}
      <section
        id="launch-stage"
        ref={stageRef}
        className="mx-auto max-w-6xl scroll-mt-24 px-6 py-10 lg:px-8"
      >
        <motion.div
          style={{ scale: stageScale, opacity: stageOpacity }}
          className={cn("overflow-hidden rounded-[2rem] border p-3 shadow-2xl sm:p-5", surface)}
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-2">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
              <Sparkles className={cn("h-3.5 w-3.5", accentText)} />
              <span>Concept Spotlight · {showcaseProject.name}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PROJECTS.map((p) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => setShowcaseSlug(p.slug)}
                  className={cn(
                    "rounded-full px-3 py-1 font-mono text-[10px] transition cursor-pointer",
                    showcaseSlug === p.slug
                      ? isLight
                        ? "bg-[#090A0C] text-white"
                        : "bg-[#D4FF4D] text-[#050507] font-medium"
                      : cn(muted, "hover:opacity-100 opacity-70")
                  )}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={showcaseProject.slug}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.28 }}
              className="overflow-hidden rounded-2xl"
            >
              <ProjectPreview slug={showcaseProject.slug} />
            </motion.div>
          </AnimatePresence>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 px-2 pb-1">
            <p className={cn("text-sm", muted)}>{showcaseProject.shortDescription}</p>
            <Link
              href={`/work/${showcaseProject.slug}`}
              className={cn("inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.12em]", accentText)}
            >
              <span>Read Case Concept</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Big Statement Manifesto */}
      <section className="mx-auto max-w-5xl px-6 py-28 text-center lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7 }}
          className="font-display text-[clamp(2rem,4.6vw,3.9rem)] font-medium leading-[1.12] tracking-[-0.035em]"
        >
          Three builders. Zero layers.{" "}
          <span className={cn("font-serif font-normal italic", accentText)}>
            One uncompromising standard
          </span>{" "}
          from first sketch to live launch.
        </motion.p>
      </section>

      {/* Keynote Feature Chapters */}
      <section className="mx-auto max-w-6xl space-y-24 px-6 py-10 lg:px-8">
        {featureChapters.map((chap, idx) => (
          <motion.div
            key={chap.kicker}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
          >
            <div className={cn("lg:col-span-6", idx % 2 === 1 && "lg:order-2")}>
              <span className={cn("font-mono text-[11px] uppercase tracking-[0.16em]", accentText)}>
                {chap.kicker}
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.06] tracking-[-0.035em] sm:text-5xl">
                {chap.title}
              </h2>
              <p className={cn("mt-5 text-base leading-relaxed", muted)}>
                {chap.body}
              </p>
            </div>
            <div className={cn("lg:col-span-6", idx % 2 === 1 && "lg:order-1")}>
              <div className={cn("rounded-3xl border p-4", surface)}>
                <ServicePreview type={chap.preview} />
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Interactive Build-Track Selector */}
      <section className="mx-auto max-w-6xl px-6 py-28 lg:px-8">
        <div className="text-center">
          <span className={cn("font-mono text-[11px] uppercase tracking-[0.16em]", accentText)}>
            Choose Your Build Track
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">
            Configure what we launch together.
          </h2>
        </div>

        <div className={cn("mt-10 flex flex-wrap justify-center gap-1.5 rounded-full border p-1.5", surface)}>
          {SERVICES.map((svc, idx) => (
            <button
              key={svc.id}
              type="button"
              onClick={() => setTrackIdx(idx)}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-medium transition cursor-pointer",
                idx === trackIdx
                  ? isLight
                    ? "bg-[#090A0C] text-white"
                    : "bg-[#D4FF4D] text-[#050507]"
                  : muted
              )}
            >
              {svc.shortTitle}
            </button>
          ))}
        </div>

        <div className={cn("mt-6 rounded-3xl border p-7 sm:p-10", surface)}>
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedTrack.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="grid gap-8 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-7">
                <div className={cn("font-mono text-[11px] uppercase tracking-[0.14em]", accentText)}>
                  Track {selectedTrack.number} · {selectedTrack.shortTitle}
                </div>
                <h3 className="mt-2 font-display text-3xl font-semibold">
                  {selectedTrack.title}
                </h3>
                <p className={cn("mt-3 text-sm leading-relaxed sm:text-base", muted)}>
                  {selectedTrack.description}
                </p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {selectedTrack.outcomes.map((o) => (
                    <li key={o} className="flex items-center gap-2 text-sm">
                      <Check className={cn("h-4 w-4 shrink-0", accentText)} />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col justify-between gap-5 md:col-span-5 md:border-l md:border-current/10 md:pl-8">
                <div>
                  <div className={cn("font-mono text-[10px] uppercase tracking-[0.14em]", muted)}>
                    Core Stack
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selectedTrack.stack.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-current/15 px-3 py-1 font-mono text-[11px]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  href="/contact"
                  className={cn("inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-medium", accentBtn)}
                >
                  <span>Start This Track</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Minimalist Timeline Strip */}
      <section className={cn("border-y py-20", isLight ? "border-[#E2E5EB] bg-[#F5F6F8]" : "border-white/[0.08] bg-[#0B0C10]")}>
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number}>
                <div className={cn("font-mono text-xs", accentText)}>
                  {step.number} · {step.duration}
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold">
                  {step.title}
                </h3>
                <p className={cn("mt-2 text-sm leading-relaxed", muted)}>
                  {step.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Launch Debut */}
      <section className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
        <div className="text-center">
          <span className={cn("font-mono text-[11px] uppercase tracking-[0.16em]", accentText)}>
            The Founding Team
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">
            Built by three dedicated partners.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TEAM_MEMBERS.map((member) => (
            <div key={member.id} className={cn("rounded-3xl border p-7 text-center", surface)}>
              <div
                className={cn(
                  "mx-auto flex h-16 w-16 items-center justify-center rounded-full font-display text-lg font-semibold",
                  isLight ? "bg-[#090A0C] text-white" : "bg-[#D4FF4D] text-[#050507]"
                )}
              >
                {member.monogram}
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold">
                {member.name}
              </h3>
              <p className={cn("mt-1 font-mono text-[11px]", accentText)}>
                {member.role.replace(" [Editable]", "")}
              </p>
              <p className={cn("mt-3 text-sm leading-relaxed", muted)}>
                {member.bio}
              </p>
            </div>
          ))}
        </div>

        {/* Final Launch Invite Card */}
        <div className={cn("mt-24 rounded-[2.25rem] border p-12 text-center sm:p-16", surface)}>
          <span className={cn("font-mono text-[11px] uppercase tracking-[0.18em]", accentText)}>
            Now Booking · New Projects
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
            Launch your next chapter.
          </h2>
          <p className={cn("mx-auto mt-4 max-w-lg text-base", muted)}>
            Have something exciting in mind? Let&apos;s turn your next big idea into
            something real.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/contact"
              className={cn("inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-medium transition", accentBtn)}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full border border-current/20 px-8 py-4 text-sm font-medium transition hover:border-current/40"
            >
              <span>View All Demo Work</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
