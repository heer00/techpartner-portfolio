"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  Settings2,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { MaskedHeadline, Reveal, SectionEyebrow } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ContactClient() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText(SITE_CONFIG.businessEmail).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#101014] pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Hero */}
        <SectionEyebrow index="CONTACT" label="Start a Conversation" />
        <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.6rem,5.4vw,4.9rem)] font-semibold leading-[1.01] tracking-[-0.04em] text-[#F2F0EA]">
          <MaskedHeadline
            lines={[
              <>Let&apos;s build something</>,
              <>
                worth{" "}
                <span className="font-serif font-normal italic text-[#A5F36B]">
                  talking about.
                </span>
              </>,
            ]}
          />
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.55 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-[#A3A3AD] sm:text-lg"
        >
          Whether you have a detailed product spec or an early spark of an idea, reach
          out using either option below. You&apos;ll hear directly from our three-person
          team.
        </motion.p>

        {/* Two Contact Options */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Option A: Project Inquiry Google Form */}
          <Reveal className="lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#303038] bg-[#141419]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#303038] px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#A5F36B]/15 text-[#A5F36B]">
                    <FileText className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A5F36B]">
                      Option A
                    </div>
                    <h2 className="font-display text-lg font-semibold text-[#F2F0EA]">
                      Project Inquiry Form
                    </h2>
                  </div>
                </div>

                {SITE_CONFIG.isGoogleFormConfigured ? (
                  <a
                    href={SITE_CONFIG.googleFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#303038] bg-[#101014] px-3.5 py-1.5 font-mono text-[11px] text-[#F2F0EA] transition hover:border-[#A5F36B]/60 hover:text-[#A5F36B]"
                  >
                    <span>Open in new tab</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <span className="rounded-full border border-[#303038] bg-[#101014] px-3 py-1 font-mono text-[10px] text-[#A3A3AD]">
                    Placeholder: [GOOGLE_FORM_URL]
                  </span>
                )}
              </div>

              {SITE_CONFIG.isGoogleFormConfigured ? (
                <div className="flex-1 bg-[#101014]">
                  <iframe
                    src={SITE_CONFIG.googleFormUrl}
                    title="TechPartner Project Inquiry Form"
                    className="h-[620px] w-full border-0"
                    loading="lazy"
                  >
                    Loading inquiry form…
                  </iframe>
                </div>
              ) : (
                <div className="relative flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div className="pointer-events-none absolute inset-0 blueprint-dots opacity-20" />
                  <div className="relative z-10 space-y-5">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#303038] bg-[#101014] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#F3C66B]">
                      <Settings2 className="h-3 w-3" />
                      <span>Integration Ready</span>
                    </div>

                    <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F2F0EA]">
                      Embedded Google Form slot
                    </h3>

                    <p className="text-sm leading-relaxed text-[#A3A3AD]">
                      No fake form submissions here—this section is wired to embed your
                      real Google Form as soon as you add its URL.
                    </p>

                    <div className="rounded-xl border border-[#303038] bg-[#0B0B0E] p-4 font-mono text-xs text-[#A3A3AD]">
                      <div className="text-[#6f6f79]"># .env.local</div>
                      <div className="mt-1 break-all text-[#A5F36B]">
                        NEXT_PUBLIC_GOOGLE_FORM_URL=&quot;https://docs.google.com/forms/d/e/.../viewform?embedded=true&quot;
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed text-[#6f6f79]">
                      Alternatively, replace{" "}
                      <code className="rounded bg-[#1C1C22] px-1.5 py-0.5 text-[#A3A3AD]">
                        [GOOGLE_FORM_URL]
                      </code>{" "}
                      directly inside{" "}
                      <code className="rounded bg-[#1C1C22] px-1.5 py-0.5 text-[#A3A3AD]">
                        src/data/site.ts
                      </code>
                      . Once configured, the live form renders inline with a fallback
                      &ldquo;Open in new tab&rdquo; button.
                    </p>
                  </div>

                  <div className="relative z-10 mt-8 flex flex-wrap items-center gap-3 border-t border-[#303038] pt-5">
                    <MagneticButton href="#direct-email" variant="primary" size="md">
                      <span>Use Direct Email Instead</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </MagneticButton>
                  </div>
                </div>
              )}
            </div>
          </Reveal>

          {/* Option B: Direct Email & Socials */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <Reveal delay={0.1}>
              <div
                id="direct-email"
                className="scroll-mt-28 rounded-2xl border border-[#303038] bg-[#141419] p-6 sm:p-7"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#6BE7F3]/15 text-[#6BE7F3]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6BE7F3]">
                      Option B
                    </div>
                    <h2 className="font-display text-lg font-semibold text-[#F2F0EA]">
                      Drop us an email
                    </h2>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#A3A3AD]">
                  Prefer writing directly? Tell us a bit about your goals, timeline, and
                  what you&apos;re building.
                </p>

                <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-[#303038] bg-[#0B0B0E] px-4 py-3">
                  <span className="truncate font-mono text-xs text-[#F2F0EA]">
                    {SITE_CONFIG.businessEmail}
                  </span>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#303038] bg-[#15151A] px-2.5 py-1 font-mono text-[10px] text-[#A3A3AD] transition hover:border-[#A5F36B]/50 hover:text-[#A5F36B] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-[#A5F36B]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-4">
                  {SITE_CONFIG.isEmailConfigured ? (
                    <MagneticButton
                      href={SITE_CONFIG.mailtoHref}
                      className="w-full"
                      size="md"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Compose Email</span>
                    </MagneticButton>
                  ) : (
                    <div className="rounded-xl border border-dashed border-[#303038] bg-[#101014] px-4 py-3 font-mono text-[11px] leading-relaxed text-[#6f6f79]">
                      Set{" "}
                      <code className="text-[#A5F36B]">
                        NEXT_PUBLIC_BUSINESS_EMAIL
                      </code>{" "}
                      in <code className="text-[#A3A3AD]">.env.local</code> to activate
                      the prefilled <code className="text-[#A3A3AD]">mailto:</code> link.
                    </div>
                  )}
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-[#303038]/80 pt-4 font-mono text-[11px] text-[#A3A3AD]">
                  <Clock className="h-3.5 w-3.5 text-[#A5F36B]" />
                  <span>{SITE_CONFIG.responseTime}</span>
                </div>
              </div>
            </Reveal>

            {/* Social Links */}
            <Reveal delay={0.16}>
              <div
                id="socials"
                className="scroll-mt-28 rounded-2xl border border-[#303038] bg-[#141419] p-6"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6f6f79]">
                  Social Channels
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {SITE_CONFIG.socials.map((soc) =>
                    soc.configured ? (
                      <a
                        key={soc.label}
                        href={soc.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between rounded-xl border border-[#303038] bg-[#101014] px-3.5 py-2.5 text-sm text-[#F2F0EA] transition hover:border-[#A5F36B]/50 hover:text-[#A5F36B]"
                      >
                        <span>{soc.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#6f6f79] transition group-hover:text-[#A5F36B]" />
                      </a>
                    ) : (
                      <div
                        key={soc.label}
                        className="flex flex-col rounded-xl border border-[#303038] bg-[#101014] px-3.5 py-2.5"
                      >
                        <span className="text-sm text-[#F2F0EA]">{soc.label}</span>
                        <span className="font-mono text-[9px] text-[#6f6f79]">
                          {soc.handle}
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
