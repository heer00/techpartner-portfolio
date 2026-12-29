"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { HeroStage } from "@/components/visuals/HeroStage";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { MaskedHeadline } from "@/components/ui/Reveal";
import { SampleCounter } from "@/components/ui/SampleCounter";

export function HomeHero() {
  const scrollToIntro = () => {
    const el = document.getElementById("intro");
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#101014] pt-28 pb-16 sm:pt-36 sm:pb-24 lg:min-h-[96vh] lg:flex lg:flex-col lg:justify-center">
      {/* Subtle architectural backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 studio-grid-bg opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_45%_at_70%_35%,rgba(165,243,107,0.08),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#101014] to-transparent"
      />

      <div className="relative mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#303038] bg-[#15151A]/90 px-3.5 py-1.5 backdrop-blur-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#A5F36B]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A3AD]">
                Creative Technology Studio · {SITE_CONFIG.teamSize} Members
              </span>
            </motion.div>

            <h1 className="font-display text-[clamp(2.65rem,5.4vw,4.75rem)] font-semibold leading-[1.01] tracking-[-0.04em] text-[#F2F0EA]">
              <MaskedHeadline
                delay={0.08}
                lines={[
                  <>Good ideas deserve</>,
                  <>
                    <span className="font-serif font-normal italic text-[#A5F36B]">
                      extraordinary
                    </span>{" "}
                    digital
                  </>,
                  <>experiences.</>,
                ]}
              />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-xl text-base leading-relaxed text-[#A3A3AD] sm:text-lg"
            >
              We design, develop and deliver digital solutions that help ambitious
              businesses move forward.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton href="/work" size="lg" cursorLabel="VIEW">
                <span>Explore Our Work</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
              <MagneticButton href="/contact" variant="secondary" size="lg">
                <Sparkles className="h-4 w-4 text-[#A5F36B]" />
                <span>Start a Project</span>
              </MagneticButton>
            </motion.div>

            {/* Compact transparent studio spec strip (strictly factual, no invented stats) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.58 }}
              className="mt-12 grid max-w-lg grid-cols-3 gap-5 border-t border-[#303038]/80 pt-6"
            >
              <div>
                <div className="font-display text-2xl font-semibold tracking-tight text-[#F2F0EA]">
                  <SampleCounter value={3} />
                </div>
                <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#6f6f79]">
                  Core Members
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-semibold tracking-tight text-[#F2F0EA]">
                  <SampleCounter value={7} />
                </div>
                <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#6f6f79]">
                  Service Pillars
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-semibold tracking-tight text-[#A5F36B]">
                  <SampleCounter value={4} />
                </div>
                <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#6f6f79]">
                  Step Process
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right layered interactive console */}
          <div className="lg:col-span-5">
            <HeroStage />
          </div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.5 }}
          className="mt-12 hidden items-center justify-between border-t border-[#303038]/50 pt-5 lg:flex"
        >
          <span className="font-mono text-[11px] text-[#6f6f79]">
            {SITE_CONFIG.tagline}
          </span>
          <button
            type="button"
            onClick={scrollToIntro}
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A3AD] transition hover:text-[#A5F36B] cursor-pointer"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
