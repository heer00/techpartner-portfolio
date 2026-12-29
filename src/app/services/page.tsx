import type { Metadata } from "next";
import { ServicesClient } from "@/components/sections/ServicesClient";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore TechPartner's seven core capabilities: Website Design & Development, Custom Web Apps, CRM Systems, Animated Websites, E-commerce, AI Automation, and UI/UX Branding.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesClient />
      <FinalCTA
        headline="Not sure which mix fits your goal?"
        subcopy="Share what you're trying to solve and our three-member team will map out a clear, practical path."
        ctaLabel="Discuss a Project"
      />
    </>
  );
}
