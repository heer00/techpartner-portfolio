"use client";

import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Globe,
  Layers,
  ShoppingBag,
  Sparkles,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectPreviewProps {
  slug: string;
  compact?: boolean;
  className?: string;
}

export function ProjectPreview({ slug, compact = false, className }: ProjectPreviewProps) {
  return (
    <div
      data-preserve-dark="true"
      className={cn(
        "relative w-full overflow-hidden bg-[#131318] select-none",
        compact ? "aspect-[16/10]" : "aspect-[16/10] sm:aspect-[16/9]",
        className
      )}
    >
      {slug === "nexora" && <NexoraMock />}
      {slug === "flowdesk" && <FlowDeskMock />}
      {slug === "aura-commerce" && <AuraMock />}
      {slug === "lumio" && <LumioMock />}
      {slug === "taskpilot" && <TaskPilotMock />}

      {/* Subtle corner demo badge */}
      <div className="pointer-events-none absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#0B0B0E]/80 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#F2F0EA]/80 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-[#A5F36B]" />
        <span>Demo Concept</span>
      </div>
    </div>
  );
}

/* 01: NEXORA — Editorial Corporate Architecture */
function NexoraMock() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#141713] p-5 sm:p-7">
      {/* Architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(165,243,107,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(165,243,107,0.08) 1px, transparent 1px)",
          backgroundSize: "42px 42px",
        }}
      />
      <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-[#A5F36B]/14 blur-3xl" />

      {/* Mini browser top bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Globe className="h-3.5 w-3.5 text-[#A5F36B]" />
          <span className="font-display text-xs font-semibold tracking-tight text-[#F2F0EA]">
            NEXORA<span className="text-[#A5F36B]">.</span>
          </span>
        </div>
        <div className="hidden items-center gap-4 font-mono text-[9px] text-[#A3A3AD] sm:flex">
          <span>Strategy</span>
          <span>Systems</span>
          <span>About</span>
          <span className="rounded-full bg-[#A5F36B] px-2.5 py-0.5 font-medium text-[#0B0B0E]">
            Inquire
          </span>
        </div>
      </div>

      {/* Hero split inside mockup */}
      <div className="relative z-10 grid flex-1 grid-cols-12 items-end gap-4 pt-5">
        <div className="col-span-7 flex flex-col justify-center space-y-3">
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#A5F36B]">
            Advisory & Digital
          </span>
          <div className="font-display text-xl leading-[1.02] font-semibold tracking-[-0.03em] text-[#F2F0EA] sm:text-3xl">
            Built for{" "}
            <span className="font-serif font-normal italic text-[#A5F36B]">
              decisive
            </span>{" "}
            growth.
          </div>
          <div className="flex gap-2 pt-1">
            <span className="h-1.5 w-14 rounded-full bg-[#F2F0EA]/25" />
            <span className="h-1.5 w-8 rounded-full bg-[#F2F0EA]/12" />
          </div>
        </div>

        <div className="col-span-5 flex flex-col gap-2">
          {[
            { label: "Identity", val: "01" },
            { label: "Platforms", val: "02" },
            { label: "Scale", val: "03" },
          ].map((row, i) => (
            <motion.div
              key={row.label}
              initial={{ opacity: 0.7, x: 0 }}
              whileHover={{ x: -4 }}
              className="flex items-center justify-between rounded-lg border border-white/10 bg-[#1B1F1A]/90 px-3 py-2 backdrop-blur-sm"
              style={{ transitionDelay: `${i * 30}ms` }}
            >
              <span className="text-[10px] font-medium text-[#F2F0EA]">{row.label}</span>
              <span className="font-mono text-[9px] text-[#A5F36B]">{row.val}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 02: FLOWDESK — Dark CRM Pipeline Interface */
function FlowDeskMock() {
  const columns = [
    {
      title: "Qualified",
      count: 4,
      color: "#6BE7F3",
      cards: ["Northwind Supply", "Kestrel Studio"],
    },
    {
      title: "Proposal",
      count: 3,
      color: "#A5F36B",
      cards: ["Harbor Logistics", "Sora Health"],
    },
    {
      title: "Active",
      count: 5,
      color: "#F3C66B",
      cards: ["Meridian Labs"],
    },
  ];

  return (
    <div className="relative flex h-full w-full flex-col bg-[#0F1418] p-4 sm:p-6">
      <div className="pointer-events-none absolute -top-12 left-10 h-44 w-44 rounded-full bg-[#6BE7F3]/12 blur-3xl" />

      {/* Top CRM chrome */}
      <div className="relative z-10 mb-4 flex items-center justify-between rounded-xl border border-white/10 bg-[#151C22]/90 px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#6BE7F3]/15 text-[#6BE7F3]">
            <Users className="h-3 w-3" />
          </span>
          <span className="font-display text-xs font-semibold text-[#F2F0EA]">
            FlowDesk
          </span>
          <span className="hidden rounded bg-white/5 px-1.5 py-0.5 font-mono text-[8px] text-[#A3A3AD] sm:inline">
            Pipeline · Sample
          </span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[9px] text-[#6BE7F3]">
          <Activity className="h-3 w-3" />
          <span>12 Leads</span>
        </div>
      </div>

      {/* Kanban lanes */}
      <div className="relative z-10 grid flex-1 grid-cols-3 gap-2.5">
        {columns.map((col) => (
          <div
            key={col.title}
            className="flex flex-col rounded-xl border border-white/[0.07] bg-[#141A20]/80 p-2.5"
          >
            <div className="mb-2.5 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: col.color }}
                />
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#F2F0EA]/85">
                  {col.title}
                </span>
              </div>
              <span className="font-mono text-[9px] text-[#6f6f79]">{col.count}</span>
            </div>
            <div className="flex flex-col gap-2">
              {col.cards.map((name) => (
                <div
                  key={name}
                  className="rounded-lg border border-white/[0.08] bg-[#1B232B] p-2 transition group-hover:border-[#6BE7F3]/30"
                >
                  <div className="truncate text-[10px] font-medium text-[#F2F0EA]">
                    {name}
                  </div>
                  <div className="mt-1.5 flex items-center justify-between">
                    <span className="h-1 w-9 rounded-full bg-white/15" />
                    <span
                      className="h-2 w-2 rounded-full opacity-70"
                      style={{ backgroundColor: col.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 03: AURA COMMERCE — Editorial Retail Gallery */
function AuraMock() {
  return (
    <div className="relative flex h-full w-full flex-col bg-[#1A1612] p-5 sm:p-6">
      <div className="pointer-events-none absolute -top-10 right-8 h-48 w-48 rounded-full bg-[#F3C66B]/14 blur-3xl" />

      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-2.5">
        <span className="font-serif text-base italic tracking-wide text-[#F2F0EA]">
          Aura.
        </span>
        <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-wider text-[#A3A3AD]">
          <span className="hidden sm:inline">Objects</span>
          <span className="hidden sm:inline">Archive</span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#F3C66B]/40 bg-[#F3C66B]/10 px-2 py-0.5 text-[#F3C66B]">
            <ShoppingBag className="h-2.5 w-2.5" />
            <span>2</span>
          </span>
        </div>
      </div>

      <div className="relative z-10 grid flex-1 grid-cols-12 gap-3.5 pt-4">
        {/* Product hero tile */}
        <div className="col-span-7 flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#2B241C] to-[#171410] p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#F3C66B]">
              Edition 04
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#F2F0EA]/60" />
          </div>
          {/* Sculptural abstract product vessel SVG */}
          <div className="my-2 flex flex-1 items-center justify-center">
            <div className="relative h-20 w-20 rounded-full border border-[#F3C66B]/30 bg-gradient-to-tr from-[#3d3020] via-[#F3C66B]/30 to-[#F2F0EA]/10 shadow-inner sm:h-24 sm:w-24">
              <div className="absolute inset-3 rounded-full border border-white/15 bg-[#1a1612]/50 backdrop-blur-sm" />
            </div>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <div className="font-serif text-sm italic text-[#F2F0EA]">
                Ceramic Vessel Lamp
              </div>
              <div className="font-mono text-[9px] text-[#A3A3AD]">Warm Brass · Matte</div>
            </div>
            <span className="font-mono text-[10px] text-[#F3C66B]">$240*</span>
          </div>
        </div>

        {/* Swatches & mini bag */}
        <div className="col-span-5 flex flex-col justify-between gap-2.5">
          <div className="rounded-xl border border-white/10 bg-[#211C17] p-3">
            <div className="mb-2 font-mono text-[8px] uppercase tracking-wider text-[#A3A3AD]">
              Finish
            </div>
            <div className="flex items-center gap-2">
              <span className="h-4 w-4 rounded-full bg-[#F3C66B] ring-2 ring-[#F2F0EA]/70 ring-offset-2 ring-offset-[#211C17]" />
              <span className="h-4 w-4 rounded-full bg-[#D8D2C5]/80" />
              <span className="h-4 w-4 rounded-full bg-[#4A433D]" />
            </div>
          </div>
          <div className="flex-1 rounded-xl border border-white/10 bg-[#211C17] p-3 flex flex-col justify-between">
            <div className="font-mono text-[8px] uppercase tracking-wider text-[#A3A3AD]">
              Quick Bag
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-white/15" />
              <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
            </div>
            <div className="rounded-full bg-[#F2F0EA] py-1.5 text-center font-mono text-[9px] font-medium text-[#1A1612]">
              Checkout →
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 04: LUMIO — Optical Motion & Interactive Experience */
function LumioMock() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#120E19] p-6">
      {/* Concentric animated rings */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {[120, 200, 290, 380].map((size, i) => (
          <motion.div
            key={size}
            animate={{ scale: [1, 1.05, 1], opacity: [0.22 - i * 0.03, 0.42 - i * 0.05, 0.22 - i * 0.03] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
            className="absolute rounded-full border border-[#C59BFF]/40"
            style={{ width: size, height: size }}
          />
        ))}
        <div className="h-32 w-32 rounded-full bg-[#C59BFF]/30 blur-3xl" />
      </div>

      <div className="relative z-10 flex h-full w-full flex-col justify-between">
        <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-[#C59BFF]/90">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3 w-3" />
            <span>Lumio</span>
          </span>
          <span className="text-[#A3A3AD]">Motion Study · 60fps</span>
        </div>

        <div className="my-auto text-center">
          <div className="font-display text-4xl font-semibold tracking-[-0.05em] text-[#F2F0EA] sm:text-6xl">
            Lumi<span className="font-serif font-normal italic text-[#C59BFF]">o</span>
          </div>
          <div className="mt-2 font-mono text-[9px] uppercase tracking-[0.22em] text-[#A3A3AD]">
            Scroll · Refract · Experience
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((bar) => (
              <span
                key={bar}
                className="h-1 rounded-full bg-[#C59BFF]"
                style={{ width: bar === 2 ? 22 : 6, opacity: bar === 2 ? 1 : 0.35 }}
              />
            ))}
          </div>
          <span className="rounded-full border border-[#C59BFF]/40 bg-[#C59BFF]/10 px-2.5 py-0.5 font-mono text-[9px] text-[#F2F0EA]">
            Interactive Scene
          </span>
        </div>
      </div>
    </div>
  );
}

/* 05: TASKPILOT — Focused Business Productivity App */
function TaskPilotMock() {
  const rows = [
    { task: "Finalize Q2 API schema", status: "Done", done: true, pct: "100%" },
    { task: "Client onboarding flow", status: "Review", done: false, pct: "78%" },
    { task: "Automated billing webhook", status: "Active", done: false, pct: "45%" },
  ];

  return (
    <div className="relative flex h-full w-full flex-col bg-[#0F1713] p-5 sm:p-6">
      <div className="pointer-events-none absolute -bottom-10 left-1/3 h-40 w-40 rounded-full bg-[#6BF3A8]/12 blur-3xl" />

      <div className="relative z-10 mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#6BF3A8]/15 text-[#6BF3A8]">
            <Layers className="h-3.5 w-3.5" />
          </span>
          <div>
            <div className="font-display text-xs font-semibold text-[#F2F0EA]">
              TaskPilot
            </div>
            <div className="font-mono text-[8px] text-[#A3A3AD]">
              Sprint Workspace · Sample
            </div>
          </div>
        </div>
        <span className="rounded-full border border-[#6BF3A8]/30 bg-[#6BF3A8]/10 px-2.5 py-0.5 font-mono text-[9px] text-[#6BF3A8]">
          3 Active
        </span>
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-center gap-2.5">
        {rows.map((row) => (
          <div
            key={row.task}
            className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#15201A]/90 px-3.5 py-2.5"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              {row.done ? (
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#6BF3A8]" />
              ) : (
                <Circle className="h-3.5 w-3.5 shrink-0 text-[#A3A3AD]" />
              )}
              <span className="truncate text-[11px] font-medium text-[#F2F0EA]">
                {row.task}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <div className="hidden h-1.5 w-16 overflow-hidden rounded-full bg-white/10 sm:block">
                <div
                  className="h-full rounded-full bg-[#6BF3A8]"
                  style={{ width: row.pct }}
                />
              </div>
              <span className="font-mono text-[9px] text-[#6BF3A8]">{row.pct}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
