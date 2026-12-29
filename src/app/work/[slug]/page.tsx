import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Info } from "lucide-react";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { ProjectPreview } from "@/components/visuals/ProjectPreview";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { FinalCTA } from "@/components/sections/FinalCTA";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.name} — ${project.category} (Demo Concept)`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <>
      <article className="bg-[#101014] pt-32 pb-24 sm:pt-40 sm:pb-32">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#A3A3AD] transition hover:text-[#A5F36B]"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to all concepts</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#6f6f79]">
              Project {project.index} · {project.year}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#303038] bg-[#15151A] px-3 py-1 font-mono text-[10px] text-[#F2F0EA]">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: project.accent }}
              />
              <span>{project.category}</span>
            </span>
          </div>

          <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.02] tracking-[-0.04em] text-[#F2F0EA] sm:text-7xl">
            {project.name}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#A3A3AD]">
            {project.fullDescription}
          </p>

          {/* Disclaimer */}
          <div className="mt-6 inline-flex items-start gap-2.5 rounded-xl border border-[#303038] bg-[#15151A] px-4 py-2.5 text-xs text-[#A3A3AD]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A5F36B]" />
            <span>{project.demoDisclaimer}</span>
          </div>

          {/* Highlights bar */}
          <div className="mt-10 grid gap-4 border-y border-[#303038] py-6 sm:grid-cols-3">
            {project.highlights.map((h) => (
              <div key={h.label}>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6f6f79]">
                  {h.label}
                </div>
                <div className="mt-1 font-display text-lg font-medium text-[#F2F0EA]">
                  {h.value}
                </div>
              </div>
            ))}
          </div>

          {/* Large Hero Mockup */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-[#303038] shadow-2xl">
            <ProjectPreview slug={project.slug} />
          </div>

          {/* Challenge / Solution */}
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#303038] bg-[#141419] p-6 sm:p-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F3C66B]">
                The Challenge
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#A3A3AD] sm:text-[15px]">
                {project.challenge}
              </p>
            </div>
            <div className="rounded-2xl border border-[#303038] bg-[#141419] p-6 sm:p-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A5F36B]">
                The Solution
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#A3A3AD] sm:text-[15px]">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Deliverables & Tech Stack */}
          <div className="mt-10 grid gap-6 md:grid-cols-12">
            <div className="rounded-2xl border border-[#303038] bg-[#141419] p-6 md:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A3AD]">
                Scope & Deliverables
              </div>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {project.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-[#F2F0EA]"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#A5F36B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#303038] bg-[#141419] p-6 md:col-span-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A3AD]">
                Technology Stack
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#303038] bg-[#101014] px-3 py-1 font-mono text-xs text-[#F2F0EA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Next Project */}
          <div className="mt-16 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#303038] bg-[#141419] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6f6f79]">
                Next Demo Concept
              </div>
              <div className="mt-1 font-display text-2xl font-semibold text-[#F2F0EA]">
                {nextProject.name}{" "}
                <span className="font-mono text-xs font-normal text-[#A3A3AD]">
                  — {nextProject.category}
                </span>
              </div>
            </div>
            <MagneticButton href={`/work/${nextProject.slug}`} variant="secondary">
              <span>View Concept</span>
              <ArrowUpRight className="h-4 w-4 text-[#A5F36B]" />
            </MagneticButton>
          </div>
        </div>
      </article>
      <FinalCTA />
    </>
  );
}
