import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FadeUp } from "@/components/ui/FadeUp";

export function Hero() {
  const disciplines = [
    { index: "01", title: "AOSP & Kernels", detail: "Clang/LLVM, EAS & ZRAM" },
    { index: "02", title: "Full-Stack Web", detail: "Next.js, React 19 & TS" },
    { index: "03", title: "UI/UX Systems", detail: "Tokens, Motion & Craft" },
  ];

  return (
    <section className="relative pt-24 pb-12 md:pt-32 md:pb-16 lg:min-h-[calc(100svh-1rem)] lg:flex lg:items-center bg-grid-architectural overflow-hidden">
      <div className="mx-auto max-w-[1360px] w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Editorial Identity & Primary Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <FadeUp delay={0.04}>
              <div className="inline-flex flex-wrap items-center gap-3 mb-6">
                <span className="font-mono text-xs tracking-[0.04em] text-accent-primary">
                  01 // Creative Technologist
                </span>
                <span aria-hidden="true" className="h-3.5 w-px bg-border-strong" />
                <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.04em] text-text-secondary">
                  <span className="h-2 w-2 rounded-full bg-accent-secondary" aria-hidden="true" />
                  Open for Q4 2026
                </span>
              </div>
            </FadeUp>

            <FadeUp delay={0.08}>
              <h1 className="font-heading text-fluid-huge font-medium tracking-tight text-foreground mb-6">
                Mohammed <br />
                Rayyan M<span className="text-accent-primary">.</span>
              </h1>
            </FadeUp>

            <FadeUp delay={0.14} className="w-full max-w-[52ch]">
              <p className="text-lg sm:text-xl md:text-[1.375rem] font-normal text-text-secondary leading-relaxed mb-8">
                Founder of{" "}
                <a
                  href="https://www.ninety5.in/"
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="text-foreground font-medium underline decoration-accent-primary/50 hover:decoration-accent-primary underline-offset-4 transition-colors"
                >
                  Ninety5 Studio
                </a>
                . Bridging low-level AOSP kernel performance with tactile Next.js interfaces
              </p>

              {/* Action Pair */}
              <div className="flex flex-wrap items-center gap-3.5 mb-10">
                <a
                  href="#contact"
                  className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-accent-primary text-[#09090B] px-7 font-heading text-xs font-medium tracking-[0.04em] hover:bg-foreground transition-colors duration-150 active:scale-[0.98]"
                >
                  Start a Project
                  <ArrowRight
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-150"
                    aria-hidden="true"
                  />
                </a>

                <Link
                  href="/work"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-border-strong bg-surface hover:bg-surface-hover hover:border-foreground text-foreground px-7 font-heading text-xs font-medium tracking-[0.04em] transition-colors duration-150 active:scale-[0.98]"
                >
                  Selected Work
                  <ArrowUpRight className="w-4 h-4 text-text-muted" aria-hidden="true" />
                </Link>
              </div>
            </FadeUp>

            {/* Hairline-Divided Discipline Strip */}
            <FadeUp delay={0.2} className="w-full">
              <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-border-subtle pt-5 gap-4 sm:gap-0 sm:divide-x sm:divide-border-subtle">
                {disciplines.map((item, idx) => (
                  <div
                    key={item.title}
                    className={`${idx > 0 ? "sm:pl-5" : ""} ${idx < 2 ? "sm:pr-5" : ""}`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-[11px] text-accent-primary">
                        {item.index}
                      </span>
                      <span className="font-heading text-sm font-semibold text-foreground">
                        {item.title}
                      </span>
                    </div>
                    <p className="font-mono text-xs text-text-muted">{item.detail}</p>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>

          {/* RIGHT: Editorial Portrait Dossier */}
          <div className="lg:col-span-5">
            <FadeUp delay={0.18}>
              <div className="rounded-2xl bg-surface border border-border-subtle overflow-hidden">
                {/* Top Metadata Bar */}
                <div className="px-4 py-3 border-b border-border-subtle flex items-center justify-between font-mono text-[11px] tracking-[0.04em] text-text-muted bg-inset">
                  <span>Fig. 01 // Operator</span>
                  <span className="text-foreground">13.08°N · 80.27°E</span>
                </div>

                {/* Portrait Image */}
                <div className="relative aspect-[4/4.4] sm:aspect-[4/4.3] w-full overflow-hidden bg-inset group">
                  <Image
                    src="/profile.webp"
                    alt="Mohammed Rayyan M — Founder of Ninety5 Studio"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-bottom grayscale contrast-110 group-hover:grayscale-0 transition-[filter] duration-500 ease-out"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-surface via-surface/40 to-transparent"
                  />
                </div>

                {/* Bottom Architectural Caption Table */}
                <div className="grid grid-cols-3 divide-x divide-border-subtle border-t border-border-subtle bg-surface">
                  <div className="px-4 py-3">
                    <span className="block font-mono text-[11px] tracking-[0.04em] text-text-muted">
                      Origin
                    </span>
                    <span className="font-heading text-sm font-medium text-foreground">
                      2008
                    </span>
                  </div>
                  <div className="px-4 py-3">
                    <span className="block font-mono text-[11px] tracking-[0.04em] text-text-muted">
                      Base
                    </span>
                    <span className="font-heading text-sm font-medium text-foreground">
                      Chennai, IN
                    </span>
                  </div>
                  <div className="px-4 py-3">
                    <span className="block font-mono text-[11px] tracking-[0.04em] text-text-muted">
                      Studio
                    </span>
                    <span className="font-heading text-sm font-medium text-accent-primary">
                      Ninety5
                    </span>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
