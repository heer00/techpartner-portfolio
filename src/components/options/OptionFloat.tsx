"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Code2,
  Compass,
  Layers,
  Palette,
  Sparkles,
} from "lucide-react";
import { PROCESS_STEPS, SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { PROJECTS } from "@/data/projects";
import { TEAM_MEMBERS } from "@/data/team";
import { ProjectPreview } from "@/components/visuals/ProjectPreview";
import { ServicePreview } from "@/components/visuals/ServicePreview";
import { useTheme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";

/**
 * OPTION 05 — FLOAT
 * Kinetic Scrolling & Floating Parallax Studio:
 * - Multi-depth useScroll + useTransform layers drifting at distinct speeds
 * - Scroll-linked top progress rail & sticky services narrative
 * - Opposite-direction horizontal parallax project ribbons
 * - Vertical scroll-linked spine connecting floating process steps
 */
export function OptionFloat() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const ribbonRef = useRef<HTMLElement>(null);
  const spineRef = useRef<HTMLElement>(null);

  const { scrollYProgress: pageProgress } = useScroll();
  const railScale = useSpring(pageProgress, { stiffness: 180, damping: 28 });

  // Hero multi-depth parallax
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const titleLeftX = useTransform(heroScroll, [0, 1], [0, -70]);
  const titleRightX = useTransform(heroScroll, [0, 1], [0, 70]);
  const floatCardA = useTransform(heroScroll, [0, 1], [0, -110]);
  const floatCardB = useTransform(heroScroll, [0, 1], [0, -55]);
  const floatCardC = useTransform(heroScroll, [0, 1], [0, -140]);
  const floatCardD = useTransform(heroScroll, [0, 1], [0, 50]);
  const heroTiltA = useTransform(heroScroll, [0, 1], [-4, 6]);
  const heroTiltB = useTransform(heroScroll, [0, 1], [4, -7]);

  // Opposite-direction horizontal parallax work ribbons
  const { scrollYProgress: ribbonScroll } = useScroll({
    target: ribbonRef,
    offset: ["start end", "end start"],
  });
  const rowOneX = useTransform(ribbonScroll, [0, 1], [-40, -180]);
  const rowTwoX = useTransform(ribbonScroll, [0, 1], [-160, -20]);

  // Vertical timeline spine growth
  const { scrollYProgress: spineScroll } = useScroll({
    target: spineRef,
    offset: ["start 75%", "end 65%"],
  });
  const spineScaleY = useSpring(spineScroll, { stiffness: 160, damping: 26 });

  const bg = isLight ? "bg-[#F7F6F1] text-[#121417]" : "bg-[#0D0D11] text-[#F4F3EE]";
  const card = isLight
    ? "bg-white/90 border-[#D9D8D0] shadow-[0_24px_60px_-28px_rgba(18,20,23,0.18)]"
    : "bg-[#15151B]/90 border-white/[0.1] shadow-[0_28px_70px_-30px_rgba(0,0,0,0.85)]";
  const muted = isLight ? "text-[#51565E]" : "text-[#9CA3AF]";
  const teal = isLight ? "#0F766E" : "#5EEAD4";
  const coral = isLight ? "#E11D48" : "#FB7185";

  return (
    <div
      ref={rootRef}
      data-preserve-dark={!isLight ? "true" : undefined}
      className={cn("relative min-h-screen overflow-x-clip transition-colors duration-300", bg)}
    >
      {/* Live Scroll Progress Rail */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: railScale }}
        className="fixed inset-x-0 top-0 z-[110] h-[3px] origin-left bg-gradient-to-r from-[#5EEAD4] via-[#A5F36B] to-[#FB7185]"
      />

      {/* Ambient Floating Gradient Blobs (subtle, slow drift) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 35, 0], y: [0, -28, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[12%] -left-24 h-[380px] w-[380px] rounded-full bg-[#5EEAD4]/14 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -40, 0], y: [0, 32, 0] }}
          transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[45%] -right-24 h-[420px] w-[420px] rounded-full bg-[#FB7185]/12 blur-[130px]"
        />
      </div>

      {/* Multi-Depth Floating Parallax Hero */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pt-28 pb-20 lg:px-8"
      >
        {/* Floating Artifact Card A (Top Left) */}
        <motion.div
          style={{ y: floatCardA, rotate: heroTiltA }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className={cn(
            "absolute top-[20%] left-[4%] z-10 hidden items-center gap-2.5 rounded-2xl border px-4 py-3 backdrop-blur-xl lg:flex",
            card
          )}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#5EEAD4]/15 text-[#5EEAD4]">
            <Palette className="h-4 w-4" />
          </span>
          <div>
            <div className={cn("font-mono text-[9px] uppercase tracking-wider", muted)}>
              Design
            </div>
            <div className="text-xs font-medium">Heer Mehta</div>
          </div>
        </motion.div>

        {/* Floating Artifact Card B (Top Right) */}
        <motion.div
          style={{ y: floatCardB, rotate: heroTiltB }}
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut" }}
          className={cn(
            "absolute top-[24%] right-[5%] z-10 hidden items-center gap-2.5 rounded-2xl border px-4 py-3 backdrop-blur-xl lg:flex",
            card
          )}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FB7185]/15 text-[#FB7185]">
            <Code2 className="h-4 w-4" />
          </span>
          <div>
            <div className={cn("font-mono text-[9px] uppercase tracking-wider", muted)}>
              Frontend
            </div>
            <div className="text-xs font-medium">Chintan Mankodia</div>
          </div>
        </motion.div>

        {/* Floating Artifact Card C (Bottom Left) */}
        <motion.div
          style={{ y: floatCardC }}
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
          className={cn(
            "absolute bottom-[16%] left-[8%] z-10 hidden items-center gap-2.5 rounded-2xl border px-4 py-3 backdrop-blur-xl lg:flex",
            card
          )}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#A5F36B]/15 text-[#A5F36B]">
            <Bot className="h-4 w-4" />
          </span>
          <div>
            <div className={cn("font-mono text-[9px] uppercase tracking-wider", muted)}>
              Systems &amp; AI
            </div>
            <div className="text-xs font-medium">Smit Parikh</div>
          </div>
        </motion.div>

        {/* Floating Artifact Card D (Bottom Right) */}
        <motion.div
          style={{ y: floatCardD }}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          className={cn(
            "absolute right-[8%] bottom-[18%] z-10 hidden items-center gap-2 rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] backdrop-blur-xl lg:flex",
            card
          )}
        >
          <Sparkles className="h-3.5 w-3.5" style={{ color: teal }} />
          <span>Scroll · Drift · Discover</span>
        </motion.div>

        {/* Center Parallax Split Headline */}
        <div className="relative z-20 mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] backdrop-blur-xl",
              card
            )}
          >
            <span className="h-2 w-2 rounded-full bg-[#5EEAD4]" />
            <span>Option 05 · Float Kinetic Scroll</span>
          </motion.div>

          <h1 className="mt-8 font-display text-[clamp(2.9rem,7.2vw,6.2rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
            <motion.span style={{ x: titleLeftX }} className="block">
              Good ideas deserve
            </motion.span>
            <motion.span
              style={{ x: titleRightX }}
              className="block font-serif font-normal italic"
            >
              <span style={{ color: teal }}>extraordinary</span>{" "}
              <span style={{ color: coral }}>motion.</span>
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className={cn("mx-auto mt-7 max-w-xl text-base leading-relaxed sm:text-lg", muted)}
          >
            {SITE_CONFIG.positioning}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
          >
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full bg-[#5EEAD4] px-7 py-3.5 text-sm font-medium text-[#0B0B0E] transition hover:brightness-105"
            >
              <span>Explore Our Work</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-7 py-3.5 text-sm font-medium backdrop-blur-xl transition hover:border-[#FB7185]",
                card
              )}
            >
              <span>Start a Project</span>
            </Link>
          </motion.div>

          <div className={cn("mt-14 font-mono text-[10px] uppercase tracking-[0.2em]", muted)}>
            ↓ Scroll to watch layers separate
          </div>
        </div>
      </section>

      {/* Sticky Split Services Scroll */}
      <section className="relative mx-auto max-w-6xl px-6 py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: teal }}>
              01 / Sticky Scroll Narrative
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.04] tracking-[-0.035em] sm:text-5xl">
              Seven capabilities drifting into focus.
            </h2>
            <p className={cn("mt-5 text-sm leading-relaxed sm:text-base", muted)}>
              As you scroll, every discipline steps forward—from brand-defining websites
              and custom CRMs to interactive experiences and practical AI automation.
            </p>
            <div className={cn("mt-8 inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px]", card)}>
              <Compass className="h-3.5 w-3.5" style={{ color: coral }} />
              <span>{SITE_CONFIG.tagline}</span>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            {SERVICES.map((svc, idx) => (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className={cn("rounded-3xl border p-6 backdrop-blur-xl sm:p-7", card)}
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
                  <span style={{ color: idx % 2 === 0 ? teal : coral }}>
                    Service {svc.number}
                  </span>
                  <span className={muted}>{svc.shortTitle}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em]">
                  {svc.title}
                </h3>
                <p className={cn("mt-2 text-sm leading-relaxed", muted)}>
                  {svc.description}
                </p>
                <div className="mt-5">
                  <ServicePreview type={svc.previewKey} compact />
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {svc.stack.map((tech) => (
                    <span
                      key={tech}
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 font-mono text-[10px]",
                        isLight ? "border-[#D9D8D0] bg-[#F7F6F1]" : "border-white/10 bg-white/[0.04]"
                      )}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Opposite-Direction Horizontal Parallax Project Ribbons */}
      <section ref={ribbonRef} className="relative overflow-hidden py-24">
        <div className="mx-auto mb-12 max-w-6xl px-6 text-center lg:px-8">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: coral }}>
            02 / Parallax Concept Ribbons (Demo Builds)
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
            Projects gliding on opposite tracks.
          </h2>
        </div>

        {/* Track 1: drifts left */}
        <motion.div
          style={{ x: rowOneX }}
          className="flex w-max gap-6 px-6"
        >
          {[...PROJECTS.slice(0, 3), ...PROJECTS.slice(0, 3)].map((proj, i) => (
            <Link
              key={`r1-${proj.slug}-${i}`}
              href={`/work/${proj.slug}`}
              className={cn(
                "group w-[320px] shrink-0 overflow-hidden rounded-3xl border p-4 backdrop-blur-xl transition hover:-translate-y-1 sm:w-[400px]",
                card
              )}
            >
              <div className="overflow-hidden rounded-2xl">
                <ProjectPreview slug={proj.slug} compact />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <div className="font-display text-xl font-semibold">{proj.name}</div>
                  <div className={cn("font-mono text-[10px]", muted)}>{proj.category}</div>
                </div>
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: teal }} />
              </div>
            </Link>
          ))}
        </motion.div>

        {/* Track 2: drifts right */}
        <motion.div
          style={{ x: rowTwoX }}
          className="mt-6 flex w-max gap-6 px-6"
        >
          {[...PROJECTS.slice(2), ...PROJECTS.slice(0, 2), ...PROJECTS.slice(2)].map((proj, i) => (
            <Link
              key={`r2-${proj.slug}-${i}`}
              href={`/work/${proj.slug}`}
              className={cn(
                "group w-[320px] shrink-0 overflow-hidden rounded-3xl border p-4 backdrop-blur-xl transition hover:-translate-y-1 sm:w-[400px]",
                card
              )}
            >
              <div className="overflow-hidden rounded-2xl">
                <ProjectPreview slug={proj.slug} compact />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <div className="font-display text-xl font-semibold">{proj.name}</div>
                  <div className={cn("font-mono text-[10px]", muted)}>{proj.category}</div>
                </div>
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: coral }} />
              </div>
            </Link>
          ))}
        </motion.div>
      </section>

      {/* Scroll-Linked Vertical Spine Process */}
      <section ref={spineRef} className="relative mx-auto max-w-5xl px-6 py-24 lg:px-8">
        <div className="text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: teal }}>
            03 / Floating Sequence
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
            How we float ideas into launch.
          </h2>
        </div>

        <div className="relative mt-16">
          {/* Center vertical scroll spine */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-5 w-px bg-current/15 md:left-1/2 md:-translate-x-1/2"
          >
            <motion.div
              style={{ scaleY: spineScaleY }}
              className="h-full w-full origin-top bg-gradient-to-b from-[#5EEAD4] via-[#A5F36B] to-[#FB7185]"
            />
          </div>

          <div className="space-y-10">
            {PROCESS_STEPS.map((step, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    "relative pl-14 md:w-1/2 md:pl-0",
                    isLeft ? "md:pr-12" : "md:ml-auto md:pl-12"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-6 left-[14px] h-3.5 w-3.5 rounded-full border-2 border-[#5EEAD4] bg-[#0D0D11]",
                      isLeft ? "md:left-auto md:-right-[7px]" : "md:-left-[7px]"
                    )}
                  />
                  <div className={cn("rounded-3xl border p-6 backdrop-blur-xl", card)}>
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span style={{ color: i % 2 === 0 ? teal : coral }}>
                        STEP {step.number}
                      </span>
                      <span className={muted}>{step.duration}</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-semibold">
                      {step.title}
                    </h3>
                    <p className={cn("mt-2 text-sm leading-relaxed", muted)}>
                      {step.summary}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Levitating Team Trio */}
      <section className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
        <div className="text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: coral }}>
            04 / The Trio
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
            Three minds in sync.
          </h2>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {TEAM_MEMBERS.map((member, i) => (
            <motion.div
              key={member.id}
              animate={{ y: [0, i === 1 ? -12 : 10, 0] }}
              transition={{ duration: 6 + i * 0.8, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ rotate: i === 1 ? 0 : i === 0 ? -1.5 : 1.5, scale: 1.02 }}
              className={cn(
                "rounded-3xl border p-7 backdrop-blur-xl",
                card,
                i === 1 && "md:-mt-6"
              )}
            >
              <div className="flex items-center justify-between">
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl font-display text-lg font-semibold text-[#0B0B0E]"
                  style={{
                    backgroundColor:
                      i === 0 ? "#5EEAD4" : i === 1 ? "#A5F36B" : "#FB7185",
                  }}
                >
                  {member.monogram}
                </div>
                <Layers className={cn("h-4 w-4", muted)} />
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold">
                {member.name}
              </h3>
              <p className="mt-1 font-mono text-[11px]" style={{ color: i === 2 ? coral : teal }}>
                {member.role.replace(" [Editable]", "")}
              </p>
              <p className={cn("mt-3 text-sm leading-relaxed", muted)}>
                {member.bio}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Floating Closing CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          className={cn("mt-24 rounded-[2rem] border p-10 text-center backdrop-blur-xl sm:p-16", card)}
        >
          <h2 className="font-display text-4xl font-semibold tracking-[-0.035em] sm:text-6xl">
            Ready to set your idea{" "}
            <span className="font-serif font-normal italic" style={{ color: teal }}>
              in motion?
            </span>
          </h2>
          <p className={cn("mx-auto mt-4 max-w-lg text-base", muted)}>
            Let&apos;s turn your next big idea into something real.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#5EEAD4] px-8 py-4 text-sm font-medium text-[#0B0B0E] transition hover:brightness-105"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
