import type { Metadata } from "next";
import { OptionFloat } from "@/components/options/OptionFloat";

export const metadata: Metadata = {
  title: "Option 05 — Float (Scrolling & Parallax)",
  description:
    "Kinetic scrolling and floating parallax direction for TechPartner featuring multi-depth hero artifacts, sticky services narrative, and opposite-direction project ribbons.",
};

export default function Option5Page() {
  return <OptionFloat />;
}
