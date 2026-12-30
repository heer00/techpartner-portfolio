import type { Metadata } from "next";
import { OptionAurelia } from "@/components/options/OptionAurelia";

export const metadata: Metadata = {
  title: "Option 10 — Aurelia (Light Launch Page)",
  description:
    "Elegant light-theme-only launch page concept for TechPartner in gallery pearl, midnight sapphire, antique brass, and merlot with scroll-expanding showcase plinth.",
};

export default function Option10Page() {
  return <OptionAurelia />;
}
