import type { Metadata } from "next";
import { OptionSemiFinal } from "@/components/options/OptionSemiFinal";

export const metadata: Metadata = {
  title: "Semi-Final — Atelier × Prism",
  description:
    "Semi-final TechPartner concept pairing Option 09 (Atelier) storyline monograph design and floating scroll chapters with Option 03 (Prism) dark and light color options.",
};

export default function SemiFinalPage() {
  return <OptionSemiFinal />;
}
