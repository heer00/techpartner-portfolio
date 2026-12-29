import type { Metadata } from "next";
import { OptionKeynote } from "@/components/options/OptionKeynote";

export const metadata: Metadata = {
  title: "Option 06 — Keynote (Launch Page)",
  description:
    "Cinematic studio launch page direction for TechPartner with spotlight hero, scroll-expanding showcase stage, feature chapters, and build-track selector.",
};

export default function Option6Page() {
  return <OptionKeynote />;
}
