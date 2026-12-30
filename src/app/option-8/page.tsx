import type { Metadata } from "next";
import {
  OptionExternal,
  type ExternalPreviewPage,
} from "@/components/options/OptionExternal";

export const metadata: Metadata = {
  title: "Option 08 — 3D Main Street & Scenes",
  description:
    "Live interactive preview of the 3D company portfolio showcase at company-portfolio-3d.vercel.app starting with Main Street (option-1.html) and five more 3D scenes.",
};

const SCENES_3D: ExternalPreviewPage[] = [
  {
    id: "main-street",
    label: "01 · Main Street",
    url: "https://company-portfolio-3d.vercel.app/option-1.html",
    accent: "#F6A98F",
  },
  {
    id: "six-sides",
    label: "02 · Six Sides",
    url: "https://company-portfolio-3d.vercel.app/option-2.html",
    accent: "#FF9CCB",
  },
  {
    id: "colour-dust",
    label: "03 · Colour Dust",
    url: "https://company-portfolio-3d.vercel.app/option-3.html",
    accent: "#FFB01F",
  },
  {
    id: "marble-run",
    label: "04 · Marble Run",
    url: "https://company-portfolio-3d.vercel.app/option-4.html",
    accent: "#FFC62B",
  },
  {
    id: "kite-day",
    label: "05 · Kite Day",
    url: "https://company-portfolio-3d.vercel.app/option-5.html",
    accent: "#1C6FE0",
  },
  {
    id: "open-layers",
    label: "06 · Open Layers",
    url: "https://company-portfolio-3d.vercel.app/option-6.html",
    accent: "#1B2FD6",
  },
];

export default function Option8Page() {
  return (
    <OptionExternal
      optionTitle="Option 08 · 3D Main Street & 5 Scenes"
      displayHost="company-portfolio-3d.vercel.app"
      pages={SCENES_3D}
    />
  );
}
