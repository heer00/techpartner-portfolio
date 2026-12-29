"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal, SectionEyebrow } from "@/components/ui/Reveal";

interface FinalCTAProps {
  headline?: string;
  subcopy?: string;
  ctaLabel?: string;
}

export function FinalCTA({
  headline = "Have something exciting in mind?",
  subcopy = "Let's turn your next big idea into something real.",
  ctaLabel = "Let's Talk",
}: FinalCTAProps) {
  return (
    <section className="relative overflow-hidden border-t border-[#303038] bg-[#101014] py-24 sm:py-32">
      {/* Subtle architectural lime glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[380px] w-[720px] -translate-x-1/2 translate-y-1/2 rounded-full bg-[#A5F36B]/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 studio-grid-bg opacity-45"
      />

      <div className="relative mx-auto max-w-5xl px-6 text-center lg:px-8">
        <Reveal>
          <SectionEyebrow index="NEXT" label="Start a conversation" className="mb-6" />
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="mx-auto max-w-3xl font-display text-4xl font-semibold leading-[1.04] tracking-[-0.035em] text-[#F2F0EA] sm:text-6xl lg:text-[68px]">
            {headline}
          </h2>
        </Reveal>

        <Reveal delay={0.14}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#A3A3AD] sm:text-lg">
            {subcopy}
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton href="/contact" size="lg" cursorLabel="TALK">
              <span>{ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
            <MagneticButton
              href={SITE_CONFIG.isEmailConfigured ? SITE_CONFIG.mailtoHref : "/contact#direct-email"}
              variant="secondary"
              size="lg"
            >
              <Mail className="h-4 w-4 text-[#A5F36B]" />
              <span>Drop us an email</span>
            </MagneticButton>
          </div>
        </Reveal>

        <Reveal delay={0.26}>
          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6f6f79]">
            {SITE_CONFIG.tagline}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
