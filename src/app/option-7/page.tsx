import type { Metadata } from "next";
import { OptionExternal } from "@/components/options/OptionExternal";

export const metadata: Metadata = {
  title: "Option 07 — Live Vercel Concept",
  description:
    "Live interactive preview of the deployed company portfolio reference at company-portfolio-theta-kohl.vercel.app.",
};

export default function Option7Page() {
  return <OptionExternal />;
}
