"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
  once = true,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: "some" }}
      transition={{ duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionEyebrowProps {
  index?: string;
  label: string;
  className?: string;
}

export function SectionEyebrow({ index, label, className }: SectionEyebrowProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3A3AD]",
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#A5F36B]" aria-hidden="true" />
      {index && <span className="text-[#A5F36B]">{index}</span>}
      <span>{label}</span>
    </div>
  );
}

interface MaskedHeadlineProps {
  lines: ReactNode[];
  className?: string;
  delay?: number;
}

export function MaskedHeadline({ lines, className, delay = 0 }: MaskedHeadlineProps) {
  return (
    <span className={cn("block", className)}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className="block"
            initial={{ y: "105%", opacity: 0.01 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.72,
              delay: delay + i * 0.085,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
