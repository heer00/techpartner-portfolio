import type { Metadata } from "next";
import { OptionForge } from "@/components/options/OptionForge";

export const metadata: Metadata = {
  title: "Option 04 — Forge (Kinetic Hardware)",
  description:
    "Industrial hardware instrument direction for TechPartner featuring interactive CLI hero, modular patch-bay services builder, and blueprint work viewer.",
};

export default function Option4Page() {
  return <OptionForge />;
}
