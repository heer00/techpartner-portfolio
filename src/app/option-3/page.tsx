import type { Metadata } from "next";
import { OptionPrism } from "@/components/options/OptionPrism";

export const metadata: Metadata = {
  title: "Option 03 — Prism (Spatial Aurora)",
  description:
    "Spatial glassmorphic direction for TechPartner featuring orbital hero rings, morphing service deck, radial process dial, and concept carousel.",
};

export default function Option3Page() {
  return <OptionPrism />;
}
