"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { TEAM_MEMBERS } from "@/data/team";
import { Reveal, SectionEyebrow } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function HomeTeam() {
  return (
    <section className="relative overflow-hidden border-t border-[#303038] bg-[#0B0B0E] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <SectionEyebrow index="05" label="Meet the Team" />
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 max-w-xl font-display text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#F2F0EA] sm:text-5xl">
                Three minds.{" "}
                <span className="font-serif font-normal italic text-[#A5F36B]">
                  One connected unit.
                </span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <MagneticButton href="/about" variant="secondary">
              <span>About TechPartner</span>
              <ArrowUpRight className="h-4 w-4 text-[#A5F36B]" />
            </MagneticButton>
          </Reveal>
        </div>

        {/* Connected 3-member constellation layout */}
        <div className="relative mt-16">
          {/* Desktop horizontal connecting circuit line */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 40"
            className="pointer-events-none absolute top-[62px] left-0 hidden h-10 w-full md:block"
            preserveAspectRatio="none"
          >
            <line
              x1="120"
              y1="20"
              x2="1080"
              y2="20"
              stroke="#303038"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <motion.line
              x1="120"
              y1="20"
              x2="1080"
              y2="20"
              stroke="#A5F36B"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          <div className="grid gap-6 md:grid-cols-3">
            {TEAM_MEMBERS.map((member, i) => (
              <Reveal
                key={member.id}
                delay={i * 0.1}
                className={i === 1 ? "md:translate-y-6" : ""}
              >
                <div className="group relative flex h-full flex-col justify-between rounded-2xl border border-[#303038] bg-[#141419] p-6 transition duration-300 hover:border-[#A5F36B]/50 hover:bg-[#191920]">
                  {/* Node header with monogram portrait placeholder */}
                  <div>
                    <div className="relative flex items-center justify-between">
                      <div
                        data-preserve-dark="true"
                        className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#303038] bg-[#101014] font-display text-xl font-semibold tracking-tight transition group-hover:scale-105"
                        style={{ color: member.accentColor }}
                      >
                        <span>{member.monogram}</span>
                        <span
                          className="absolute -right-1 -bottom-1 h-3 w-3 rounded-full border-2 border-[#141419]"
                          style={{ backgroundColor: member.accentColor }}
                        />
                      </div>
                      <span className="rounded-full border border-[#303038] bg-[#101014] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#A3A3AD]">
                        {member.nodeLabel}
                      </span>
                    </div>

                    <div className="mt-6">
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6f6f79]">
                        Member {member.index} / 03
                      </span>
                      <h3 className="mt-1 font-display text-xl font-semibold text-[#F2F0EA]">
                        {member.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[#A5F36B]">
                        {member.role}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#A3A3AD]">
                        {member.bio}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#303038]/70 pt-4">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[#303038] bg-[#101014] px-2.5 py-0.5 font-mono text-[10px] text-[#A3A3AD]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <div className="mt-14 text-center">
              <p className="font-mono text-[11px] text-[#6f6f79]">
                Role details, bios, and portraits are editable inside{" "}
                <code className="rounded bg-[#1C1C22] px-1.5 py-0.5 text-[#A3A3AD]">
                  src/data/team.ts
                </code>
                .{" "}
                <Link
                  href="/about#team"
                  className="text-[#A5F36B] underline-offset-4 hover:underline"
                >
                  Meet Heer, Chintan &amp; Smit →
                </Link>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
