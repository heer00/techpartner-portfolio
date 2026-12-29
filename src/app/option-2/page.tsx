import type { Metadata } from "next";
import { OptionMonolith } from "@/components/options/OptionMonolith";

export const metadata: Metadata = {
  title: "Option 02 — Monolith (Swiss Editorial)",
  description:
    "Swiss editorial and neo-brutalist gallery direction for TechPartner featuring poster typography, expandable services ledger, and plate archive.",
};

export default function Option2Page() {
  return <OptionMonolith />;
}
