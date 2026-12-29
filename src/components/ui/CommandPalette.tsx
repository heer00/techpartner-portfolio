"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  Copy,
  Check,
  Layers,
  Mail,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { PROJECTS } from "@/data/projects";
import { DESIGN_CONCEPTS } from "@/data/concepts";
import { useTheme } from "@/components/providers/ThemeProvider";

interface CommandItem {
  id: string;
  group: string;
  label: string;
  sublabel?: string;
  href?: string;
  action?: () => void;
  icon: "page" | "service" | "project" | "action";
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  const handleClose = useCallback(() => {
    setQuery("");
    onClose();
  }, [onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setQuery("");
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const items: CommandItem[] = useMemo(
    () => [
      ...SITE_CONFIG.nav.map((item) => ({
        id: `nav-${item.href}`,
        group: "Pages",
        label: item.label,
        sublabel: item.href,
        href: item.href,
        icon: "page" as const,
      })),
      {
        id: "concept-hub",
        group: "Design Options",
        label: "Compare All 4 Concepts",
        sublabel: "/concepts",
        href: "/concepts",
        icon: "page" as const,
      },
      ...DESIGN_CONCEPTS.map((c) => ({
        id: `concept-${c.id}`,
        group: "Design Options",
        label: `Option ${c.number} · ${c.name}`,
        sublabel: c.subtitle,
        href: c.href,
        icon: "project" as const,
      })),
      ...SERVICES.map((svc) => ({
        id: `svc-${svc.id}`,
        group: "Services",
        label: svc.title,
        sublabel: svc.number,
        href: `/services#${svc.id}`,
        icon: "service" as const,
      })),
      ...PROJECTS.map((proj) => ({
        id: `proj-${proj.slug}`,
        group: "Concept Work",
        label: proj.name,
        sublabel: `${proj.category} · Demo`,
        href: `/work/${proj.slug}`,
        icon: "project" as const,
      })),
      {
        id: "action-email",
        group: "Quick Actions",
        label: copied ? "Copied email reference" : "Copy contact email",
        sublabel: SITE_CONFIG.businessEmail,
        icon: "action",
        action: () => {
          navigator.clipboard?.writeText(SITE_CONFIG.businessEmail).catch(() => {});
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: "action-theme",
        group: "Quick Actions",
        label: theme === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme",
        sublabel: `Current: ${theme}`,
        icon: "action",
        action: () => {
          toggleTheme();
          handleClose();
        },
      },
      {
        id: "action-inquiry",
        group: "Quick Actions",
        label: "Start a Project",
        sublabel: "Open inquiry options",
        href: "/contact",
        icon: "action",
      },
    ],
    [copied, theme, toggleTheme, handleClose]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q) ||
        (i.sublabel && i.sublabel.toLowerCase().includes(q))
    );
  }, [items, query]);

  const groups = useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    for (const item of filtered) {
      const list = map.get(item.group) || [];
      list.push(item);
      map.set(item.group, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  const handleSelect = (item: CommandItem) => {
    if (item.action) {
      item.action();
      return;
    }
    if (item.href) {
      router.push(item.href);
      handleClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[120] flex items-start justify-center bg-black/70 px-4 pt-[14vh] backdrop-blur-md"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#303038] bg-[#15151A] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[#303038] px-4 py-3.5">
              <Search className="h-4 w-4 text-[#A3A3AD]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to pages, services, concept projects..."
                className="w-full bg-transparent text-sm text-[#F2F0EA] placeholder:text-[#6f6f79] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close command palette"
                className="rounded-lg p-1 text-[#A3A3AD] transition hover:bg-[#23232b] hover:text-[#F2F0EA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2" data-lenis-prevent>
              {groups.length === 0 ? (
                <p className="px-3 py-8 text-center font-mono text-xs text-[#6f6f79]">
                  No matching routes or commands found.
                </p>
              ) : (
                groups.map(([groupName, groupItems]) => (
                  <div key={groupName} className="mb-2 last:mb-0">
                    <div className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6f6f79]">
                      {groupName}
                    </div>
                    {groupItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelect(item)}
                        className="group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition hover:bg-[#1C1C22]"
                      >
                        <span className="flex items-center gap-3">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#303038] bg-[#101014] text-[#A3A3AD] transition group-hover:border-[#A5F36B]/50 group-hover:text-[#A5F36B]">
                            {item.icon === "page" && <Compass className="h-3.5 w-3.5" />}
                            {item.icon === "service" && <Layers className="h-3.5 w-3.5" />}
                            {item.icon === "project" && <Sparkles className="h-3.5 w-3.5" />}
                            {item.icon === "action" &&
                              (item.id === "action-email" ? (
                                copied ? (
                                  <Check className="h-3.5 w-3.5 text-[#A5F36B]" />
                                ) : (
                                  <Copy className="h-3.5 w-3.5" />
                                )
                              ) : (
                                <Mail className="h-3.5 w-3.5" />
                              ))}
                          </span>
                          <span>
                            <span className="block text-sm text-[#F2F0EA]">{item.label}</span>
                            {item.sublabel && (
                              <span className="block font-mono text-[11px] text-[#6f6f79]">
                                {item.sublabel}
                              </span>
                            )}
                          </span>
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#6f6f79] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A5F36B]" />
                      </button>
                    ))}
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#303038] bg-[#101014]/70 px-4 py-2 font-mono text-[10px] text-[#6f6f79]">
              <span>TechPartner Quick Jump</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
