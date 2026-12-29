import type { Metadata } from "next";
import { ContactClient } from "@/components/sections/ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with TechPartner via our configurable project inquiry Google Form or direct email.",
};

export default function ContactPage() {
  return <ContactClient />;
}
