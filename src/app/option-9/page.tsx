import type { Metadata } from "next";
import { OptionAtelier } from "@/components/options/OptionAtelier";

export const metadata: Metadata = {
  title: "Option 09 — Atelier (Light Storyline)",
  description:
    "Rich light-theme-only storyline concept for TechPartner in warm ivory, deep emerald, and champagne gold with floating parallax plates and scroll-drawn narrative thread.",
};

export default function Option9Page() {
  return <OptionAtelier />;
}
