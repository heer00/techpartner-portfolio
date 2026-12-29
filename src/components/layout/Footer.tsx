"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { TechPartnerLogo } from "@/components/ui/TechPartnerLogo";

export function Footer() {
  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.0 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative border-t border-[#303038] bg-[#0B0B0E]">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-10 lg:px-8 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand block */}
          <div className="lg:col-span-5 space-y-5">
            <TechPartnerLogo />
            <p className="max-w-sm text-sm leading-relaxed text-[#A3A3AD]">
              {SITE_CONFIG.tagline} A focused three-member creative technology and
              software development studio taking projects from concept to launch.
            </p>

            <div className="pt-1">
              {SITE_CONFIG.isEmailConfigured ? (
                <a
                  href={SITE_CONFIG.mailtoHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[#303038] bg-[#15151A] px-4 py-2 font-mono text-xs text-[#F2F0EA] transition hover:border-[#A5F36B]/60 hover:text-[#A5F36B]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#A5F36B]" />
                  <span>{SITE_CONFIG.businessEmail}</span>
                </a>
              ) : (
                <Link
                  href="/contact#direct-email"
                  className="inline-flex items-center gap-2 rounded-full border border-[#303038] bg-[#15151A] px-4 py-2 font-mono text-xs text-[#A3A3AD] transition hover:border-[#A5F36B]/60 hover:text-[#F2F0EA]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#A5F36B]" />
                  <span>{SITE_CONFIG.businessEmail}</span>
                </Link>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6f6f79]">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {SITE_CONFIG.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#A3A3AD] transition hover:text-[#F2F0EA]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6f6f79]">
              Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.slice(0, 6).map((svc) => (
                <li key={svc.id}>
                  <Link
                    href={`/services#${svc.id}`}
                    className="text-sm text-[#A3A3AD] transition hover:text-[#F2F0EA]"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6f6f79]">
              Connect
            </h3>
            <ul className="space-y-2.5">
              {SITE_CONFIG.socials.map((soc) => (
                <li key={soc.label}>
                  {soc.configured ? (
                    <a
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 text-sm text-[#A3A3AD] transition hover:text-[#A5F36B]"
                    >
                      <span>{soc.label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : (
                    <Link
                      href="/contact#socials"
                      className="inline-flex items-center gap-1 text-sm text-[#A3A3AD] transition hover:text-[#F2F0EA]"
                      title={`Configure ${soc.label} link in src/data/site.ts`}
                    >
                      <span>{soc.label}</span>
                      <span className="font-mono text-[10px] text-[#6f6f79]">↗</span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Oversized watermark */}
        <div className="mt-14 overflow-hidden border-t border-[#303038]/70 pt-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="font-mono text-[11px] text-[#6f6f79]">
                © 2026 TechPartner Studio. All rights reserved.
              </p>
              <p className="font-mono text-[11px] text-[#6f6f79]">
                Portfolio projects shown are fictional concept demos.
              </p>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2 rounded-full border border-[#303038] bg-[#15151A] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#A3A3AD] transition hover:border-[#A5F36B]/60 hover:text-[#A5F36B] cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
