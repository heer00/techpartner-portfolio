import type { Metadata } from "next";
import { HomeHero } from "@/components/sections/HomeHero";
import { HomeIntro } from "@/components/sections/HomeIntro";
import { HomeServices } from "@/components/sections/HomeServices";
import { HomeSelectedWork } from "@/components/sections/HomeSelectedWork";
import { HomeApproach } from "@/components/sections/HomeApproach";
import { HomeTeam } from "@/components/sections/HomeTeam";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "TechPartner — Creative Technology & Software Development Studio",
  description:
    "We design, develop and deliver digital solutions that help ambitious businesses move forward. A three-member creative technology studio.",
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeIntro />
      <HomeServices />
      <HomeSelectedWork />
      <HomeApproach />
      <HomeTeam />
      <FinalCTA />
    </>
  );
}
