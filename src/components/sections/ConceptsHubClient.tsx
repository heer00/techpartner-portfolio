"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Box, Crown, Globe, Layers, Play, Sparkles, Terminal, Type, Wind } from "lucide-react";
import { DESIGN_CONCEPTS } from "@/data/concepts";
import { SITE_CONFIG } from "@/data/site";
import { Reveal, SectionEyebrow } from "@/components/ui/Reveal";

const previewIcons = {
  obsidian: Layers,
  monolith: Type,
  prism: Sparkles,
  forge: Terminal,
  float: Wind,
  keynote: Play,
  "vercel-live": Globe,
  "3d-scenes": Box,
  atelier: BookOpen,
  aurelia: Crown,
  "semi-final": Sparkles,
};

const LIGHT_SWATCH_IDS = new Set(["monolith", "atelier", "aurelia"]);

export function ConceptsHubClient() {
  return (
    <div className="min-h-screen bg-[#101014] pt-32 pb-28 sm:pt-40">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionEyebrow index="EXPLORE" label="10 Options + Semi-Final · Compare Live" />
        <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.5rem,5.4vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-[#F2F0EA]">
          One studio.{" "}
          <span className="font-serif font-normal italic text-[#A5F36B]">
            Ten worlds &amp;
          </span>{" "}
          a semi-finalist.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A3A3AD] sm:text-lg">
          Every concept below showcases the exact same TechPartner story, 7 services, 5
          demo projects, 4-step process, and 3-member team (Heer Mehta, Chintan
          Mankodia, and Smit Parikh)—reimagined with completely different visual DNA,
          layouts, interactive elements, and animation choreography.
        </p>

        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {DESIGN_CONCEPTS.map((concept, idx) => {
            const Icon =
              previewIcons[concept.id as keyof typeof previewIcons] || Layers;

            return (
              <Reveal key={concept.id} delay={idx * 0.08}>
                <Link
                  href={concept.href}
                  className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#303038] bg-[#141419] transition duration-300 hover:border-[#A5F36B]/55"
                >
                  {/* Bespoke miniature visual swatch */}
                  <div
                    data-preserve-dark="true"
                    className="relative flex h-52 flex-col justify-between overflow-hidden border-b border-[#303038] p-6"
                    style={{ backgroundColor: concept.palette[0] }}
                  >
                    {concept.id === "obsidian" && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-30"
                        style={{
                          backgroundImage:
                            "linear-gradient(to right, rgba(165,243,107,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(165,243,107,0.12) 1px, transparent 1px)",
                          backgroundSize: "34px 34px",
                        }}
                      />
                    )}
                    {concept.id === "monolith" && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-20"
                        style={{
                          backgroundImage:
                            "linear-gradient(to right, #0E0E0D 1px, transparent 1px)",
                          backgroundSize: "25% 100%",
                        }}
                      />
                    )}
                    {concept.id === "prism" && (
                      <>
                        <div className="pointer-events-none absolute -top-12 left-10 h-44 w-44 rounded-full bg-[#38BDF8]/30 blur-3xl" />
                        <div className="pointer-events-none absolute -right-8 -bottom-10 h-44 w-44 rounded-full bg-[#A78BFA]/30 blur-3xl" />
                      </>
                    )}
                    {concept.id === "forge" && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-25"
                        style={{
                          backgroundImage:
                            "radial-gradient(rgba(245,166,35,0.4) 1px, transparent 1px)",
                          backgroundSize: "16px 16px",
                        }}
                      />
                    )}
                    {concept.id === "float" && (
                      <>
                        <div className="pointer-events-none absolute -top-10 -left-8 h-40 w-40 rounded-full bg-[#5EEAD4]/28 blur-3xl" />
                        <div className="pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 rounded-full bg-[#FB7185]/26 blur-3xl" />
                      </>
                    )}
                    {concept.id === "keynote" && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-44"
                        style={{
                          background:
                            "radial-gradient(ellipse 65% 75% at 50% 0%, rgba(212,255,77,0.22), transparent 72%)",
                        }}
                      />
                    )}
                    {concept.id === "vercel-live" && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-35"
                        style={{
                          background:
                            "radial-gradient(circle at 80% 20%, rgba(96,165,250,0.45), transparent 55%)",
                        }}
                      />
                    )}
                    {concept.id === "3d-scenes" && (
                      <>
                        <div className="pointer-events-none absolute -top-10 right-6 h-44 w-44 rounded-full bg-[#F6A98F]/40 blur-3xl" />
                        <div className="pointer-events-none absolute -bottom-10 left-8 h-36 w-36 rounded-full bg-[#FFB01F]/30 blur-3xl" />
                      </>
                    )}
                    {concept.id === "atelier" && (
                      <>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-45"
                          style={{
                            backgroundImage:
                              "linear-gradient(to right, rgba(169,126,61,0.18) 1px, transparent 1px)",
                            backgroundSize: "20% 100%",
                          }}
                        />
                        <div className="pointer-events-none absolute -top-10 right-6 h-40 w-40 rounded-full bg-[#A97E3D]/22 blur-3xl" />
                      </>
                    )}
                    {concept.id === "aurelia" && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-44"
                        style={{
                          background:
                            "radial-gradient(ellipse 70% 80% at 50% 0%, rgba(176,138,78,0.28), transparent 74%)",
                        }}
                      />
                    )}
                    {concept.id === "semi-final" && (
                      <>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-35"
                          style={{
                            backgroundImage:
                              "linear-gradient(to right, rgba(167,139,250,0.16) 1px, transparent 1px)",
                            backgroundSize: "20% 100%",
                          }}
                        />
                        <div className="pointer-events-none absolute -top-10 left-8 h-40 w-40 rounded-full bg-[#38BDF8]/32 blur-3xl" />
                        <div className="pointer-events-none absolute -right-8 -bottom-10 h-44 w-44 rounded-full bg-[#A78BFA]/30 blur-3xl" />
                      </>
                    )}

                    <div className="relative z-10 flex items-center justify-between">
                      <span
                        className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em]"
                        style={{
                          borderColor: LIGHT_SWATCH_IDS.has(concept.id)
                            ? "rgba(14,14,13,0.18)"
                            : "rgba(255,255,255,0.16)",
                          color: LIGHT_SWATCH_IDS.has(concept.id) ? "#141418" : "#F2F0EA",
                          backgroundColor: LIGHT_SWATCH_IDS.has(concept.id)
                            ? "rgba(255,255,255,0.72)"
                            : "rgba(0,0,0,0.25)",
                        }}
                      >
                        <Icon className="h-3 w-3" style={{ color: concept.palette[2] }} />
                        <span>
                          {concept.number === "SF" ? "Semi-Final" : `Option ${concept.number}`}
                        </span>
                      </span>

                      <div className="flex -space-x-1.5">
                        {concept.palette.map((hex) => (
                          <span
                            key={hex}
                            className="h-4 w-4 rounded-full border border-black/30"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="relative z-10 flex items-end justify-between">
                      <div>
                        <div
                          className="font-display text-4xl font-semibold tracking-[-0.04em] sm:text-5xl"
                          style={{
                            color: LIGHT_SWATCH_IDS.has(concept.id)
                              ? concept.palette[1]
                              : "#F2F0EA",
                          }}
                        >
                          {concept.name}
                          <span style={{ color: concept.palette[2] }}>.</span>
                        </div>
                        <div
                          className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em]"
                          style={{
                            color: LIGHT_SWATCH_IDS.has(concept.id)
                              ? "rgba(20,20,24,0.68)"
                              : "rgba(242,240,234,0.65)",
                          }}
                        >
                          {concept.subtitle}
                        </div>
                      </div>

                      <motion.span
                        whileHover={{ scale: 1.08 }}
                        className="flex h-10 w-10 items-center justify-center rounded-full"
                        style={{
                          backgroundColor: concept.palette[2],
                          color:
                            concept.id === "monolith" ||
                            concept.id === "prism" ||
                            concept.id === "atelier" ||
                            concept.id === "aurelia" ||
                            concept.id === "semi-final"
                              ? "#FFFFFF"
                              : "#0B0B0E",
                        }}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </motion.span>
                    </div>
                  </div>

                  {/* Specs body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-sm leading-relaxed text-[#A3A3AD]">
                        {concept.description}
                      </p>

                      <dl className="mt-5 space-y-2.5 border-t border-[#303038]/80 pt-4 text-xs">
                        <div className="flex items-start justify-between gap-4">
                          <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6f6f79]">
                            Typography
                          </dt>
                          <dd className="text-right text-[#F2F0EA]">
                            {concept.typography}
                          </dd>
                        </div>
                        <div className="flex items-start justify-between gap-4">
                          <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6f6f79]">
                            Motion DNA
                          </dt>
                          <dd className="text-right text-[#F2F0EA]">
                            {concept.motionStyle}
                          </dd>
                        </div>
                        <div className="flex items-start justify-between gap-4">
                          <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6f6f79]">
                            Signature Element
                          </dt>
                          <dd className="text-right text-[#A5F36B]">
                            {concept.signatureElement}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#303038]/70 pt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F2F0EA] transition group-hover:text-[#A5F36B]">
                      <span>
                        {concept.isCurrentDefault
                          ? "Open Default Flagship"
                          : concept.number === "SF"
                            ? "Launch Semi-Final"
                            : `Launch Option ${concept.number}`}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-14 text-center font-mono text-[11px] text-[#6f6f79]">
          {SITE_CONFIG.tagline} — Use the floating bottom-right switcher on any page to
          jump between all options and the Semi-Final build.
        </p>
      </div>
    </div>
  );
}
