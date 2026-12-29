"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Code2, Layers, Sparkles, Terminal } from "lucide-react";

/**
 * Interactive layered Hero stage combining nadhir.dev's hardware precision
 * with floating animated dashboard components.
 */
export function HeroStage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), {
    stiffness: 180,
    damping: 22,
  });
  const layerShiftX = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), {
    stiffness: 140,
    damping: 20,
  });
  const layerShiftY = useSpring(useTransform(my, [-0.5, 0.5], [-8, 8]), {
    stiffness: 140,
    damping: 20,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = containerRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative mx-auto w-full max-w-[540px] py-6 [perspective:1200px]"
    >
      {/* Subtle lime ambient backglow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A5F36B]/10 blur-[90px]"
      />

      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        {/* Main Studio Console Card */}
        <div
          data-preserve-dark="true"
          className="panel-tactile relative overflow-hidden rounded-2xl p-5 sm:p-6"
        >
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
            <div className="flex items-center gap-2">
              <Terminal className="h-3.5 w-3.5 text-[#A5F36B]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F2F0EA]">
                studio.console
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#A5F36B]/30 bg-[#A5F36B]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#A5F36B]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A5F36B] opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#A5F36B]" />
              </span>
              <span>3 Minds Synced</span>
            </div>
          </div>

          {/* Interactive capability matrix */}
          <div className="mt-5 grid grid-cols-3 gap-2.5">
            {[
              { role: "01 · Design", label: "Brand & UI", accent: "#A5F36B" },
              { role: "02 · Build", label: "Web & Motion", accent: "#6BE7F3" },
              { role: "03 · Scale", label: "APIs & AI", accent: "#F3C66B" },
            ].map((node) => (
              <div
                key={node.role}
                className="rounded-xl border border-white/[0.07] bg-[#121217]/90 p-3 transition hover:border-white/20"
              >
                <span
                  className="mb-2 block h-1.5 w-6 rounded-full"
                  style={{ backgroundColor: node.accent }}
                />
                <div className="font-mono text-[9px] text-[#6f6f79]">{node.role}</div>
                <div className="mt-0.5 font-display text-xs font-medium text-[#F2F0EA]">
                  {node.label}
                </div>
              </div>
            ))}
          </div>

          {/* Animated workflow bars */}
          <div className="mt-5 rounded-xl border border-white/[0.07] bg-[#121217]/80 p-4">
            <div className="mb-3 flex items-center justify-between font-mono text-[10px] text-[#A3A3AD]">
              <span>DELIVERY CADENCE · SAMPLE</span>
              <span className="text-[#A5F36B]">01 → 04</span>
            </div>
            <div className="flex h-20 items-end gap-2">
              {[38, 52, 64, 48, 74, 86, 68, 92, 82, 100].map((height, idx) => (
                <motion.div
                  key={idx}
                  initial={{ scaleY: 0.2, opacity: 0.4 }}
                  animate={{ scaleY: 1, opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.45 + idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex-1 origin-bottom rounded-t-sm"
                  style={{
                    height: `${height}%`,
                    background:
                      idx >= 8
                        ? "linear-gradient(180deg, #A5F36B 0%, rgba(165,243,107,0.35) 100%)"
                        : "linear-gradient(180deg, rgba(242,240,234,0.32) 0%, rgba(242,240,234,0.06) 100%)",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Bottom live status strip */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-1 font-mono text-[10px] text-[#A3A3AD]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#A5F36B]" />
              <span>Concept → Design → Code → Launch</span>
            </span>
            <span className="text-[#6f6f79]">UI PREVIEW</span>
          </div>
        </div>

        {/* Floating Satellite Card — Top Right */}
        <motion.div
          style={{ x: layerShiftX, y: layerShiftY, transform: "translateZ(36px)" }}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-5 -right-2 hidden rounded-xl border border-[#303038] bg-[#16161D]/95 px-3.5 py-2.5 shadow-2xl backdrop-blur-md sm:-right-6 sm:block"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#A5F36B]/15 text-[#A5F36B]">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <div>
              <div className="font-mono text-[9px] uppercase tracking-wider text-[#6f6f79]">
                Interaction
              </div>
              <div className="text-xs font-medium text-[#F2F0EA]">Motion-Crafted UI</div>
            </div>
          </div>
        </motion.div>

        {/* Floating Satellite Card — Bottom Left */}
        <motion.div
          style={{
            x: useTransform(layerShiftX, (v) => v * -0.7),
            y: useTransform(layerShiftY, (v) => v * -0.7),
            transform: "translateZ(42px)",
          }}
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-5 -left-2 hidden items-center gap-2.5 rounded-xl border border-[#303038] bg-[#16161D]/95 px-3.5 py-2.5 shadow-2xl backdrop-blur-md sm:-left-6 sm:flex"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#6BE7F3]/15 text-[#6BE7F3]">
            <Code2 className="h-3.5 w-3.5" />
          </span>
          <div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-[#6f6f79]">
              Architecture
            </div>
            <div className="text-xs font-medium text-[#F2F0EA]">Next.js · FastAPI</div>
          </div>
          <ArrowUpRight className="ml-1 h-3.5 w-3.5 text-[#A5F36B]" />
        </motion.div>

        {/* Minimal stack badge bottom right */}
        <div className="mt-3 flex justify-end sm:hidden">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#303038] bg-[#15151A] px-3 py-1 font-mono text-[10px] text-[#A3A3AD]">
            <Layers className="h-3 w-3 text-[#A5F36B]" />
            <span>Interactive studio interface preview</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
