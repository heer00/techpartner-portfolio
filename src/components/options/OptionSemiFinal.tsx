"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Compass,
  Feather,
  Layers,
  Moon,
  Sparkles,
  Sun,
} from "lucide-react";
import { PROCESS_STEPS, SITE_CONFIG, STUDIO_PRINCIPLES } from "@/data/site";
import { SERVICES } from "@/data/services";
import { PROJECTS } from "@/data/projects";
import { TEAM_MEMBERS } from "@/data/team";
import { ProjectPreview } from "@/components/visuals/ProjectPreview";
import { ServicePreview } from "@/components/visuals/ServicePreview";
import { useTheme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];

const CHAPTERS = [
  { id: "sf-prologue", label: "Prologue" },
  { id: "sf-premise", label: "Ch. I" },
  { id: "sf-craft", label: "Ch. II" },
  { id: "sf-exhibition", label: "Ch. III" },
  { id: "sf-acts", label: "Ch. IV" },
  { id: "sf-voices", label: "Ch. V" },
] as const;

/**
 * SEMI-FINAL — ATELIER × PRISM
 * Preserves the exact storyline monograph layout, chapter tracker, parallax
 * plates, sticky folios, and scroll-drawn narrative thread of Option 09 (Atelier),
 * dressed in the Dark & Light color options of Option 03 (Prism):
 * - Dark: #070812 / #F1F5F9 / Cyan #38BDF8 / Violet #A78BFA / Mint #34D399
 * - Light: #EEF2FA / #0F172A / Cyan #38BDF8 / Indigo #818CF8 / Mint #34D399
 */
export function OptionSemiFinal() {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  const heroRef = useRef<HTMLElement>(null);
  const exhibitionRef = useRef<HTMLElement>(null);
  const threadRef = useRef<HTMLElement>(null);
  const [activeChapter, setActiveChapter] = useState<string>("sf-prologue");

  // Overall reading progress ribbon
  const { scrollYProgress: pageScroll } = useScroll();
  const ribbonScale = useSpring(pageScroll, { stiffness: 140, damping: 28 });

  // Hero floating monograph plates parallax
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const plateLeftY = useTransform(heroScroll, [0, 1], [0, -90]);
  const plateRightY = useTransform(heroScroll, [0, 1], [0, -140]);
  const plateBottomY = useTransform(heroScroll, [0, 1], [0, 60]);
  const heroTitleY = useTransform(heroScroll, [0, 1], [0, 44]);

  // Exhibition alternating column lift
  const { scrollYProgress: exhScroll } = useScroll({
    target: exhibitionRef,
    offset: ["start end", "end start"],
  });
  const exhEvenY = useTransform(exhScroll, [0, 1], [40, -50]);
  const exhOddY = useTransform(exhScroll, [0, 1], [-20, 55]);

  // Scroll-drawn narrative thread
  const { scrollYProgress: threadScroll } = useScroll({
    target: threadRef,
    offset: ["start 75%", "end 60%"],
  });
  const threadScaleY = useSpring(threadScroll, { stiffness: 150, damping: 26 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px" }
    );

    CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Option 03 (Prism) palette tokens across both Light and Dark color options
  const pageBg = isLight
    ? "bg-[#EEF2FA] text-[#0F172A]"
    : "bg-[#070812] text-[#F1F5F9]";
  const altBand = isLight
    ? "bg-[#E4EAF6] border-[#CBD5E1]/80"
    : "bg-[#0B0E1D] border-white/[0.08]";
  const glassCard = isLight
    ? "bg-white/82 border-[#CBD5E1]/90 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.14)] backdrop-blur-xl"
    : "bg-white/[0.045] border-white/[0.11] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)] backdrop-blur-xl";
  const divider = isLight ? "border-[#CBD5E1]/75" : "border-white/[0.09]";
  const bodyText = isLight ? "text-[#475569]" : "text-[#94A3B8]";
  const mutedText = isLight ? "text-[#64748B]" : "text-[#64748B]";
  const chipBg = isLight
    ? "bg-[#EEF2FA] border-[#CBD5E1]/80 text-[#334155]"
    : "bg-white/[0.06] border-white/[0.12] text-[#CBD5E1]";
  const pillAccentText = isLight ? "text-[#0284C7]" : "text-[#38BDF8]";
  const violetText = isLight ? "text-[#7C3AED]" : "text-[#A78BFA]";
  const mintText = isLight ? "text-[#059669]" : "text-[#34D399]";
  const spotlightCard = isLight
    ? "border-[#1E293B]/20 bg-[#0F172A] text-[#F1F5F9] shadow-[0_30px_70px_-28px_rgba(15,23,42,0.45)]"
    : "border-white/[0.12] bg-[#0F1329] text-[#F1F5F9] shadow-[0_30px_70px_-28px_rgba(0,0,0,0.85)]";
  const primaryBtn =
    "bg-gradient-to-r from-[#38BDF8] via-[#818CF8] to-[#A78BFA] text-white shadow-[0_14px_36px_-12px_rgba(56,189,248,0.55)] hover:opacity-95";
  const gradientText =
    "bg-gradient-to-r from-[#38BDF8] via-[#A78BFA] to-[#34D399] bg-clip-text text-transparent";

  return (
    <div
      data-preserve-dark={!isLight ? "true" : undefined}
      style={{ colorScheme: isLight ? "light" : "dark" }}
      className={cn(
        "relative min-h-screen overflow-x-clip transition-colors duration-300",
        pageBg
      )}
    >
      {/* Top Prism Reading Thread */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: ribbonScale }}
        className="fixed inset-x-0 top-0 z-[110] h-[3px] origin-left bg-gradient-to-r from-[#38BDF8] via-[#A78BFA] to-[#34D399]"
      />

      {/* Floating Vertical Chapter Tracker (Desktop) */}
      <nav
        aria-label="Story chapters"
        className={cn(
          "fixed top-1/2 left-5 z-[80] hidden -translate-y-1/2 flex-col gap-3 rounded-full border px-2.5 py-4 xl:flex",
          glassCard
        )}
      >
        {CHAPTERS.map((ch) => {
          const active = activeChapter === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => scrollToChapter(ch.id)}
              title={ch.label}
              aria-label={`Jump to ${ch.label}`}
              className="group flex items-center gap-2 cursor-pointer"
            >
              <span
                className={cn(
                  "block h-2 w-2 rounded-full transition-all duration-300",
                  active
                    ? "scale-125 bg-[#38BDF8] ring-4 ring-[#A78BFA]/30"
                    : isLight
                      ? "bg-[#CBD5E1] group-hover:bg-[#A78BFA]"
                      : "bg-white/25 group-hover:bg-[#A78BFA]"
                )}
              />
            </button>
          );
        })}
      </nav>

      {/* Atmospheric Prism Spatial Orbs (from Option 03) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className={cn(
            "absolute -top-32 left-1/4 h-[480px] w-[480px] rounded-full blur-[130px]",
            isLight ? "bg-[#38BDF8]/16" : "bg-[#38BDF8]/18"
          )}
        />
        <div
          className={cn(
            "absolute top-[28%] right-[6%] h-[420px] w-[420px] rounded-full blur-[130px]",
            isLight ? "bg-[#A78BFA]/16" : "bg-[#A78BFA]/18"
          )}
        />
        <div
          className={cn(
            "absolute bottom-0 left-[12%] h-[360px] w-[360px] rounded-full blur-[120px]",
            isLight ? "bg-[#34D399]/14" : "bg-[#34D399]/14"
          )}
        />
      </div>

      {/* PROLOGUE HERO — Option 09 Floating Story Monograph with Option 03 Colors */}
      <section
        id="sf-prologue"
        ref={heroRef}
        className="relative flex min-h-[100svh] flex-col items-center justify-center px-6 pt-28 pb-20 lg:px-10"
      >
        {/* Subtle vertical editorial rulelines tinted to Prism indigo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage: isLight
              ? "linear-gradient(to right, rgba(99,102,241,0.1) 1px, transparent 1px)"
              : "linear-gradient(to right, rgba(167,139,250,0.09) 1px, transparent 1px)",
            backgroundSize: "20% 100%",
          }}
        />

        {/* Floating Monograph Note — Top Left */}
        <motion.div
          style={{ y: plateLeftY }}
          className="absolute top-[21%] left-[6%] hidden max-w-[210px] lg:block"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
            className={cn("rounded-2xl border p-4", glassCard)}
          >
            <div
              className={cn(
                "flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em]",
                pillAccentText
              )}
            >
              <Feather className="h-3 w-3" />
              <span>Volume 2026</span>
            </div>
            <p
              className={cn(
                "mt-2 font-serif text-base leading-snug italic",
                isLight ? "text-[#0F172A]" : "text-[#F1F5F9]"
              )}
            >
              &ldquo;Craft that earns attention before a single word is read.&rdquo;
            </p>
          </motion.div>
        </motion.div>

        {/* Floating Folio Card — Top Right */}
        <motion.div
          style={{ y: plateRightY }}
          className="absolute top-[24%] right-[6%] hidden w-[220px] lg:block"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 7.4, repeat: Infinity, ease: "easeInOut" }}
            className={cn("rounded-2xl border p-4", glassCard)}
          >
            <div
              className={cn(
                "flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em]",
                mutedText
              )}
            >
              <span>Three Builders</span>
              <span className={pillAccentText}>01–03</span>
            </div>
            <div className="mt-3 space-y-1.5 text-xs">
              {TEAM_MEMBERS.map((m, idx) => (
                <div
                  key={m.id}
                  className={cn(
                    "flex items-center justify-between border-b pb-1 last:border-b-0 last:pb-0",
                    divider
                  )}
                >
                  <span className="font-medium">{m.name}</span>
                  <span
                    className="font-mono text-[9px]"
                    style={{
                      color:
                        idx === 0
                          ? "#38BDF8"
                          : idx === 1
                            ? "#A78BFA"
                            : "#34D399",
                    }}
                  >
                    {m.monogram}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Floating Seal — Bottom Right */}
        <motion.div
          style={{ y: plateBottomY }}
          className="absolute right-[9%] bottom-[16%] hidden lg:block"
        >
          <motion.div
            animate={{ y: [0, -7, 0], rotate: [-1.5, 1.5, -1.5] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className={cn(
              "flex items-center gap-2.5 rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em]",
              spotlightCard
            )}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span>Atelier × Prism · Semi-Final</span>
          </motion.div>
        </motion.div>

        {/* Center Hero Typography */}
        <motion.div
          style={{ y: heroTitleY }}
          className="relative z-10 mx-auto max-w-4xl text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={cn(
              "inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em]",
              glassCard
            )}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]" />
            <span>Semi-Final · Option 09 Design + Option 03 Colors</span>
          </motion.div>

          <h1 className="mt-8 font-display text-[clamp(2.9rem,6.8vw,6rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              Every great brand
            </motion.span>
            <motion.span
              className={cn("block font-serif font-normal italic", gradientText)}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              begins as a story
            </motion.span>
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              worth building.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.38 }}
            className={cn("mx-auto mt-7 max-w-xl text-base leading-relaxed sm:text-lg", bodyText)}
          >
            {SITE_CONFIG.positioning}
          </motion.p>

          {/* Primary Actions + Quick Prism Dark/Light Palette Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.48 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3.5"
          >
            <Link
              href="/contact"
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition",
                primaryBtn
              )}
            >
              <span>Begin Your Story</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => scrollToChapter("sf-premise")}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-7 py-3.5 text-sm font-medium transition hover:border-[#38BDF8]/60 cursor-pointer",
                glassCard
              )}
            >
              <span>Read Chapter I</span>
              <ArrowDown className={cn("h-4 w-4", pillAccentText)} />
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.12em] transition hover:border-[#A78BFA]/70 cursor-pointer",
                glassCard
              )}
              aria-label={isLight ? "Switch to Prism Dark palette" : "Switch to Prism Light palette"}
            >
              {isLight ? (
                <>
                  <Moon className="h-3.5 w-3.5 text-[#7C3AED]" />
                  <span>Prism Dark</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>Prism Light</span>
                </>
              )}
            </button>
          </motion.div>

          <div className={cn("mt-14 font-mono text-[10px] uppercase tracking-[0.22em]", mutedText)}>
            {SITE_CONFIG.tagline}
          </div>
        </motion.div>
      </section>

      {/* CHAPTER I — The Premise */}
      <section
        id="sf-premise"
        className={cn("relative scroll-mt-16 border-y py-24 sm:py-32", altBand)}
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <span className={cn("font-mono text-[11px] uppercase tracking-[0.18em]", violetText)}>
                Chapter I — The Premise
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-5xl">
                More than developers.{" "}
                <span className={cn("font-serif font-normal italic", gradientText)}>
                  Your digital growth partners.
                </span>
              </h2>
              <p className={cn("mt-6 text-base leading-relaxed", bodyText)}>
                {SITE_CONFIG.philosophy}
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {STUDIO_PRINCIPLES.map((p, i) => (
                  <motion.div
                    key={p.index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ delay: i * 0.08, duration: 0.55 }}
                    className={cn("rounded-2xl border p-5", glassCard)}
                  >
                    <span className={cn("font-serif text-xl italic", pillAccentText)}>
                      {ROMAN[i]}
                    </span>
                    <h3 className="mt-2 font-display text-base font-semibold">
                      {p.title}
                    </h3>
                    <p className={cn("mt-1.5 text-xs leading-relaxed", bodyText)}>
                      {p.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Floating Pull-Quote Monograph Card */}
            <motion.div
              initial={{ opacity: 0, y: 36, rotate: 1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div
                data-preserve-dark="true"
                className={cn("relative overflow-hidden rounded-3xl border p-8 sm:p-10", spotlightCard)}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -bottom-12 h-52 w-52 rounded-full bg-[#A78BFA]/28 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -left-10 h-44 w-44 rounded-full bg-[#38BDF8]/20 blur-3xl"
                />
                <div className="relative z-10 font-mono text-[10px] uppercase tracking-[0.18em] text-[#38BDF8]">
                  Studio Note · No. 01
                </div>
                <blockquote className="relative z-10 mt-6 font-serif text-3xl leading-[1.2] italic text-[#F1F5F9]">
                  &ldquo;Small teams move with clarity. When design, frontend, and
                  architecture sit at one table, nothing gets lost in translation.&rdquo;
                </blockquote>
                <div className="relative z-10 mt-8 border-t border-white/15 pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
                  TechPartner · Three Minds, One Craft
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CHAPTER II — What We Craft (Sticky Storytelling Folios) */}
      <section id="sf-craft" className="relative scroll-mt-16 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
              <span className={cn("font-mono text-[11px] uppercase tracking-[0.18em]", mintText)}>
                Chapter II — The Craft
              </span>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
                Seven folios of{" "}
                <span className={cn("font-serif font-normal italic", gradientText)}>
                  quiet precision.
                </span>
              </h2>
              <p className={cn("mt-5 text-sm leading-relaxed sm:text-base", bodyText)}>
                As you turn through this chapter, each capability unfolds with its
                business purpose, engineering method, and framed interface preview.
              </p>
              <div
                className={cn(
                  "mt-8 inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em]",
                  glassCard
                )}
              >
                <Compass className={cn("h-3.5 w-3.5", pillAccentText)} />
                <span>End-to-End Ownership</span>
              </div>
            </div>

            <div className="space-y-7 lg:col-span-7">
              {SERVICES.map((svc, idx) => (
                <motion.article
                  key={svc.id}
                  initial={{ opacity: 0, y: 34 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className={cn("rounded-3xl border p-6 sm:p-8", glassCard)}
                >
                  <div className={cn("flex items-center justify-between border-b pb-4", divider)}>
                    <span
                      className={cn(
                        "font-serif text-2xl italic",
                        idx % 3 === 0
                          ? pillAccentText
                          : idx % 3 === 1
                            ? violetText
                            : mintText
                      )}
                    >
                      Folio {ROMAN[idx]}
                    </span>
                    <span
                      className={cn(
                        "rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em]",
                        chipBg
                      )}
                    >
                      {svc.shortTitle}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.02em]">
                    {svc.title}
                  </h3>
                  <p className={cn("mt-2.5 text-sm leading-relaxed", bodyText)}>
                    {svc.description}
                  </p>

                  <div className={cn("mt-5 overflow-hidden rounded-2xl border", divider)}>
                    <ServicePreview type={svc.previewKey} compact />
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {svc.stack.map((tech) => (
                        <span
                          key={tech}
                          className={cn(
                            "rounded-full border px-2.5 py-0.5 font-mono text-[10px]",
                            chipBg
                          )}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/services#${svc.id}`}
                      className={cn(
                        "inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] transition hover:opacity-80",
                        pillAccentText
                      )}
                    >
                      <span>Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER III — The Exhibition (Parallax Floating Gallery Plates) */}
      <section
        id="sf-exhibition"
        ref={exhibitionRef}
        className={cn("relative scroll-mt-16 overflow-hidden border-y py-24 sm:py-32", altBand)}
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className={cn("font-mono text-[11px] uppercase tracking-[0.18em]", violetText)}>
                Chapter III — The Exhibition (Demo Concepts)
              </span>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
                Five floating{" "}
                <span className={cn("font-serif font-normal italic", gradientText)}>
                  concept plates.
                </span>
              </h2>
            </div>
            <Link
              href="/work"
              className={cn(
                "inline-flex w-fit items-center gap-2 rounded-full border px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] transition hover:border-[#38BDF8]",
                glassCard
              )}
            >
              <span>Browse Full Archive</span>
              <ArrowUpRight className={cn("h-3.5 w-3.5", pillAccentText)} />
            </Link>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {PROJECTS.map((project, idx) => (
              <motion.div
                key={project.slug}
                style={{ y: idx % 2 === 0 ? exhEvenY : exhOddY }}
                className={cn(idx === 4 && "md:col-span-2 md:mx-auto md:max-w-2xl")}
              >
                <Link
                  href={`/work/${project.slug}`}
                  className={cn(
                    "group block overflow-hidden rounded-3xl border p-4 transition hover:border-[#38BDF8]/65 sm:p-5",
                    glassCard
                  )}
                >
                  <div className="overflow-hidden rounded-2xl">
                    <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                      <ProjectPreview slug={project.slug} />
                    </div>
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4 px-1 pb-1">
                    <div>
                      <div
                        className={cn(
                          "font-mono text-[10px] uppercase tracking-[0.14em]",
                          pillAccentText
                        )}
                      >
                        Plate {project.index} · {project.category}
                      </div>
                      <h3 className="mt-1 font-display text-2xl font-semibold transition group-hover:text-[#38BDF8]">
                        {project.name}
                      </h3>
                      <p className={cn("mt-1.5 text-sm", bodyText)}>
                        {project.shortDescription}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition group-hover:border-[#38BDF8] group-hover:bg-gradient-to-r group-hover:from-[#38BDF8] group-hover:to-[#A78BFA] group-hover:text-white",
                        divider
                      )}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER IV — Four Acts of Making (Scroll-Drawn Prism Thread) */}
      <section
        id="sf-acts"
        ref={threadRef}
        className="relative scroll-mt-16 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="text-center">
            <span className={cn("font-mono text-[11px] uppercase tracking-[0.18em]", mintText)}>
              Chapter IV — Four Acts of Making
            </span>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Drawn together by{" "}
              <span className={cn("font-serif font-normal italic", gradientText)}>
                a single thread.
              </span>
            </h2>
          </div>

          <div className="relative mt-16">
            {/* Scroll-drawn Prism thread */}
            <div
              aria-hidden="true"
              className={cn(
                "absolute top-0 bottom-0 left-5 w-px md:left-1/2 md:-translate-x-1/2",
                isLight ? "bg-[#CBD5E1]" : "bg-white/15"
              )}
            >
              <motion.div
                style={{ scaleY: threadScaleY }}
                className="h-full w-full origin-top bg-gradient-to-b from-[#38BDF8] via-[#A78BFA] to-[#34D399]"
              />
            </div>

            <div className="space-y-10">
              {PROCESS_STEPS.map((step, i) => {
                const isLeft = i % 2 === 0;
                const dotColor =
                  i === 0
                    ? "#38BDF8"
                    : i === 1
                      ? "#818CF8"
                      : i === 2
                        ? "#A78BFA"
                        : "#34D399";
                return (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, x: isLeft ? -28 : 28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(
                      "relative pl-14 md:w-1/2 md:pl-0",
                      isLeft ? "md:pr-12" : "md:ml-auto md:pl-12"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-7 left-[14px] h-3.5 w-3.5 rounded-full border-2",
                        isLight ? "bg-[#EEF2FA]" : "bg-[#070812]",
                        isLeft ? "md:left-auto md:-right-[7px]" : "md:-left-[7px]"
                      )}
                      style={{ borderColor: dotColor }}
                    />
                    <div className={cn("rounded-3xl border p-6", glassCard)}>
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
                        <span style={{ color: dotColor }}>Act {ROMAN[i]}</span>
                        <span className={mutedText}>{step.duration}</span>
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-semibold">
                        {step.title}
                      </h3>
                      <p className={cn("mt-2 text-sm leading-relaxed", bodyText)}>
                        {step.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {step.deliverables.map((d) => (
                          <span
                            key={d}
                            className={cn("rounded-full border px-2.5 py-0.5 font-mono text-[10px]", chipBg)}
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER V — Three Voices (Floating Portraits Trio) */}
      <section
        id="sf-voices"
        className={cn("relative scroll-mt-16 border-t py-24 sm:py-32", altBand)}
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="text-center">
            <span className={cn("font-mono text-[11px] uppercase tracking-[0.18em]", violetText)}>
              Chapter V — Three Voices
            </span>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
              The people behind the{" "}
              <span className={cn("font-serif font-normal italic", gradientText)}>
                monograph.
              </span>
            </h2>
          </div>

          <div className="mt-16 grid gap-7 md:grid-cols-3">
            {TEAM_MEMBERS.map((member, i) => {
              const colors = ["#38BDF8", "#A78BFA", "#34D399"];
              const accent = colors[i];
              return (
                <motion.div
                  key={member.id}
                  animate={{ y: [0, i === 1 ? -10 : 8, 0] }}
                  transition={{
                    duration: 6.5 + i * 0.9,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className={cn(
                    "rounded-3xl border p-7",
                    glassCard,
                    i === 1 && "md:-mt-8"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="flex h-16 w-16 items-center justify-center rounded-2xl font-serif text-2xl italic text-white shadow-lg"
                      style={{
                        background: `linear-gradient(135deg, ${accent}, rgba(99,102,241,0.88))`,
                      }}
                    >
                      {member.monogram}
                    </div>
                    <Layers className={cn("h-4 w-4", mutedText)} />
                  </div>
                  <div
                    className={cn(
                      "mt-6 font-mono text-[10px] uppercase tracking-[0.16em]",
                      i === 0 ? pillAccentText : i === 1 ? violetText : mintText
                    )}
                  >
                    Partner {member.index} · {member.nodeLabel}
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-semibold">
                    {member.name}
                  </h3>
                  <p className={cn("mt-1 text-xs font-medium", mutedText)}>
                    {member.role.replace(" [Editable]", "")}
                  </p>
                  <p className={cn("mt-4 text-sm leading-relaxed", bodyText)}>
                    {member.bio}
                  </p>
                  <div className={cn("mt-5 flex flex-wrap gap-1.5 border-t pt-4", divider)}>
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className={cn("rounded-full border px-2.5 py-0.5 font-mono text-[10px]", chipBg)}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Epilogue Luminous Prism Invitation */}
          <motion.div
            data-preserve-dark="true"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7 }}
            className={cn(
              "relative mt-24 overflow-hidden rounded-[2.25rem] border px-8 py-14 text-center sm:px-16 sm:py-20",
              spotlightCard
            )}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/4 h-64 w-[460px] -translate-y-1/2 rounded-full bg-[#38BDF8]/25 blur-[110px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-1/4 bottom-0 h-64 w-[420px] translate-y-1/2 rounded-full bg-[#A78BFA]/28 blur-[110px]"
            />
            <span className="relative z-10 font-mono text-[11px] uppercase tracking-[0.2em] text-[#38BDF8]">
              Epilogue · Write What&apos;s Next
            </span>
            <h2 className="relative z-10 mx-auto mt-4 max-w-2xl font-display text-4xl font-semibold tracking-[-0.03em] text-[#F1F5F9] sm:text-6xl">
              Have something{" "}
              <span className={cn("font-serif font-normal italic", gradientText)}>
                unforgettable
              </span>{" "}
              in mind?
            </h2>
            <p className="relative z-10 mx-auto mt-5 max-w-lg text-base text-[#94A3B8]">
              Let&apos;s turn your next big idea into a digital product crafted with
              calm confidence.
            </p>
            <div className="relative z-10 mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/contact"
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-medium transition",
                  primaryBtn
                )}
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-4 text-sm font-medium text-[#F1F5F9] transition hover:border-[#38BDF8]"
              >
                <span>Explore Demo Work</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
