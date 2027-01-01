"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { LayoutGrid, Palette, X } from "lucide-react";
import { DESIGN_CONCEPTS } from "@/data/concepts";
import { cn } from "@/lib/utils";

/**
 * Unobtrusive floating concept dock allowing instant comparison across all
 * TechPartner design directions and live external previews.
 */
export function ConceptSwitcher() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const activeConcept =
    DESIGN_CONCEPTS.find((c) =>
      c.href === "/"
        ? !pathname.startsWith("/option-") &&
          pathname !== "/concepts" &&
          pathname !== "/semi-final"
        : pathname.startsWith(c.href)
    ) || DESIGN_CONCEPTS[0];

  return (
    <div
      data-preserve-dark="true"
      className="fixed right-4 bottom-4 z-[95] flex flex-col items-end gap-2 sm:right-6 sm:bottom-6"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-72 overflow-hidden rounded-2xl border border-[#303038] bg-[#101014]/95 p-2 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center justify-between px-2.5 py-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A3A3AD]">
                Design Directions
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close design switcher"
                className="rounded-md p-1 text-[#A3A3AD] transition hover:bg-white/10 hover:text-[#F2F0EA] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="max-h-[58vh] space-y-1 overflow-y-auto pr-0.5" data-lenis-prevent>
              {DESIGN_CONCEPTS.map((concept) => {
                const isActive =
                  pathname === "/concepts"
                    ? false
                    : concept.id === activeConcept.id;
                return (
                  <Link
                    key={concept.id}
                    href={concept.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-2.5 py-2 transition",
                      isActive
                        ? "border border-[#A5F36B]/50 bg-[#1C1C22] text-[#F2F0EA]"
                        : "border border-transparent text-[#A3A3AD] hover:bg-[#191920] hover:text-[#F2F0EA]"
                    )}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-[#A5F36B]">
                          {concept.number}
                        </span>
                        <span className="truncate font-display text-sm font-medium text-[#F2F0EA]">
                          {concept.name}
                        </span>
                      </div>
                      <div className="truncate pl-6 font-mono text-[9px] text-[#6f6f79]">
                        {concept.motionStyle}
                      </div>
                    </div>
                    <div className="ml-2 flex shrink-0 -space-x-1">
                      {concept.palette.slice(0, 3).map((hex) => (
                        <span
                          key={hex}
                          className="h-3 w-3 rounded-full border border-black/40"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="mt-1.5 border-t border-[#303038] pt-1.5">
              <Link
                href="/concepts"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#A5F36B] transition hover:bg-[#1C1C22]"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>Compare All Options</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Switch between TechPartner design concepts and Semi-Final"
        className="group inline-flex items-center gap-2.5 rounded-full border border-[#303038] bg-[#101014]/92 px-3.5 py-2 text-xs text-[#F2F0EA] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl transition hover:border-[#A5F36B]/60 cursor-pointer"
      >
        <Palette className="h-3.5 w-3.5 text-[#A5F36B]" />
        <span className="font-mono text-[11px] uppercase tracking-[0.1em]">
          {pathname === "/concepts"
            ? "All Options"
            : activeConcept.number === "SF"
              ? `Semi-Final · ${activeConcept.name}`
              : `Opt ${activeConcept.number} · ${activeConcept.name}`}
        </span>
      </button>
    </div>
  );
}
