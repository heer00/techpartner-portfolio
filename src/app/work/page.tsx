import type { Metadata } from "next";
import { WorkClient } from "@/components/sections/WorkClient";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Work & Concepts",
  description:
    "Browse fictional concept showcases by TechPartner—Nexora, FlowDesk, Aura Commerce, Lumio, and TaskPilot—highlighting our design and full-stack capabilities.",
};

export default function WorkPage() {
  return (
    <>
      <WorkClient />
      <FinalCTA
        headline="Imagine your product built at this level."
        subcopy="Let's replace concept demos with your next real launch."
        ctaLabel="Start a Project"
      />
    </>
  );
}
