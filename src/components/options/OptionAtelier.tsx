"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Compass, Feather, Layers, Sparkles } from "lucide-react";
import { PROCESS_STEPS, SITE_CONFIG, STUDIO_PRINCIPLES } from "@/data/site";
import { SERVICES } from "@/data/services";
import { PROJECTS } from "@/data/projects";
import { TEAM_MEMBERS } from "@/data/team";
import { ProjectPreview } from "@/components/visuals/ProjectPreview";
import { ServicePreview } from "@/components/visuals/ServicePreview";
import { cn } from "@/lib/utils";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];

const CHAPTERS = [
  { id: "atelier-prologue", label: "Prologue" },
  { id: "atelier-premise", label: "Ch. I" },
  { id: "atelier-craft", label: "Ch. II" },
  { id: "atelier-exhibition", label: "Ch. III" },
  { id: "atelier-acts", label: "Ch. IV" },
  { id: "atelier-voices", label: "Ch. V" },
] as const;

/**
 * OPTION 09 — ATELIER (LIGHT THEME ONLY)
 * Storyline / Floating Monograph Narrative:
 * - Warm Ivory Silk (#FAF6F0), Linen (#F1EBE1), Deep Emerald (#16362B),
 *   Burnished Champagne Gold (#A97E3D), Terracotta Rose (#9B4A3C)
 * - Always light regardless of global theme toggle
 * - Scroll-drawn gold narrative thread, floating chapter dock,
 *   parallax hero paper plates, sticky storytelling & staggered exhibition
 */
export function OptionAtelier() {
  const heroRef = useRef<HTMLElement>(null);
  const exhibitionRef = useRef<HTMLElement>(null);
  const threadRef = useRef<HTMLElement>(null);
  const [activeChapter, setActiveChapter] = useState<string>("atelier-prologue");

  // Overall reading progress ribbon
  const { scrollYProgress: pageScroll } = useScroll();
  const ribbonScale = useSpring(pageScroll, { stiffness: 140, damping: 28 });

  // Hero floating paper plates parallax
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

  // Scroll-drawn gold story thread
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

  return (
    <div
      data-light-only="true"
      style={{ colorScheme: "light" }}
      className="relative min-h-screen overflow-x-clip bg-[#FAF6F0] text-[#1D1C19]"
    >
      {/* Top Gold Reading Thread */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: ribbonScale }}
        className="fixed inset-x-0 top-0 z-[110] h-[3px] origin-left bg-gradient-to-r from-[#16362B] via-[#A97E3D] to-[#9B4A3C]"
      />

      {/* Floating Vertical Chapter Tracker (Desktop) */}
      <nav
        aria-label="Story chapters"
        className="fixed top-1/2 left-5 z-[80] hidden -translate-y-1/2 flex-col gap-3 rounded-full border border-[#DFD5C5] bg-white/85 px-2.5 py-4 shadow-[0_14px_40px_-18px_rgba(22,54,43,0.18)] backdrop-blur-md xl:flex"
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
                    ? "scale-125 bg-[#16362B] ring-4 ring-[#A97E3D]/25"
                    : "bg-[#D5C9B6] group-hover:bg-[#A97E3D]"
                )}
              />
            </button>
          );
        })}
      </nav>

      {/* Delicate Ambient Warm Glows */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 right-[8%] h-[460px] w-[460px] rounded-full bg-[#A97E3D]/[0.08] blur-[120px]" />
        <div className="absolute bottom-[10%] -left-24 h-[440px] w-[440px] rounded-full bg-[#16362B]/[0.06] blur-[130px]" />
      </div>

      {/* PROLOGUE HERO — Floating Story Monograph */}
      <section
        id="atelier-prologue"
        ref={heroRef}
        className="relative flex min-h-[100svh] flex-col items-center justify-center px-6 pt-28 pb-20 lg:px-10"
      >
        {/* Subtle fine vertical editorial rulelines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(169,126,61,0.12) 1px, transparent 1px)",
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
            className="rounded-2xl border border-[#DFD5C5] bg-white/92 p-4 shadow-[0_24px_60px_-28px_rgba(22,54,43,0.22)] backdrop-blur-md"
          >
            <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#A97E3D]">
              <Feather className="h-3 w-3" />
              <span>Volume 2026</span>
            </div>
            <p className="mt-2 font-serif text-base leading-snug italic text-[#16362B]">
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
            className="rounded-2xl border border-[#DFD5C5] bg-white/92 p-4 shadow-[0_24px_60px_-28px_rgba(22,54,43,0.22)] backdrop-blur-md"
          >
            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-[#6B655B]">
              <span>Three Builders</span>
              <span className="text-[#16362B]">01–03</span>
            </div>
            <div className="mt-3 space-y-1.5 text-xs text-[#1D1C19]">
              {TEAM_MEMBERS.map((m) => (
                <div
                  key={m.id}
                  className="flex items-center justify-between border-b border-[#EFE8DC] pb-1 last:border-b-0 last:pb-0"
                >
                  <span className="font-medium">{m.name}</span>
                  <span className="font-mono text-[9px] text-[#A97E3D]">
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
            className="flex items-center gap-2.5 rounded-full border border-[#DFD5C5] bg-[#16362B] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FAF6F0] shadow-xl"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#E5C17B]" />
            <span>Light Edition · Story Mode</span>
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
            className="inline-flex items-center gap-2.5 rounded-full border border-[#DFD5C5] bg-white px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#16362B] shadow-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#A97E3D]" />
            <span>Option 09 · Atelier Storyline · Light Only</span>
          </motion.div>

          <h1 className="mt-8 font-display text-[clamp(2.9rem,6.8vw,6rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-[#16362B]">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              Every great brand
            </motion.span>
            <motion.span
              className="block font-serif font-normal italic text-[#A97E3D]"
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
            className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-[#565046] sm:text-lg"
          >
            {SITE_CONFIG.positioning}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.48 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3.5"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#16362B] px-7 py-3.5 text-sm font-medium text-[#FAF6F0] shadow-[0_14px_34px_-12px_rgba(22,54,43,0.45)] transition hover:bg-[#1f493b]"
            >
              <span>Begin Your Story</span>
              <ArrowUpRight className="h-4 w-4 text-[#E5C17B]" />
            </Link>
            <button
              type="button"
              onClick={() => scrollToChapter("atelier-premise")}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4C7B4] bg-white px-7 py-3.5 text-sm font-medium text-[#16362B] transition hover:border-[#A97E3D] cursor-pointer"
            >
              <span>Read Chapter I</span>
              <ArrowDown className="h-4 w-4 text-[#A97E3D]" />
            </button>
          </motion.div>

          <div className="mt-14 font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A8070]">
            {SITE_CONFIG.tagline}
          </div>
        </motion.div>
      </section>

      {/* CHAPTER I — The Premise */}
      <section
        id="atelier-premise"
        className="relative scroll-mt-16 border-y border-[#E2D8C8] bg-[#F1EBE1] py-24 sm:py-32"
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
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9B4A3C]">
                Chapter I — The Premise
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#16362B] sm:text-5xl">
                More than developers.{" "}
                <span className="font-serif font-normal italic text-[#A97E3D]">
                  Your digital growth partners.
                </span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#4E4940]">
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
                    className="rounded-2xl border border-[#DFD5C5] bg-white p-5 shadow-[0_10px_30px_-20px_rgba(22,54,43,0.18)]"
                  >
                    <span className="font-serif text-xl italic text-[#A97E3D]">
                      {ROMAN[i]}
                    </span>
                    <h3 className="mt-2 font-display text-base font-semibold text-[#16362B]">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5F594F]">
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
              <div className="relative overflow-hidden rounded-3xl border border-[#16362B]/15 bg-[#16362B] p-8 text-[#FAF6F0] shadow-[0_30px_70px_-28px_rgba(22,54,43,0.5)] sm:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -bottom-12 h-48 w-48 rounded-full bg-[#A97E3D]/25 blur-3xl"
                />
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E5C17B]">
                  Studio Note · No. 01
                </div>
                <blockquote className="relative z-10 mt-6 font-serif text-3xl leading-[1.2] italic">
                  &ldquo;Small teams move with clarity. When design, frontend, and
                  architecture sit at one table, nothing gets lost in translation.&rdquo;
                </blockquote>
                <div className="relative z-10 mt-8 border-t border-white/15 pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#D8D1C2]">
                  TechPartner · Three Minds, One Craft
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CHAPTER II — What We Craft (Sticky Storytelling Folios) */}
      <section id="atelier-craft" className="relative scroll-mt-16 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9B4A3C]">
                Chapter II — The Craft
              </span>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-[#16362B] sm:text-5xl">
                Seven folios of{" "}
                <span className="font-serif font-normal italic text-[#A97E3D]">
                  quiet precision.
                </span>
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#565046] sm:text-base">
                As you turn through this chapter, each capability unfolds with its
                business purpose, engineering method, and framed interface preview.
              </p>
              <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#DFD5C5] bg-white px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#16362B] shadow-sm">
                <Compass className="h-3.5 w-3.5 text-[#A97E3D]" />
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
                  className="rounded-3xl border border-[#DFD5C5] bg-white p-6 shadow-[0_18px_50px_-30px_rgba(22,54,43,0.18)] sm:p-8"
                >
                  <div className="flex items-center justify-between border-b border-[#EFE8DC] pb-4">
                    <span className="font-serif text-2xl italic text-[#A97E3D]">
                      Folio {ROMAN[idx]}
                    </span>
                    <span className="rounded-full bg-[#F1EBE1] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#16362B]">
                      {svc.shortTitle}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.02em] text-[#16362B]">
                    {svc.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#565046]">
                    {svc.description}
                  </p>

                  <div className="mt-5 overflow-hidden rounded-2xl border border-[#DFD5C5]">
                    <ServicePreview type={svc.previewKey} compact />
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {svc.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#E5DCCB] bg-[#FAF6F0] px-2.5 py-0.5 font-mono text-[10px] text-[#4E4940]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/services#${svc.id}`}
                      className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#16362B] transition hover:text-[#9B4A3C]"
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
        id="atelier-exhibition"
        ref={exhibitionRef}
        className="relative scroll-mt-16 overflow-hidden border-y border-[#E2D8C8] bg-[#F1EBE1] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9B4A3C]">
                Chapter III — The Exhibition (Demo Concepts)
              </span>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-[#16362B] sm:text-5xl">
                Five floating{" "}
                <span className="font-serif font-normal italic text-[#A97E3D]">
                  concept plates.
                </span>
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#16362B]/25 bg-white px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#16362B] transition hover:border-[#16362B]"
            >
              <span>Browse Full Archive</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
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
                  className="group block overflow-hidden rounded-3xl border border-[#DFD5C5] bg-white p-4 shadow-[0_24px_60px_-32px_rgba(22,54,43,0.24)] transition hover:border-[#A97E3D] sm:p-5"
                >
                  <div className="overflow-hidden rounded-2xl">
                    <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                      <ProjectPreview slug={project.slug} />
                    </div>
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4 px-1 pb-1">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A97E3D]">
                        Plate {project.index} · {project.category}
                      </div>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-[#16362B] transition group-hover:text-[#9B4A3C]">
                        {project.name}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#565046]">
                        {project.shortDescription}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DFD5C5] text-[#16362B] transition group-hover:border-[#16362B] group-hover:bg-[#16362B] group-hover:text-[#FAF6F0]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER IV — Four Acts of Making (Scroll-Drawn Gold Thread) */}
      <section
        id="atelier-acts"
        ref={threadRef}
        className="relative scroll-mt-16 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="text-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9B4A3C]">
              Chapter IV — Four Acts of Making
            </span>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-[#16362B] sm:text-5xl">
              Drawn together by{" "}
              <span className="font-serif font-normal italic text-[#A97E3D]">
                a single thread.
              </span>
            </h2>
          </div>

          <div className="relative mt-16">
            {/* Scroll-drawn gold thread */}
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-5 w-px bg-[#DFD5C5] md:left-1/2 md:-translate-x-1/2"
            >
              <motion.div
                style={{ scaleY: threadScaleY }}
                className="h-full w-full origin-top bg-gradient-to-b from-[#16362B] via-[#A97E3D] to-[#9B4A3C]"
              />
            </div>

            <div className="space-y-10">
              {PROCESS_STEPS.map((step, i) => {
                const isLeft = i % 2 === 0;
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
                        "absolute top-7 left-[14px] h-3.5 w-3.5 rounded-full border-2 border-[#A97E3D] bg-[#FAF6F0]",
                        isLeft ? "md:left-auto md:-right-[7px]" : "md:-left-[7px]"
                      )}
                    />
                    <div className="rounded-3xl border border-[#DFD5C5] bg-white p-6 shadow-[0_18px_45px_-28px_rgba(22,54,43,0.18)]">
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
                        <span className="text-[#9B4A3C]">Act {ROMAN[i]}</span>
                        <span className="text-[#6B655B]">{step.duration}</span>
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-[#16362B]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#565046]">
                        {step.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {step.deliverables.map((d) => (
                          <span
                            key={d}
                            className="rounded-full bg-[#F1EBE1] px-2.5 py-0.5 font-mono text-[10px] text-[#16362B]"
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
        id="atelier-voices"
        className="relative scroll-mt-16 border-t border-[#E2D8C8] bg-[#F1EBE1] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="text-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9B4A3C]">
              Chapter V — Three Voices
            </span>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-[#16362B] sm:text-5xl">
              The people behind the{" "}
              <span className="font-serif font-normal italic text-[#A97E3D]">
                monograph.
              </span>
            </h2>
          </div>

          <div className="mt-16 grid gap-7 md:grid-cols-3">
            {TEAM_MEMBERS.map((member, i) => (
              <motion.div
                key={member.id}
                animate={{ y: [0, i === 1 ? -10 : 8, 0] }}
                transition={{ duration: 6.5 + i * 0.9, repeat: Infinity, ease: "easeInOut" }}
                className={cn(
                  "rounded-3xl border border-[#DFD5C5] bg-white p-7 shadow-[0_24px_60px_-32px_rgba(22,54,43,0.22)]",
                  i === 1 && "md:-mt-8"
                )}
              >
                <div className="flex items-center justify-between">
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-2xl font-serif text-2xl italic text-[#FAF6F0] shadow-md"
                    style={{
                      backgroundColor:
                        i === 0 ? "#16362B" : i === 1 ? "#A97E3D" : "#9B4A3C",
                    }}
                  >
                    {member.monogram}
                  </div>
                  <Layers className="h-4 w-4 text-[#C2B6A3]" />
                </div>
                <div className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A97E3D]">
                  Partner {member.index} · {member.nodeLabel}
                </div>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#16362B]">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#6B655B]">
                  {member.role.replace(" [Editable]", "")}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#565046]">
                  {member.bio}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#EFE8DC] pt-4">
                  {member.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-[#FAF6F0] px-2.5 py-0.5 font-mono text-[10px] text-[#16362B]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Epilogue Emerald Invitation */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7 }}
            className="relative mt-24 overflow-hidden rounded-[2.25rem] bg-[#16362B] px-8 py-14 text-center text-[#FAF6F0] shadow-[0_32px_80px_-28px_rgba(22,54,43,0.55)] sm:px-16 sm:py-20"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 h-64 w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A97E3D]/30 blur-[100px]"
            />
            <span className="relative z-10 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E5C17B]">
              Epilogue · Write What&apos;s Next
            </span>
            <h2 className="relative z-10 mx-auto mt-4 max-w-2xl font-display text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
              Have something{" "}
              <span className="font-serif font-normal italic text-[#E5C17B]">
                unforgettable
              </span>{" "}
              in mind?
            </h2>
            <p className="relative z-10 mx-auto mt-5 max-w-lg text-base text-[#D8D1C2]">
              Let&apos;s turn your next big idea into a digital product crafted with
              calm confidence.
            </p>
            <div className="relative z-10 mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#E5C17B] px-8 py-4 text-sm font-medium text-[#16362B] transition hover:brightness-105"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-4 text-sm font-medium text-[#FAF6F0] transition hover:border-[#E5C17B]"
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
