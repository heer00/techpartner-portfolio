import type { Metadata } from "next";
import { AboutClient } from "@/components/sections/AboutClient";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet TechPartner—a three-member creative technology and software development studio combining design, engineering, and business thinking.",
};

export default function AboutPage() {
  return (
    <>
      <AboutClient />
      <FinalCTA
        headline="Want to work directly with the builders?"
        subcopy="Let's talk through your vision and see how our three-member studio can help."
        ctaLabel="Let's Talk"
      />
    </>
  );
}
