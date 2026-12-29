"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Command, Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { TechPartnerLogo } from "@/components/ui/TechPartnerLogo";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

export function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const mobileOpen = mobileMenuPath === pathname;
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[90] flex justify-center px-4 pt-4 sm:px-6 sm:pt-5">
        <nav
          aria-label="Primary navigation"
          className={cn(
            "flex w-full max-w-6xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-300 sm:px-4",
            scrolled
              ? "border-[#303038] bg-[#101014]/85 shadow-[0_14px_40px_-16px_rgba(0,0,0,0.85)] backdrop-blur-xl"
              : "border-[#303038]/70 bg-[#101014]/60 backdrop-blur-md"
          )}
        >
          <Link
            href="/"
            className="flex shrink-0 items-center rounded-full pl-1 pr-2 py-0.5 transition hover:opacity-90"
            aria-label="TechPartner Home"
          >
            <TechPartnerLogo compact />
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 md:flex">
            {SITE_CONFIG.nav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-[13px] transition-colors",
                    active
                      ? "text-[#F2F0EA]"
                      : "text-[#A3A3AD] hover:text-[#F2F0EA]"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full border border-[#303038] bg-[#1C1C22]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open quick jump command palette"
              className="hidden items-center gap-1.5 rounded-full border border-[#303038] bg-[#15151A] px-2.5 py-1.5 font-mono text-[11px] text-[#A3A3AD] transition hover:border-[#A5F36B]/50 hover:text-[#F2F0EA] lg:inline-flex"
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>

            <Link
              href="/contact"
              className="hidden items-center gap-1.5 rounded-full bg-[#A5F36B] px-4 py-1.5 text-[13px] font-medium text-[#0B0B0E] transition hover:bg-[#b8fa85] sm:inline-flex"
              data-cursor="LET'S GO"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuPath(mobileOpen ? null : pathname)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#303038] bg-[#1C1C22] text-[#F2F0EA] transition hover:border-[#A5F36B]/50 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile full-screen navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-[85] flex flex-col justify-between bg-[#0B0B0E]/98 px-6 pt-28 pb-10 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-2">
              {SITE_CONFIG.nav.map((item, i) => {
                const active = isActive(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuPath(null)}
                      className={cn(
                        "flex items-center justify-between border-b border-[#303038]/60 py-4 font-display text-3xl font-medium tracking-[-0.03em] transition",
                        active ? "text-[#A5F36B]" : "text-[#F2F0EA] hover:text-[#A5F36B]"
                      )}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-[#6f6f79]">0{i + 1}</span>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.3 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between rounded-2xl border border-[#303038] bg-[#15151A] px-4 py-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A3A3AD]">
                  Appearance
                </span>
                <ThemeToggle showLabel />
              </div>
              <Link
                href="/contact"
                onClick={() => setMobileMenuPath(null)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#A5F36B] px-6 py-3.5 text-sm font-medium text-[#0B0B0E]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <div className="flex items-center justify-between font-mono text-[11px] text-[#6f6f79]">
                <span>{SITE_CONFIG.businessEmail}</span>
                <span>3-Member Studio</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
