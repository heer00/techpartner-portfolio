"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ExternalLink,
  Globe,
  Monitor,
  RotateCw,
  Smartphone,
  Tablet,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface ExternalPreviewPage {
  id: string;
  label: string;
  url: string;
  accent?: string;
}

interface OptionExternalProps {
  optionTitle?: string;
  defaultUrl?: string;
  displayHost?: string;
  pages?: ExternalPreviewPage[];
}

type ViewportMode = "desktop" | "tablet" | "mobile";

const VIEWPORT_WIDTHS: Record<ViewportMode, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "390px",
};

const DEFAULT_URL = "https://company-portfolio-theta-kohl.vercel.app/";

/**
 * LIVE VERCEL PREVIEW
 * Embeds an external deployment (or a selectable set of deployed pages) inside
 * an interactive responsive frame with Desktop / Tablet / Mobile switching.
 */
export function OptionExternal({
  optionTitle = "Option 07 · Live Vercel Preview",
  defaultUrl = DEFAULT_URL,
  displayHost = "company-portfolio-theta-kohl.vercel.app",
  pages,
}: OptionExternalProps) {
  const [activePageId, setActivePageId] = useState<string>(pages?.[0]?.id ?? "");
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [reloadKey, setReloadKey] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const activePage = pages?.find((p) => p.id === activePageId) ?? pages?.[0];
  const currentUrl = activePage?.url ?? defaultUrl;

  const handleSelectPage = (id: string) => {
    if (id === activePageId) return;
    setLoaded(false);
    setActivePageId(id);
  };

  const handleReload = () => {
    setLoaded(false);
    setReloadKey((k) => k + 1);
  };

  return (
    <div className="min-h-screen bg-[#101014] pt-24 pb-16 sm:pt-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        {/* Viewer Toolbar */}
        <div className="mb-4 flex flex-col gap-3 rounded-2xl border border-[#303038] bg-[#15151A] px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <Link
                href="/concepts"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#303038] bg-[#101014] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#A3A3AD] transition hover:border-[#A5F36B]/50 hover:text-[#F2F0EA]"
              >
                <ArrowLeft className="h-3 w-3" />
                <span className="hidden sm:inline">All Options</span>
              </Link>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: activePage?.accent ?? "#A5F36B" }}
                  />
                  <span className="truncate font-display text-sm font-semibold text-[#F2F0EA]">
                    {optionTitle}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 truncate font-mono text-[10px] text-[#6f6f79]">
                  <Globe className="h-2.5 w-2.5 shrink-0" />
                  <span className="truncate">{displayHost}</span>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2">
              {/* Viewport switcher */}
              <div className="hidden items-center gap-1 rounded-full border border-[#303038] bg-[#101014] p-1 md:flex">
                {(
                  [
                    { id: "desktop", icon: Monitor, label: "Desktop" },
                    { id: "tablet", icon: Tablet, label: "Tablet" },
                    { id: "mobile", icon: Smartphone, label: "Mobile" },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  const active = viewport === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setViewport(item.id)}
                      aria-label={`${item.label} preview`}
                      title={`${item.label} preview`}
                      className={cn(
                        "inline-flex h-7 w-7 items-center justify-center rounded-full transition cursor-pointer",
                        active
                          ? "bg-[#A5F36B] text-[#0B0B0E]"
                          : "text-[#A3A3AD] hover:text-[#F2F0EA]"
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleReload}
                aria-label="Reload preview"
                title="Reload preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#303038] bg-[#101014] text-[#A3A3AD] transition hover:border-[#A5F36B]/50 hover:text-[#F2F0EA] cursor-pointer"
              >
                <RotateCw className="h-3.5 w-3.5" />
              </button>

              <a
                href={currentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#A5F36B] px-4 py-2 text-xs font-medium text-[#0B0B0E] transition hover:bg-[#b8fa85]"
              >
                <span>Open Live</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Optional multi-page switcher bar (used by Option 08 3D showcase) */}
          {pages && pages.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5 border-t border-[#303038]/80 pt-3">
              {pages.map((page) => {
                const active = page.id === activePage?.id;
                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => handleSelectPage(page.id)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition cursor-pointer",
                      active
                        ? "border-[#A5F36B]/70 bg-[#101014] text-[#F2F0EA]"
                        : "border-[#303038] bg-transparent text-[#A3A3AD] hover:border-[#A5F36B]/40 hover:text-[#F2F0EA]"
                    )}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: page.accent ?? "#A5F36B" }}
                    />
                    <span>{page.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Embedded Frame Stage */}
        <div className="flex justify-center overflow-hidden rounded-2xl border border-[#303038] bg-[#0B0B0E] p-0 sm:p-3">
          <motion.div
            animate={{ width: VIEWPORT_WIDTHS[viewport] }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "relative h-[calc(100vh-210px)] min-h-[620px] w-full overflow-hidden bg-white",
              viewport !== "desktop" && "rounded-xl border border-[#303038] shadow-2xl"
            )}
          >
            {!loaded && (
              <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#101014] text-center">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#303038] border-t-[#A5F36B]" />
                <div className="font-mono text-xs text-[#A3A3AD]">
                  Loading live preview from Vercel…
                </div>
              </div>
            )}
            <iframe
              key={`${currentUrl}-${reloadKey}`}
              src={currentUrl}
              title={activePage ? `${optionTitle} — ${activePage.label}` : optionTitle}
              onLoad={() => setLoaded(true)}
              className="h-full w-full border-0"
              allow="fullscreen; clipboard-write"
            />
          </motion.div>
        </div>

        <p className="mt-4 text-center font-mono text-[11px] text-[#6f6f79]">
          Embedded directly from{" "}
          <a
            href={currentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#A5F36B] underline-offset-4 hover:underline"
          >
            {currentUrl}
          </a>{" "}
          — if your browser blocks embedded frames, click &ldquo;Open Live&rdquo; above.
        </p>
      </div>
    </div>
  );
}
