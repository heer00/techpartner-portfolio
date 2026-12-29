"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Cpu,
  Power,
  Radio,
  Terminal as TerminalIcon,
} from "lucide-react";
import { PROCESS_STEPS, SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { PROJECTS } from "@/data/projects";
import { TEAM_MEMBERS } from "@/data/team";
import { ProjectPreview } from "@/components/visuals/ProjectPreview";
import { useTheme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";

/**
 * OPTION 04 — FORGE
 * Kinetic Terminal / Industrial Hardware Instrument aesthetic:
 * - Warm gunmetal slate (#141614) / anodized aluminum (#E8EAE6)
 * - Phosphor amber (#F5A623) & signal teal (#4FD1C5) LED indicators
 * - Interactive CLI prompt tabs, modular patch-bay services builder, blueprint monitor
 */
export function OptionForge() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  const [cmdTab, setCmdTab] = useState<"studio" | "services" | "team" | "contact">("studio");
  const [patchedIds, setPatchedIds] = useState<string[]>([SERVICES[0].id, SERVICES[1].id]);
  const [monitorSlug, setMonitorSlug] = useState<string>(PROJECTS[0].slug);
  const [phaseIdx, setPhaseIdx] = useState<number>(0);

  const togglePatch = (id: string) => {
    setPatchedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const aggregatedStack = useMemo(() => {
    const set = new Set<string>();
    for (const svc of SERVICES) {
      if (patchedIds.includes(svc.id)) {
        svc.stack.forEach((s) => set.add(s));
      }
    }
    return Array.from(set);
  }, [patchedIds]);

  const activeProject = PROJECTS.find((p) => p.slug === monitorSlug) || PROJECTS[0];

  const bg = isLight ? "bg-[#E8EAE6] text-[#171A18]" : "bg-[#141614] text-[#ECEEEB]";
  const panel = isLight
    ? "bg-[#F4F5F2] border-[#C5C9C1]"
    : "bg-[#1B1E1B] border-[#313631]";
  const inset = isLight ? "bg-[#DDE0DA] border-[#C5C9C1]" : "bg-[#101210] border-[#2B302B]";
  const muted = isLight ? "text-[#515852]" : "text-[#929A93]";
  const amber = isLight ? "#B86E00" : "#F5A623";

  const cliOutput = {
    studio: [
      "> TECHPARTNER_STUDIO v2026.1",
      "> TEAM_SIZE: 3 (Heer Mehta, Chintan Mankodia, Smit Parikh)",
      "> MODE: Concept -> Design -> Code -> Launch",
      `> TAGLINE: "${SITE_CONFIG.tagline}"`,
    ],
    services: SERVICES.map((s) => `> [${s.number}] ${s.title}`),
    team: TEAM_MEMBERS.map(
      (m) => `> [${m.index}] ${m.name.padEnd(18, " ")} :: ${m.nodeLabel}`
    ),
    contact: [
      `> GOOGLE_FORM: ${SITE_CONFIG.googleFormUrl}`,
      `> DIRECT_MAIL: ${SITE_CONFIG.businessEmail}`,
      "> STATUS: OPEN_FOR_NEW_PROJECTS",
    ],
  };

  return (
    <div
      data-preserve-dark={!isLight ? "true" : undefined}
      className={cn("min-h-screen pt-24 transition-colors duration-300", bg)}
      style={{
        backgroundImage: isLight
          ? "radial-gradient(rgba(23,26,24,0.08) 1px, transparent 1px)"
          : "radial-gradient(rgba(245,166,35,0.08) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    >
      {/* Hardware Instrument Hero */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-24 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className={cn("inline-flex items-center gap-2 rounded-md border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em]", panel)}>
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#F5A623]" />
            <span>OPT_04 // FORGE INSTRUMENT</span>
          </div>
          <div className={cn("inline-flex items-center gap-2 font-mono text-[10px] uppercase", muted)}>
            <Radio className="h-3.5 w-3.5 text-[#4FD1C5]" />
            <span>SYS_READY · 3 OPERATORS</span>
          </div>
        </div>

        <h1 className="font-display text-[clamp(2.5rem,5.8vw,5.1rem)] font-semibold leading-[1.0] tracking-[-0.04em]">
          Good ideas deserve{" "}
          <span style={{ color: amber }} className="font-mono font-medium">
            [extraordinary]
          </span>{" "}
          digital systems.
        </h1>

        <p className={cn("mt-6 max-w-2xl font-mono text-sm leading-relaxed sm:text-[15px]", muted)}>
          {SITE_CONFIG.positioning}
        </p>

        {/* Interactive CLI Console */}
        <div className={cn("mt-10 overflow-hidden rounded-xl border shadow-2xl", panel)}>
          <div className={cn("flex flex-wrap items-center justify-between gap-3 border-b px-4 py-2.5", inset)}>
            <div className="flex items-center gap-2 font-mono text-[11px]">
              <TerminalIcon className="h-3.5 w-3.5 text-[#F5A623]" />
              <span>techpartner-cli</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(["studio", "services", "team", "contact"] as const).map((tab) => (
                <motion.button
                  key={tab}
                  type="button"
                  whileTap={{ y: 2 }}
                  onClick={() => setCmdTab(tab)}
                  className={cn(
                    "rounded border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition cursor-pointer",
                    cmdTab === tab
                      ? "border-[#F5A623] bg-[#F5A623] text-[#141614] font-medium"
                      : cn(panel, muted, "hover:border-[#F5A623]/60")
                  )}
                >
                  ./{tab}
                </motion.button>
              ))}
            </div>
          </div>

          <div className={cn("p-5 font-mono text-xs leading-7 sm:p-6 sm:text-[13px]", isLight ? "bg-[#191C19] text-[#ECEEEB]" : "bg-[#0D0F0D] text-[#ECEEEB]")}>
            <AnimatePresence mode="wait">
              <motion.div
                key={cmdTab}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.18 }}
                className="space-y-1"
              >
                {cliOutput[cmdTab].map((line, i) => (
                  <div
                    key={line}
                    className={i === 0 ? "text-[#F5A623]" : "text-[#C5CDC6]"}
                  >
                    {line}
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Keycap Action Buttons */}
        <div className="mt-8 flex flex-wrap gap-3">
          <motion.div whileTap={{ y: 2 }}>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border-b-4 border-[#B8740D] bg-[#F5A623] px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#141614] transition hover:brightness-105"
            >
              <span>INITIATE_PROJECT</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>
          <motion.div whileTap={{ y: 2 }}>
            <Link
              href="/work"
              className={cn(
                "inline-flex items-center gap-2 rounded-lg border border-b-4 px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] transition hover:border-[#4FD1C5]",
                panel
              )}
            >
              <span>OPEN_WORK_ARCHIVE</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Interactive Patch-Bay Services Builder */}
      <section className={cn("border-y py-20", isLight ? "border-[#C5C9C1] bg-[#F4F5F2]/80" : "border-[#313631] bg-[#101210]/75")}>
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: amber }}>
                MODULE 01 // INTERACTIVE PATCH-BAY
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
                Toggle the modules you need.
              </h2>
            </div>
            <div className={cn("rounded-lg border px-4 py-2 font-mono text-[11px]", inset)}>
              <span className="text-[#4FD1C5]">{patchedIds.length}</span> / {SERVICES.length} ACTIVE
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((svc) => {
              const on = patchedIds.includes(svc.id);
              return (
                <motion.button
                  key={svc.id}
                  type="button"
                  whileTap={{ scale: 0.98, y: 2 }}
                  onClick={() => togglePatch(svc.id)}
                  className={cn(
                    "flex flex-col justify-between rounded-xl border p-4 text-left transition cursor-pointer",
                    on
                      ? isLight
                        ? "border-[#F5A623] bg-[#FFF8EB]"
                        : "border-[#F5A623]/80 bg-[#222019]"
                      : panel
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px]" style={{ color: amber }}>
                      CH_{svc.number}
                    </span>
                    <span
                      className={cn(
                        "flex h-5 w-5 items-center justify-center rounded-full border",
                        on
                          ? "border-[#F5A623] bg-[#F5A623] text-[#141614]"
                          : "border-current opacity-30"
                      )}
                    >
                      <Power className="h-2.5 w-2.5" />
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold leading-snug">
                    {svc.shortTitle}
                  </h3>
                  <p className={cn("mt-1.5 text-xs leading-relaxed", muted)}>
                    {svc.tagline}
                  </p>
                </motion.button>
              );
            })}

            {/* Live Readout Patch Module */}
            <div className={cn("flex flex-col justify-between rounded-xl border p-4", inset)}>
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase text-[#4FD1C5]">
                <Cpu className="h-3.5 w-3.5" />
                <span>Recommended Stack</span>
              </div>
              <div className="my-3 flex flex-wrap gap-1.5">
                {aggregatedStack.length === 0 ? (
                  <span className={cn("font-mono text-[11px]", muted)}>
                    Toggle any service module to preview its stack.
                  </span>
                ) : (
                  aggregatedStack.slice(0, 10).map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-[#4FD1C5]/15 px-2 py-0.5 font-mono text-[10px] text-[#4FD1C5]"
                    >
                      {tech}
                    </span>
                  ))
                )}
              </div>
              <Link
                href="/contact"
                className="font-mono text-[10px] uppercase tracking-[0.12em] underline underline-offset-4"
                style={{ color: amber }}
              >
                Scope this build →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Blueprint Schematic Work Monitor */}
      <section className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
        <div className="font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: amber }}>
          MODULE 02 // CONCEPT SCHEMATIC VIEWER
        </div>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
          Inspect demo builds on the rack.
        </h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Left selector rail */}
          <div className="flex flex-col gap-2.5 lg:col-span-4">
            {PROJECTS.map((proj) => {
              const active = proj.slug === monitorSlug;
              return (
                <motion.button
                  key={proj.slug}
                  type="button"
                  whileTap={{ x: 2 }}
                  onClick={() => setMonitorSlug(proj.slug)}
                  className={cn(
                    "flex items-center justify-between rounded-lg border px-4 py-3.5 text-left transition cursor-pointer",
                    active
                      ? isLight
                        ? "border-[#F5A623] bg-[#FFF8EB]"
                        : "border-[#F5A623] bg-[#222019]"
                      : cn(panel, "hover:border-[#4FD1C5]/60")
                  )}
                >
                  <div>
                    <div className="font-mono text-[10px]" style={{ color: active ? amber : "#4FD1C5" }}>
                      [{proj.index}] {proj.category}
                    </div>
                    <div className="mt-0.5 font-display text-lg font-semibold">
                      {proj.name}
                    </div>
                  </div>
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      active ? "bg-[#F5A623]" : "bg-current opacity-20"
                    )}
                  />
                </motion.button>
              );
            })}
          </div>

          {/* Right live monitor */}
          <div className={cn("overflow-hidden rounded-xl border p-4 lg:col-span-8", panel)}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.slug}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="overflow-hidden rounded-lg border border-[#313631]">
                  <ProjectPreview slug={activeProject.slug} />
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className={cn("text-sm", muted)}>
                      {activeProject.shortDescription}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[10px]">
                      {activeProject.stack.map((t) => (
                        <span
                          key={t}
                          className={cn("rounded border px-2 py-0.5", inset)}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Link
                    href={`/work/${activeProject.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5A623] px-4 py-2 font-mono text-[11px] font-medium text-[#141614]"
                  >
                    <span>OPEN SPEC</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Hardware Stepper Process */}
      <section className={cn("border-y py-20", isLight ? "border-[#C5C9C1] bg-[#F4F5F2]/80" : "border-[#313631] bg-[#101210]/75")}>
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#4FD1C5]">
                MODULE 03 // EXECUTION PIPELINE
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
                01 → 04 Step Sequence
              </h2>
            </div>
            <div className="flex gap-2">
              {PROCESS_STEPS.map((s, i) => (
                <button
                  key={s.number}
                  type="button"
                  onClick={() => setPhaseIdx(i)}
                  className={cn(
                    "rounded-md border px-3 py-1.5 font-mono text-[11px] transition cursor-pointer",
                    phaseIdx === i
                      ? "border-[#F5A623] bg-[#F5A623] text-[#141614] font-medium"
                      : panel
                  )}
                >
                  P{s.number}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {PROCESS_STEPS.map((step, i) => {
              const active = i === phaseIdx;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setPhaseIdx(i)}
                  className={cn(
                    "rounded-xl border p-5 text-left transition cursor-pointer",
                    active ? "border-[#F5A623]" : panel
                  )}
                >
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span style={{ color: active ? amber : "#4FD1C5" }}>
                      PHASE_{step.number}
                    </span>
                    <span className={muted}>{step.duration}</span>
                  </div>
                  <div className="mt-3 font-display text-xl font-semibold">
                    {step.title}
                  </div>
                  <p className={cn("mt-2 text-xs leading-relaxed", muted)}>
                    {step.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Studio ID-Badge Team Rack */}
      <section className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
        <div className="font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: amber }}>
          MODULE 04 // OPERATOR ACCESS PASSES
        </div>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
          Three builders on deck.
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TEAM_MEMBERS.map((member) => (
            <motion.div
              key={member.id}
              whileHover={{ rotate: -0.8, y: -6 }}
              className={cn("relative overflow-hidden rounded-xl border p-6 shadow-lg", panel)}
            >
              {/* Punch-hole lanyard notch */}
              <div
                aria-hidden="true"
                className={cn("mx-auto mb-5 h-2.5 w-14 rounded-full border", inset)}
              />
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span style={{ color: amber }}>ID // TP-{member.index}</span>
                <span className="text-[#4FD1C5]">{member.nodeLabel}</span>
              </div>
              <div className="mt-4 flex items-center gap-4">
                <div className={cn("flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border font-mono text-lg font-medium", inset)} style={{ color: amber }}>
                  {member.monogram}
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold">
                    {member.name}
                  </h3>
                  <p className={cn("font-mono text-[10px]", muted)}>
                    {member.role.replace(" [Editable]", "")}
                  </p>
                </div>
              </div>
              <p className={cn("mt-4 text-xs leading-relaxed", muted)}>
                {member.bio}
              </p>
              {/* Decorative barcode strip */}
              <div className="mt-6 flex items-end justify-between border-t border-dashed border-current/20 pt-4">
                <div className="flex h-6 items-end gap-[3px] opacity-40" aria-hidden="true">
                  {[2, 4, 1, 3, 2, 1, 4, 2, 3, 1, 2, 4, 1, 2].map((w, idx) => (
                    <span
                      key={idx}
                      className="h-full bg-current"
                      style={{ width: `${w}px` }}
                    />
                  ))}
                </div>
                <span className="font-mono text-[9px] opacity-50">
                  TECHPARTNER.STUDIO
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Closing Terminal CTA */}
        <div className={cn("mt-20 rounded-xl border p-8 sm:p-12", panel)}>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4FD1C5]">
                $ ready --to-build
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">
                Have something exciting in mind?
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border-b-4 border-[#B8740D] bg-[#F5A623] px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#141614]"
            >
              <span>Start Transmission</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
