"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { SERVICES } from "@/data/services";
import { ServicePreview } from "@/components/visuals/ServicePreview";
import { MaskedHeadline, Reveal, SectionEyebrow } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

export function ServicesClient() {
  const [openAccordion, setOpenAccordion] = useState<string | null>(SERVICES[0].id);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -110 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-[#101014] pt-32 sm:pt-40">
      {/* Hero */}
      <section className="relative pb-16 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 studio-grid-bg opacity-45"
        />
        <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
          <SectionEyebrow index="SERVICES" label="7 Core Capabilities" />
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.6rem,5.4vw,4.9rem)] font-semibold leading-[1.01] tracking-[-0.04em] text-[#F2F0EA]">
            <MaskedHeadline
              lines={[
                <>Technology that works</>,
                <>
                  as hard as your{" "}
                  <span className="font-serif font-normal italic text-[#A5F36B]">
                    business.
                  </span>
                </>,
              ]}
            />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.55 }}
            className="mt-7 max-w-2xl text-base leading-relaxed text-[#A3A3AD] sm:text-lg"
          >
            From brand-defining websites to custom CRMs, e-commerce platforms, and
            practical AI automations—every capability is delivered end-to-end by our
            three-member studio.
          </motion.p>

          {/* Interactive quick-jump pills */}
          <div className="mt-10 flex flex-wrap gap-2">
            {SERVICES.map((svc) => (
              <button
                key={svc.id}
                type="button"
                onClick={() => jumpTo(svc.id)}
                className="inline-flex items-center gap-2 rounded-full border border-[#303038] bg-[#15151A] px-3.5 py-1.5 font-mono text-[11px] text-[#A3A3AD] transition hover:border-[#A5F36B]/60 hover:text-[#F2F0EA] cursor-pointer"
              >
                <span className="text-[#A5F36B]">{svc.number}</span>
                <span>{svc.shortTitle}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating deep-dive sections */}
      <section className="border-t border-[#303038]">
        {SERVICES.map((service, idx) => {
          const reversed = idx % 2 === 1;
          const isOpen = openAccordion === service.id;

          return (
            <div
              key={service.id}
              id={service.id}
              className={cn(
                "scroll-mt-28 border-b border-[#303038] py-20 sm:py-28",
                idx % 2 === 0 ? "bg-[#0B0B0E]" : "bg-[#101014]"
              )}
            >
              <div className="mx-auto max-w-6xl px-6 lg:px-8">
                <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                  {/* Visual preview */}
                  <Reveal
                    className={cn(
                      "lg:col-span-5",
                      reversed ? "lg:order-2" : "lg:order-1"
                    )}
                  >
                    <div className="rounded-2xl border border-[#303038] bg-[#15151A] p-4 shadow-2xl">
                      <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#6f6f79]">
                        <span>Service {service.number}</span>
                        <span className="text-[#A5F36B]">{service.shortTitle}</span>
                      </div>
                      <ServicePreview type={service.previewKey} />
                    </div>
                  </Reveal>

                  {/* Copy & details */}
                  <Reveal
                    delay={0.08}
                    className={cn(
                      "lg:col-span-7",
                      reversed ? "lg:order-1" : "lg:order-2"
                    )}
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#A5F36B]">
                      {service.number} — {service.shortTitle}
                    </span>
                    <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#F2F0EA] sm:text-4xl">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[#A3A3AD]">
                      {service.description}
                    </p>

                    {/* Problem / Approach split */}
                    <div className="mt-7 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-xl border border-[#303038] bg-[#141419] p-4">
                        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F3C66B]">
                          Business Problem
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#A3A3AD]">
                          {service.problem}
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#303038] bg-[#141419] p-4">
                        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A5F36B]">
                          Our Approach
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#A3A3AD]">
                          {service.approach}
                        </p>
                      </div>
                    </div>

                    {/* Smooth accordion for typical deliverables */}
                    <div className="mt-5 overflow-hidden rounded-xl border border-[#303038] bg-[#141419]">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenAccordion(isOpen ? null : service.id)
                        }
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between px-4 py-3 text-left transition hover:bg-[#191920] cursor-pointer"
                      >
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F2F0EA]">
                          What&apos;s typically included
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 text-[#A5F36B] transition-transform duration-300",
                            isOpen && "rotate-180"
                          )}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <ul className="space-y-2 border-t border-[#303038] px-4 py-3.5">
                              {service.outcomes.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-center gap-2.5 text-sm text-[#A3A3AD]"
                                >
                                  <Check className="h-3.5 w-3.5 shrink-0 text-[#A5F36B]" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Tech stack & CTA */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {service.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[#303038] bg-[#15151A] px-2.5 py-1 font-mono text-[10px] text-[#A3A3AD]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <MagneticButton href="/contact" size="sm">
                        <span>Discuss {service.shortTitle}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </MagneticButton>
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
