import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeUp } from "@/components/ui/FadeUp";

const dossierSpecs = [
  { label: "Role", value: "Founder & Lead Architect" },
  { label: "Studio", value: "Ninety5 Studio (ninety5.in)" },
  { label: "Base", value: "Chennai, India · UTC +5:30" },
  { label: "Focus", value: "AOSP Kernels · Next.js 15 · Design Systems" },
  { label: "Status", value: "Open for Q4 2026 Builds", accent: true },
];

const principles = [
  {
    index: "01",
    title: "System-Level Rigor",
    detail:
      "Every millisecond matters—from EAS task placement and ZRAM tuning in C to strict Lighthouse budgets and zero-CLS rendering on the web.",
  },
  {
    index: "02",
    title: "Editorial Restraint",
    detail:
      "Interfaces earn trust through typographic hierarchy, crisp 1px structure, and deliberate motion—never decorative noise.",
  },
];

export function AboutPreview() {
  return (
    <section className="py-20 md:py-28 border-y border-border-subtle bg-inset">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT: Sticky Narrative */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <FadeUp>
              <span className="block font-mono text-xs tracking-[0.04em] text-accent-primary mb-4">
                03 // The Operator
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-foreground leading-[1.04] mb-6">
                The same hands write the kernel and the interface.
              </h2>
              <p className="text-base md:text-lg text-text-secondary leading-relaxed max-w-[46ch] mb-8">
                From compiling custom Android kernels with Clang/LLVM to designing tokenized React systems, I build products where low-level speed and visual craft work as one system.
              </p>
              <Link
                href="/about"
                className="group inline-flex min-h-[44px] items-center gap-2.5 font-mono text-xs tracking-[0.04em] text-foreground hover:text-accent-primary transition-colors"
              >
                Read Full Profile
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-150"
                  aria-hidden="true"
                />
              </Link>
            </FadeUp>
          </div>

          {/* RIGHT: Dossier Table & Core Principles */}
          <div className="lg:col-span-7 space-y-8">
            <FadeUp delay={0.08}>
              <div className="rounded-2xl bg-surface border border-border-subtle overflow-hidden">
                <div className="px-6 py-4 border-b border-border-subtle bg-background/40 flex items-center justify-between font-mono text-xs tracking-[0.04em] text-text-muted">
                  <span>Operator Specification</span>
                  <span>@rayyan-x95</span>
                </div>
                <dl className="divide-y divide-border-subtle">
                  {dossierSpecs.map((spec) => (
                    <div
                      key={spec.label}
                      className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-6"
                    >
                      <dt className="font-mono text-xs tracking-[0.04em] text-text-muted">
                        {spec.label}
                      </dt>
                      <dd
                        className={`font-mono text-sm font-medium ${
                          spec.accent ? "text-accent-primary" : "text-foreground"
                        }`}
                      >
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </FadeUp>

            <FadeUp delay={0.14}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {principles.map((item) => (
                  <div
                    key={item.index}
                    className="p-6 rounded-2xl bg-surface border border-border-subtle"
                  >
                    <span className="block font-mono text-xs text-accent-primary mb-3">
                      {item.index}
                    </span>
                    <h3 className="font-heading text-xl font-medium text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
