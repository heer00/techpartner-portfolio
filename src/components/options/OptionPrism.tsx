"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { PROCESS_STEPS, SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { PROJECTS } from "@/data/projects";
import { TEAM_MEMBERS } from "@/data/team";
import { ProjectPreview } from "@/components/visuals/ProjectPreview";
import { ServicePreview } from "@/components/visuals/ServicePreview";
import { useTheme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";

/**
 * OPTION 03 — PRISM
 * Spatial Aurora / Glassmorphic Lab aesthetic:
 * - Midnight indigo-obsidian (#070812) / Frost alabaster (#EEF2FA)
 * - Cyan (#38BDF8) + Violet (#A78BFA) + Mint (#34D399) ambient light fields
 * - Orbital hero ring, interactive service deck, radial process dial, work carousel
 */
export function OptionPrism() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);

  const activeService = SERVICES[activeServiceIdx];
  const activeStep = PROCESS_STEPS[activeStepIdx];

  const bg = isLight ? "bg-[#EEF2FA] text-[#0F172A]" : "bg-[#070812] text-[#F1F5F9]";
  const glass = isLight
    ? "bg-white/75 border-[#CBD5E1]/90 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.16)]"
    : "bg-white/[0.045] border-white/[0.11] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]";
  const muted = isLight ? "text-[#475569]" : "text-[#94A3B8]";

  const nextSlide = () => setSlideIdx((i) => (i + 1) % PROJECTS.length);
  const prevSlide = () => setSlideIdx((i) => (i - 1 + PROJECTS.length) % PROJECTS.length);

  return (
    <div
      data-preserve-dark={!isLight ? "true" : undefined}
      className={cn("relative min-h-screen overflow-hidden pt-24 transition-colors duration-300", bg)}
    >
      {/* Atmospheric Spatial Orbs */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/4 h-[480px] w-[480px] rounded-full bg-[#38BDF8]/18 blur-[130px]" />
        <div className="absolute top-[28%] right-[6%] h-[420px] w-[420px] rounded-full bg-[#A78BFA]/18 blur-[130px]" />
        <div className="absolute bottom-0 left-[12%] h-[360px] w-[360px] rounded-full bg-[#34D399]/14 blur-[120px]" />
      </div>

      {/* Centered Orbital Hero */}
      <section className="relative mx-auto flex min-h-[82vh] max-w-6xl flex-col items-center justify-center px-6 py-16 text-center lg:px-8">
        {/* Revolving Orbital Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            className={cn(
              "h-[340px] w-[340px] rounded-full border sm:h-[520px] sm:w-[520px]",
              isLight ? "border-[#38BDF8]/25" : "border-[#38BDF8]/18"
            )}
          >
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#38BDF8] shadow-[0_0_16px_#38BDF8]" />
          </motion.div>
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
            className={cn(
              "absolute inset-8 rounded-full border border-dashed sm:inset-14",
              isLight ? "border-[#A78BFA]/35" : "border-[#A78BFA]/25"
            )}
          >
            <span className="absolute bottom-1/4 -right-1.5 h-2.5 w-2.5 rounded-full bg-[#A78BFA] shadow-[0_0_14px_#A78BFA]" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, filter: "blur(8px)", y: 12 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.6 }}
          className={cn(
            "relative z-10 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] backdrop-blur-xl",
            glass
          )}
        >
          <Sparkles className="h-3.5 w-3.5 text-[#38BDF8]" />
          <span>Option 03 · Prism Spatial Studio</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mt-8 max-w-4xl font-display text-[clamp(2.8rem,6.4vw,5.6rem)] font-semibold leading-[1.01] tracking-[-0.04em]"
        >
          Good ideas deserve{" "}
          <span className="bg-gradient-to-r from-[#38BDF8] via-[#A78BFA] to-[#34D399] bg-clip-text text-transparent">
            extraordinary
          </span>{" "}
          digital experiences.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25 }}
          className={cn("relative z-10 mt-6 max-w-xl text-base leading-relaxed sm:text-lg", muted)}
        >
          {SITE_CONFIG.positioning}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.35 }}
          className="relative z-10 mt-10 flex flex-wrap items-center justify-center gap-3.5"
        >
          <Link
            href="/work"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#818CF8] px-7 py-3.5 text-sm font-medium text-white shadow-[0_12px_36px_-10px_rgba(56,189,248,0.6)] transition hover:opacity-95"
          >
            <span>Explore Our Work</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-7 py-3.5 text-sm font-medium backdrop-blur-xl transition hover:border-[#38BDF8]/60",
              glass
            )}
          >
            <span>Start a Project</span>
          </Link>
        </motion.div>

        {/* Floating Team Pills */}
        <div className="relative z-10 mt-14 flex flex-wrap items-center justify-center gap-2.5">
          {TEAM_MEMBERS.map((m, i) => (
            <motion.span
              key={m.id}
              animate={{ y: [0, i % 2 === 0 ? -5 : 5, 0] }}
              transition={{ duration: 4.5 + i, repeat: Infinity, ease: "easeInOut" }}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs backdrop-blur-xl",
                glass
              )}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor:
                    i === 0 ? "#38BDF8" : i === 1 ? "#A78BFA" : "#34D399",
                }}
              />
              <span className="font-medium">{m.name}</span>
              <span className={cn("font-mono text-[10px]", muted)}>{m.nodeLabel}</span>
            </motion.span>
          ))}
        </div>
      </section>

      {/* Interactive Morphed Services Deck */}
      <section className="relative mx-auto max-w-6xl px-6 py-24 lg:px-8">
        <div className="text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#38BDF8]">
            Capabilities Deck
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Seven services in one fluid interface.
          </h2>
        </div>

        {/* Morphing Tab Strip */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {SERVICES.map((svc, idx) => {
            const active = idx === activeServiceIdx;
            return (
              <button
                key={svc.id}
                type="button"
                onClick={() => setActiveServiceIdx(idx)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-xs font-medium transition cursor-pointer",
                  active ? "text-white" : cn(muted, "hover:text-[#38BDF8]")
                )}
              >
                {active && (
                  <motion.span
                    layoutId="prism-service-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#818CF8] shadow-[0_0_24px_-4px_rgba(56,189,248,0.6)]"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{svc.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Active Frosted Service Stage */}
        <div className={cn("mt-8 overflow-hidden rounded-3xl border p-6 backdrop-blur-2xl sm:p-10", glass)}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, filter: "blur(6px)", y: 12 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              exit={{ opacity: 0, filter: "blur(6px)", y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid items-center gap-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-6">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#A78BFA]">
                  Service {activeService.number} / 07
                </span>
                <h3 className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em]">
                  {activeService.title}
                </h3>
                <p className={cn("mt-4 text-sm leading-relaxed sm:text-base", muted)}>
                  {activeService.description}
                </p>
                <ul className="mt-5 space-y-2">
                  {activeService.outcomes.map((out) => (
                    <li key={out} className="flex items-center gap-2.5 text-sm">
                      <Check className="h-4 w-4 text-[#34D399]" />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {activeService.stack.map((tech) => (
                    <span
                      key={tech}
                      className={cn(
                        "rounded-full border px-3 py-1 font-mono text-[10px]",
                        isLight ? "border-[#CBD5E1] bg-white/70" : "border-white/12 bg-white/5"
                      )}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-6">
                <ServicePreview type={activeService.previewKey} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Work Showcase Carousel */}
      <section className="relative mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A78BFA]">
              Concept Showcase · Demo Builds
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Slide through our concepts.
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous concept"
              className={cn("flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-xl transition hover:border-[#38BDF8] cursor-pointer", glass)}
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next concept"
              className={cn("flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-xl transition hover:border-[#38BDF8] cursor-pointer", glass)}
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className={cn("mt-8 overflow-hidden rounded-3xl border p-4 backdrop-blur-2xl sm:p-6", glass)}>
          <AnimatePresence mode="wait">
            <motion.div
              key={PROJECTS[slideIdx].slug}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="grid items-center gap-8 lg:grid-cols-12"
            >
              <div className="overflow-hidden rounded-2xl lg:col-span-7">
                <ProjectPreview slug={PROJECTS[slideIdx].slug} />
              </div>
              <div className="lg:col-span-5">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
                  {PROJECTS[slideIdx].index} / 0{PROJECTS.length} ·{" "}
                  {PROJECTS[slideIdx].category}
                </div>
                <h3 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
                  {PROJECTS[slideIdx].name}
                </h3>
                <p className={cn("mt-3 text-sm leading-relaxed", muted)}>
                  {PROJECTS[slideIdx].fullDescription}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {PROJECTS[slideIdx].stack.map((t) => (
                    <span
                      key={t}
                      className={cn(
                        "rounded-full border px-2.5 py-1 font-mono text-[10px]",
                        isLight ? "border-[#CBD5E1] bg-white/80" : "border-white/12 bg-white/5"
                      )}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/work/${PROJECTS[slideIdx].slug}`}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#A78BFA] px-5 py-2.5 text-sm font-medium text-white"
                >
                  <span>View Concept Details</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dot progress */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {PROJECTS.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => setSlideIdx(i)}
                aria-label={`View ${p.name}`}
                className={cn(
                  "h-1.5 rounded-full transition-all cursor-pointer",
                  i === slideIdx
                    ? "w-8 bg-gradient-to-r from-[#38BDF8] to-[#A78BFA]"
                    : "w-2 bg-current opacity-25"
                )}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Radial Process Dial */}
      <section className="relative mx-auto max-w-6xl px-6 py-24 lg:px-8">
        <div className={cn("grid items-center gap-12 rounded-3xl border p-8 backdrop-blur-2xl sm:p-12 lg:grid-cols-12", glass)}>
          <div className="flex flex-col items-center lg:col-span-5">
            <div className="relative flex h-64 w-64 items-center justify-center">
              <svg viewBox="0 0 220 220" className="absolute inset-0 h-full w-full -rotate-90">
                <circle
                  cx="110"
                  cy="110"
                  r="94"
                  fill="none"
                  stroke={isLight ? "rgba(15,23,42,0.1)" : "rgba(255,255,255,0.1)"}
                  strokeWidth="4"
                />
                <motion.circle
                  cx="110"
                  cy="110"
                  r="94"
                  fill="none"
                  stroke="url(#prismGrad)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray={590}
                  animate={{ strokeDashoffset: 590 - ((activeStepIdx + 1) / 4) * 590 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
                <defs>
                  <linearGradient id="prismGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="50%" stopColor="#A78BFA" />
                    <stop offset="100%" stopColor="#34D399" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="text-center">
                <div className="font-mono text-xs text-[#38BDF8]">
                  STEP {activeStep.number} / 04
                </div>
                <div className="mt-1 font-display text-3xl font-semibold">
                  {activeStep.title}
                </div>
                <div className={cn("mt-1 font-mono text-[10px]", muted)}>
                  {activeStep.duration}
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-2">
              {PROCESS_STEPS.map((step, i) => (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStepIdx(i)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition cursor-pointer",
                    i === activeStepIdx
                      ? "border-[#38BDF8] bg-[#38BDF8]/20 text-[#38BDF8]"
                      : cn(glass, muted)
                  )}
                >
                  {step.number}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#34D399]">
              Our Approach
            </span>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.number}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
                  {activeStep.number}. {activeStep.title}
                </h2>
                <p className={cn("mt-4 text-base leading-relaxed", muted)}>
                  {activeStep.summary}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {activeStep.deliverables.map((d) => (
                    <span
                      key={d}
                      className={cn(
                        "rounded-full border px-3.5 py-1.5 font-mono text-[11px]",
                        isLight ? "border-[#CBD5E1] bg-white/80" : "border-white/12 bg-white/5"
                      )}
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Triad Nexus Team Section */}
      <section className="relative mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <div className="text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A78BFA]">
            The Studio Triad
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Three minds, connected in real time.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TEAM_MEMBERS.map((member, i) => {
            const colors = ["#38BDF8", "#A78BFA", "#34D399"];
            const color = colors[i];
            return (
              <motion.div
                key={member.id}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className={cn("rounded-3xl border p-7 backdrop-blur-2xl", glass)}
              >
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl font-display text-lg font-semibold text-white shadow-lg"
                  style={{
                    background: `linear-gradient(135deg, ${color}, rgba(99,102,241,0.85))`,
                  }}
                >
                  {member.monogram}
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold">
                  {member.name}
                </h3>
                <p className="mt-1 font-mono text-[11px]" style={{ color }}>
                  {member.role.replace(" [Editable]", "")}
                </p>
                <p className={cn("mt-3 text-sm leading-relaxed", muted)}>
                  {member.bio}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Luminous Closing CTA */}
      <section className="relative mx-auto max-w-5xl px-6 py-24 text-center lg:px-8">
        <div className={cn("rounded-[2rem] border p-10 backdrop-blur-2xl sm:p-16", glass)}>
          <h2 className="font-display text-4xl font-semibold tracking-[-0.035em] sm:text-6xl">
            Have something{" "}
            <span className="bg-gradient-to-r from-[#38BDF8] via-[#A78BFA] to-[#34D399] bg-clip-text text-transparent">
              exciting
            </span>{" "}
            in mind?
          </h2>
          <p className={cn("mx-auto mt-5 max-w-xl text-base", muted)}>
            Let&apos;s turn your next big idea into something real.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#38BDF8] via-[#818CF8] to-[#A78BFA] px-8 py-4 text-sm font-medium text-white shadow-[0_14px_40px_-10px_rgba(129,140,248,0.65)] transition hover:opacity-95"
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
