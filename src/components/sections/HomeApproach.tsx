"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STEPS } from "@/data/site";
import { Reveal, SectionEyebrow } from "@/components/ui/Reveal";

gsap.registerPlugin(ScrollTrigger);

export function HomeApproach() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current || !progressRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            end: "bottom 65%",
            scrub: 0.6,
          },
        }
      );

      gsap.from(".process-step-card", {
        y: 34,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 74%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#303038] bg-[#101014] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <SectionEyebrow index="04" label="Our Approach" />
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#F2F0EA] sm:text-5xl">
              Four deliberate phases from{" "}
              <span className="font-serif font-normal italic text-[#A5F36B]">
                blank canvas to launch.
              </span>
            </h2>
          </Reveal>
        </div>

        {/* Scroll-linked horizontal rail */}
        <div className="relative mt-14">
          <div className="hidden h-px w-full bg-[#303038] lg:block" aria-hidden="true">
            <div
              ref={progressRef}
              className="h-full w-full origin-left bg-[#A5F36B]"
            />
          </div>

          <div className="mt-0 grid gap-5 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="process-step-card group relative flex flex-col justify-between rounded-2xl border border-[#303038] bg-[#15151A] p-6 transition hover:border-[#A5F36B]/50 hover:bg-[#191920]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-medium text-[#A5F36B]">
                      {step.number}
                    </span>
                    <span className="rounded-full border border-[#303038] bg-[#101014] px-2.5 py-0.5 font-mono text-[10px] text-[#A3A3AD]">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F2F0EA]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A3A3AD]">
                    {step.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-1.5 border-t border-[#303038]/70 pt-4">
                  {step.deliverables.map((d) => (
                    <li
                      key={d}
                      className="flex items-center gap-2 font-mono text-[11px] text-[#A3A3AD]"
                    >
                      <span className="h-1 w-1 rounded-full bg-[#A5F36B]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
