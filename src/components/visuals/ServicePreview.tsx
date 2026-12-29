"use client";

import { motion } from "framer-motion";
import {
  Bot,
  Check,
  Code2,
  Cpu,
  Layers,
  MousePointer2,
  ShoppingCart,
  Sparkles,
  Workflow,
} from "lucide-react";
import type { ServicePreviewKey } from "@/data/services";
import { cn } from "@/lib/utils";

interface ServicePreviewProps {
  type: ServicePreviewKey;
  compact?: boolean;
  className?: string;
}

export function ServicePreview({ type, compact = false, className }: ServicePreviewProps) {
  return (
    <div
      data-preserve-dark="true"
      className={cn(
        "relative w-full overflow-hidden rounded-xl border border-[#303038] bg-[#121217] select-none",
        compact ? "h-36" : "h-64 sm:h-72",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 blueprint-dots opacity-35" />

      {type === "websites" && (
        <div className="relative flex h-full w-full flex-col justify-between p-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-[#A5F36B]" />
            </div>
            <span className="font-mono text-[9px] text-[#6f6f79]">responsive.tsx</span>
          </div>
          <div className="my-auto grid grid-cols-12 items-center gap-3 py-2">
            <div className="col-span-7 space-y-2">
              <div className="h-2.5 w-16 rounded-full bg-[#A5F36B]/80" />
              <div className="h-4 w-full rounded bg-[#F2F0EA]/90" />
              <div className="h-4 w-4/5 rounded bg-[#F2F0EA]/55" />
              <div className="h-2 w-2/3 rounded bg-white/15" />
            </div>
            <div className="col-span-5 h-full min-h-[68px] rounded-lg border border-[#A5F36B]/30 bg-gradient-to-br from-[#A5F36B]/15 to-transparent p-2.5">
              <Code2 className="h-4 w-4 text-[#A5F36B]" />
              <div className="mt-4 space-y-1">
                <div className="h-1 w-full rounded bg-white/20" />
                <div className="h-1 w-2/3 rounded bg-white/10" />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-[9px] text-[#A3A3AD]">
            <span>Desktop · Tablet · Mobile</span>
            <span className="text-[#A5F36B]">SEO Ready</span>
          </div>
        </div>
      )}

      {type === "webapps" && (
        <div className="relative flex h-full w-full gap-2.5 p-4">
          <div className="flex w-12 flex-col items-center gap-2 rounded-lg border border-white/10 bg-[#18181F] py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#A5F36B]" />
            <span className="h-1.5 w-5 rounded-full bg-white/15" />
            <span className="h-1.5 w-5 rounded-full bg-white/15" />
            <span className="h-1.5 w-5 rounded-full bg-white/15" />
          </div>
          <div className="flex flex-1 flex-col justify-between gap-2">
            <div className="grid grid-cols-3 gap-2">
              {["API", "Auth", "DB"].map((tag, i) => (
                <div
                  key={tag}
                  className="rounded-lg border border-white/10 bg-[#18181F] px-2.5 py-2"
                >
                  <div className="font-mono text-[8px] text-[#6f6f79]">{tag}</div>
                  <div
                    className={cn(
                      "mt-1 font-mono text-[10px]",
                      i === 0 ? "text-[#A5F36B]" : "text-[#F2F0EA]"
                    )}
                  >
                    Live
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-1 items-end gap-1.5 rounded-lg border border-white/10 bg-[#18181F] p-3">
              {[34, 58, 42, 76, 62, 88, 70, 94].map((h, i) => (
                <motion.span
                  key={i}
                  initial={{ scaleY: 0.4 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04, duration: 0.5 }}
                  className="flex-1 origin-bottom rounded-t-sm"
                  style={{
                    height: `${h}%`,
                    backgroundColor: i === 7 ? "#A5F36B" : "rgba(242,240,234,0.18)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {type === "crm" && (
        <div className="relative flex h-full w-full flex-col justify-between p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#6BE7F3]">
              Pipeline Flow
            </span>
            <span className="rounded-full bg-[#6BE7F3]/10 px-2 py-0.5 font-mono text-[8px] text-[#6BE7F3]">
              Synced
            </span>
          </div>
          <div className="space-y-2 py-2">
            {[
              { stage: "Inbound Lead", w: "86%", c: "#6BE7F3" },
              { stage: "Qualified Opportunity", w: "64%", c: "#A5F36B" },
              { stage: "Proposal Sent", w: "44%", c: "#F3C66B" },
            ].map((row) => (
              <div
                key={row.stage}
                className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#18181F] px-3 py-2"
              >
                <span className="truncate text-[10px] text-[#F2F0EA]">{row.stage}</span>
                <div className="h-1.5 w-20 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full"
                    style={{ width: row.w, backgroundColor: row.c }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="font-mono text-[9px] text-[#6f6f79]">
            Contacts · Deals · Reminders
          </div>
        </div>
      )}

      {type === "interactive" && (
        <div className="relative flex h-full w-full items-center justify-center p-4">
          <motion.div
            animate={{ rotate: [0, 8, -6, 0], scale: [1, 1.04, 0.98, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-[#C59BFF]/50 bg-[#C59BFF]/10 backdrop-blur-sm sm:h-28 sm:w-28"
          >
            <Sparkles className="h-6 w-6 text-[#C59BFF]" />
            <motion.div
              animate={{ x: [0, 14, -8, 0], y: [0, -10, 8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 -bottom-3 flex items-center gap-1 rounded-full border border-[#A5F36B]/50 bg-[#101014] px-2 py-1 font-mono text-[9px] text-[#A5F36B]"
            >
              <MousePointer2 className="h-2.5 w-2.5" />
              <span>60fps</span>
            </motion.div>
          </motion.div>
          <span className="absolute bottom-3 left-4 font-mono text-[9px] text-[#A3A3AD]">
            GSAP · ScrollTrigger · Spring
          </span>
        </div>
      )}

      {type === "ecommerce" && (
        <div className="relative flex h-full w-full flex-col justify-between p-4">
          <div className="grid flex-1 grid-cols-2 gap-3">
            <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#1B1915] p-3">
              <div className="h-10 w-10 rounded-full border border-[#F3C66B]/40 bg-[#F3C66B]/15" />
              <div>
                <div className="h-2 w-14 rounded bg-[#F2F0EA]/70" />
                <div className="mt-1 font-mono text-[9px] text-[#F3C66B]">In Stock</div>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#18181F] p-3">
              <div className="flex items-center justify-between text-[#F2F0EA]">
                <ShoppingCart className="h-3.5 w-3.5 text-[#A5F36B]" />
                <span className="font-mono text-[9px] text-[#A5F36B]">Cart (2)</span>
              </div>
              <div className="space-y-1.5">
                <div className="h-1.5 w-full rounded bg-white/15" />
                <div className="rounded-full bg-[#A5F36B] py-1 text-center font-mono text-[9px] font-medium text-[#0B0B0E]">
                  Checkout
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {type === "ai" && (
        <div className="relative flex h-full w-full flex-col justify-between p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-[#A5F36B]">
              <Bot className="h-3 w-3" />
              <span>Automation Graph</span>
            </span>
            <Cpu className="h-3.5 w-3.5 text-[#6f6f79]" />
          </div>
          <div className="my-auto flex items-center justify-between gap-2">
            {["Trigger", "Agent", "Action"].map((node, i) => (
              <div key={node} className="flex flex-1 items-center gap-2">
                <div className="w-full rounded-lg border border-white/10 bg-[#18181F] px-2 py-3 text-center">
                  <Workflow className="mx-auto mb-1 h-3.5 w-3.5 text-[#A5F36B]" />
                  <div className="font-mono text-[9px] text-[#F2F0EA]">{node}</div>
                </div>
                {i < 2 && <span className="h-px w-3 shrink-0 bg-[#A5F36B]/60" />}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[9px] text-[#A3A3AD]">
            <Check className="h-3 w-3 text-[#A5F36B]" />
            <span>Human-in-the-loop ready</span>
          </div>
        </div>
      )}

      {type === "branding" && (
        <div className="relative flex h-full w-full flex-col justify-between p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-[#F2F0EA]">
              <Layers className="h-3 w-3 text-[#A5F36B]" />
              <span>Token System</span>
            </span>
            <span className="font-mono text-[9px] text-[#6f6f79]">v1.0</span>
          </div>
          <div className="flex items-center gap-2 py-2">
            <span className="h-10 flex-1 rounded-lg border border-white/15 bg-[#101014]" />
            <span className="h-10 flex-1 rounded-lg border border-white/15 bg-[#1C1C22]" />
            <span className="h-10 flex-1 rounded-lg bg-[#A5F36B]" />
            <span className="h-10 flex-1 rounded-lg bg-[#F2F0EA]" />
          </div>
          <div className="flex items-baseline justify-between border-t border-white/10 pt-2">
            <span className="font-display text-lg font-semibold tracking-tight text-[#F2F0EA]">
              Aa
            </span>
            <span className="font-serif text-lg italic text-[#A5F36B]">Instrument</span>
            <span className="font-mono text-[10px] text-[#A3A3AD]">01 · MONO</span>
          </div>
        </div>
      )}
    </div>
  );
}
