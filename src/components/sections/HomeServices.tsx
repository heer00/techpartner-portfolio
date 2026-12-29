"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { ServicePreview } from "@/components/visuals/ServicePreview";
import { Reveal, SectionEyebrow } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function HomeServices() {
  const previewServices = SERVICES.slice(0, 6);

  return (
    <section className="relative bg-[#101014] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#303038] pb-10 md:flex-row md:items-end">
          <div>
            <Reveal>
              <SectionEyebrow index="02" label="Capabilities" />
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 max-w-2xl font-display text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#F2F0EA] sm:text-5xl">
                Services built for{" "}
                <span className="font-serif font-normal italic text-[#A5F36B]">
                  momentum.
                </span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.14}>
            <MagneticButton href="/services" variant="secondary">
              <span>All 7 Services</span>
              <ArrowUpRight className="h-4 w-4 text-[#A5F36B]" />
            </MagneticButton>
          </Reveal>
        </div>

        {/* Varied bento-style showcase — avoiding plain repetitive cards */}
        <div className="mt-12 grid gap-5 md:grid-cols-12">
          {previewServices.map((service, i) => {
            // Alternating asymmetric spans for visual rhythm
            const spanClass =
              i === 0
                ? "md:col-span-7"
                : i === 1
                  ? "md:col-span-5"
                  : i === 2
                    ? "md:col-span-5"
                    : i === 3
                      ? "md:col-span-7"
                      : "md:col-span-6";

            return (
              <Reveal key={service.id} delay={(i % 2) * 0.08} className={spanClass}>
                <Link
                  href={`/services#${service.id}`}
                  data-cursor="EXPLORE"
                  className="group flex h-full flex-col justify-between rounded-2xl border border-[#303038] bg-[#15151A] p-5 transition duration-300 hover:border-[#A5F36B]/50 hover:bg-[#191920] sm:p-6"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A5F36B]">
                        {service.number} / {service.shortTitle}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#303038] bg-[#101014] text-[#A3A3AD] transition group-hover:border-[#A5F36B] group-hover:bg-[#A5F36B] group-hover:text-[#0B0B0E]">
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    <div className="transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
                      <ServicePreview type={service.previewKey} compact />
                    </div>

                    <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.02em] text-[#F2F0EA] transition group-hover:text-[#A5F36B] sm:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A3A3AD]">
                      {service.tagline}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-[#303038]/70 pt-4">
                    {service.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#303038] bg-[#101014] px-2.5 py-1 font-mono text-[10px] text-[#A3A3AD]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
