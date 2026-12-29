import type { Metadata } from "next";
import { ConceptsHubClient } from "@/components/sections/ConceptsHubClient";

export const metadata: Metadata = {
  title: "Design Concepts (4 Options)",
  description:
    "Compare four distinct creative directions for TechPartner—Obsidian Grid, Monolith, Prism, and Forge—built with the same studio content.",
};

export default function ConceptsPage() {
  return <ConceptsHubClient />;
}
