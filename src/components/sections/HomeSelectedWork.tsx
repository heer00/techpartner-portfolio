"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { ProjectPreview } from "@/components/visuals/ProjectPreview";
import { Reveal, SectionEyebrow } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function HomeSelectedWork() {
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <section className="relative border-t border-[#303038] bg-[#0B0B0E] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#303038] pb-10 md:flex-row md:items-end">
          <div>
            <Reveal>
              <SectionEyebrow index="03" label="Selected Work · Demo Concepts" />
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#F2F0EA] sm:text-5xl">
                Concept builds crafted to{" "}
                <span className="font-serif font-normal italic text-[#A5F36B]">
                  show our standard.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-3 max-w-xl font-mono text-xs text-[#6f6f79]">
                Note: The showcases below are fictional demonstration concepts built by
                TechPartner—not real client engagements.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.16}>
            <MagneticButton href="/work" variant="secondary">
              <span>View All Concepts</span>
              <ArrowUpRight className="h-4 w-4 text-[#A5F36B]" />
            </MagneticButton>
          </Reveal>
        </div>

        {/* Asymmetric editorial grid of featured projects */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {featured.map((project, i) => (
            <Reveal
              key={project.slug}
              delay={(i % 2) * 0.08}
              className={i % 2 === 1 ? "lg:mt-14" : ""}
            >
              <Link
                href={`/work/${project.slug}`}
                data-cursor="OPEN"
                className="group block overflow-hidden rounded-2xl border border-[#303038] bg-[#141419] transition duration-300 hover:border-[#A5F36B]/50"
              >
                <div className="overflow-hidden border-b border-[#303038]">
                  <div className="transition-transform duration-700 ease-out group-hover:scale-[1.035]">
                    <ProjectPreview slug={project.slug} />
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A3A3AD]">
                      {project.index} · {project.industry}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#303038] bg-[#101014] px-2.5 py-0.5 font-mono text-[10px] text-[#F2F0EA]">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: project.accent }}
                      />
                      <span>{project.category}</span>
                    </span>
                  </div>

                  <div className="mt-3 flex items-start justify-between gap-4">
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#F2F0EA] transition group-hover:text-[#A5F36B]">
                      {project.name}
                    </h3>
                    <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#6f6f79] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A5F36B]" />
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-[#A3A3AD]">
                    {project.shortDescription}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#303038] bg-[#101014] px-2.5 py-1 font-mono text-[10px] text-[#A3A3AD]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
