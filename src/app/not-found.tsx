import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-[#101014] px-6 pt-28 pb-20 text-center">
      <div className="max-w-lg">
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A5F36B]">
          404 — Route Not Found
        </span>
        <h1 className="mt-4 font-display text-5xl font-semibold tracking-[-0.04em] text-[#F2F0EA] sm:text-6xl">
          This page drifted{" "}
          <span className="font-serif font-normal italic text-[#A5F36B]">
            off-grid.
          </span>
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#A3A3AD]">
          The route you&apos;re looking for doesn&apos;t exist or has moved. Head back
          to TechPartner home to explore our work and services.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#A5F36B] px-5 py-2.5 text-sm font-medium text-[#0B0B0E] transition hover:bg-[#b8fa85]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return Home</span>
        </Link>
      </div>
    </section>
  );
}
