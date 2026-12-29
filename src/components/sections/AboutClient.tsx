"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.58 9.58 0 0 1 12 6.84c.85 0 1.71.11 2.51.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5a1.56 1.56 0 1 1 0-3.12 1.56 1.56 0 0 1 0 3.12ZM5.5 19h2.88v-8.88H5.5V19Zm4.66-8.88h2.76v1.21h.04c.38-.73 1.32-1.5 2.72-1.5 2.91 0 3.45 1.92 3.45 4.41V19h-2.88v-4.22c0-1.01-.02-2.31-1.4-2.31-1.41 0-1.62 1.1-1.62 2.23V19h-2.87v-8.88Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
      <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
    </svg>
  );
}
import { STUDIO_PRINCIPLES, SITE_CONFIG } from "@/data/site";
import { TEAM_MEMBERS, TECH_STACK_GROUPS } from "@/data/team";
import { MaskedHeadline, Reveal, SectionEyebrow } from "@/components/ui/Reveal";

export function AboutClient() {
  return (
    <div className="bg-[#101014] pt-32 sm:pt-40">
      {/* Hero */}
      <section className="relative pb-20 sm:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 studio-grid-bg opacity-45"
        />
        <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
          <SectionEyebrow index="ABOUT" label="TechPartner Studio" />
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.6rem,5.4vw,4.9rem)] font-semibold leading-[1.01] tracking-[-0.04em] text-[#F2F0EA]">
            <MaskedHeadline
              lines={[
                <>Three minds.</>,
                <>
                  One shared{" "}
                  <span className="font-serif font-normal italic text-[#A5F36B]">
                    ambition.
                  </span>
                </>,
              ]}
            />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.55 }}
            className="mt-7 max-w-2xl text-base leading-relaxed text-[#A3A3AD] sm:text-lg"
          >
            {SITE_CONFIG.philosophy} We built TechPartner to offer businesses something
            rare: senior-level design craft and full-stack engineering delivered by a
            small, deeply invested team.
          </motion.p>
        </div>
      </section>

      {/* Studio Story Grid */}
      <section className="border-t border-[#303038] bg-[#0B0B0E] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionEyebrow index="01" label="Why we started" />
              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#F2F0EA] sm:text-4xl">
                Small enough to care.{" "}
                <span className="font-serif font-normal italic text-[#A5F36B]">
                  Capable enough to ship.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.1} className="space-y-5 text-base leading-relaxed text-[#A3A3AD] lg:col-span-7">
              <p>
                Too many digital projects get trapped between bloated agencies with layers
                of account management and fragmented freelancers who never speak to one
                another. The result is diluted design, brittle engineering, and software
                that misses the underlying business point.
              </p>
              <p>
                We started TechPartner around a simpler model: three complementary minds
                covering creative direction, interactive frontend engineering, and
                full-stack systems—collaborating under one roof on every single project.
              </p>
              <p className="text-sm text-[#6f6f79]">
                Our tagline sums it up clearly:{" "}
                <span className="text-[#F2F0EA]">{SITE_CONFIG.tagline}</span>
              </p>
            </Reveal>
          </div>

          {/* 4 Studio Principles */}
          <div className="mt-16 grid gap-5 sm:grid-cols-2">
            {STUDIO_PRINCIPLES.map((item, i) => (
              <Reveal key={item.index} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-[#303038] bg-[#141419] p-6 transition hover:border-[#A5F36B]/45">
                  <span className="font-mono text-xs text-[#A5F36B]">{item.index}</span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#F2F0EA]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A3A3AD]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Connected 3-Member Team Showcase */}
      <section id="team" className="relative scroll-mt-24 border-t border-[#303038] bg-[#101014] py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Reveal>
                <SectionEyebrow index="02" label="The Team" />
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-[#F2F0EA] sm:text-5xl">
                  The three builders behind{" "}
                  <span className="font-serif font-normal italic text-[#A5F36B]">
                    TechPartner.
                  </span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.14}>
              <span className="inline-flex rounded-full border border-[#303038] bg-[#15151A] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#A3A3AD]">
                Editable Placeholders · src/data/team.ts
              </span>
            </Reveal>
          </div>

          {/* Connected Triad Header Visual */}
          <div className="relative mt-14">
            <div className="grid gap-6 md:grid-cols-3">
              {TEAM_MEMBERS.map((member, i) => (
                <Reveal key={member.id} delay={i * 0.1}>
                  <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#303038] bg-[#15151A] p-6 transition hover:border-[#A5F36B]/50">
                    {/* Accent top hairline */}
                    <span
                      className="absolute inset-x-0 top-0 h-[2px] opacity-60 transition group-hover:opacity-100"
                      style={{ backgroundColor: member.accentColor }}
                    />

                    <div>
                      {/* Profile portrait placeholder frame */}
                      <div
                        data-preserve-dark="true"
                        className="relative mb-6 flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-[#303038] bg-[#101014]"
                      >
                        <div className="pointer-events-none absolute inset-0 blueprint-dots opacity-35" />
                        <div
                          className="relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#303038] bg-[#16161C] font-display text-2xl font-semibold shadow-xl"
                          style={{ color: member.accentColor }}
                        >
                          {member.monogram}
                        </div>
                        <span className="relative z-10 mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6f6f79]">
                          Portrait Slot · {member.index}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6f6f79]">
                          Node {member.index} / 03
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#303038] bg-[#101014] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#F2F0EA]">
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: member.accentColor }}
                          />
                          <span>{member.nodeLabel}</span>
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F2F0EA]">
                        {member.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[#A5F36B]">
                        {member.role}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#A3A3AD]">
                        {member.bio}
                      </p>
                      <p className="mt-2 font-mono text-[10px] text-[#6f6f79]">
                        {member.intro}
                      </p>
                    </div>

                    <div className="mt-6 space-y-4 border-t border-[#303038]/80 pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {member.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full border border-[#303038] bg-[#101014] px-2.5 py-0.5 font-mono text-[10px] text-[#A3A3AD]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        {member.socials.github && (
                          <span
                            title="Replace in src/data/team.ts"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#303038] bg-[#101014] text-[#A3A3AD]"
                          >
                            <GitHubIcon />
                          </span>
                        )}
                        {member.socials.linkedin && (
                          <span
                            title="Replace in src/data/team.ts"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#303038] bg-[#101014] text-[#A3A3AD]"
                          >
                            <LinkedInIcon />
                          </span>
                        )}
                        {member.socials.x && (
                          <span
                            title="Replace in src/data/team.ts"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#303038] bg-[#101014] text-[#A3A3AD]"
                          >
                            <XIcon />
                          </span>
                        )}
                        <span className="ml-auto inline-flex items-center gap-1 font-mono text-[10px] text-[#6f6f79]">
                          <span>Connected</span>
                          <ArrowUpRight className="h-3 w-3 text-[#A5F36B]" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Expertise Matrix */}
      <section className="border-t border-[#303038] bg-[#0B0B0E] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <SectionEyebrow index="03" label="Technology Stack" />
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] text-[#F2F0EA] sm:text-5xl">
              Tools we trust to build{" "}
              <span className="font-serif font-normal italic text-[#A5F36B]">
                resilient software.
              </span>
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_STACK_GROUPS.map((group, idx) => (
              <Reveal key={group.category} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-[#303038] bg-[#141419] p-5">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A5F36B]">
                    {group.category}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-lg border border-[#303038] bg-[#101014] px-2.5 py-1.5 font-mono text-[11px] text-[#F2F0EA]/90 transition hover:border-[#A5F36B]/50 hover:text-[#A5F36B]"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
