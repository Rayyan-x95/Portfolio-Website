import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeUp } from "@/components/ui/FadeUp";
import { WashiTape } from "@/components/ui/PaperAccents";

const profileSpecs = [
  { label: "Location", value: "Chennai, India", bg: "bg-sticker-mint" },
  { label: "Studio", value: "Ninety5", href: "https://www.ninety5.in", bg: "bg-mat-yellow" },
  { label: "Specialty", value: "AOSP & Next.js", bg: "bg-sticker-sky" },
  { label: "Education", value: "B.E. CS", bg: "bg-sticker-blush" },
];

export function About() {
  return (
    <section className="py-12 md:py-16 border-b-[1.5px] border-border-subtle">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="relative flex flex-col lg:flex-row gap-6 items-start">
          {/* Colored Left-Margin Mini Tabs (Exact Reference Image 1 ABOUT Page) */}
          <div className="flex lg:flex-col gap-2 shrink-0 lg:pt-8">
            <span className="px-3 py-1 bg-mat-yellow border-[1.5px] border-foreground font-mono text-[10px] font-bold uppercase tracking-[0.04em] text-foreground sticker-shadow">
              01 Bio
            </span>
            <Link
              href="#trajectory"
              className="px-3 py-1 bg-folder-pink border-[1.5px] border-foreground font-mono text-[10px] font-bold uppercase tracking-[0.04em] text-foreground hover:-translate-x-0.5 transition-transform sticker-shadow"
            >
              02 Path
            </Link>
            <Link
              href="/uses"
              className="px-3 py-1 bg-folder-blue border-[1.5px] border-foreground font-mono text-[10px] font-bold uppercase tracking-[0.04em] text-white hover:-translate-x-0.5 transition-transform sticker-shadow"
            >
              03 Gear
            </Link>
          </div>

          {/* Main Yellow-Tabbed Bio Card */}
          <div className="flex-1 w-full">
            <div className="inline-block px-4 py-1 bg-mat-yellow border-[1.5px] border-b-0 border-foreground font-mono text-[11px] font-bold uppercase tracking-[0.05em] text-foreground">
              Main Bio
            </div>
            <div className="bg-surface border-[1.5px] border-foreground p-6 sm:p-10 shadow-[6px_6px_0_rgba(23,25,30,0.14)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-8 space-y-6">
                <FadeUp>
                  <p className="font-hand text-[26px] sm:text-[32px] leading-[1.3] text-foreground max-w-[44ch]">
                    I&apos;m a creative technologist who gets a little too excited about making fast, complicated systems feel simple. I care about the small details, the edge cases everyone forgets, and shipping work that holds up under real load.
                  </p>
                </FadeUp>

                <FadeUp delay={0.08}>
                  <div className="space-y-4 text-sm sm:text-base text-text-secondary leading-relaxed max-w-[62ch] pt-4 border-t border-border-subtle">
                    <p>
                      As Founder &amp; Lead Designer of{" "}
                      <a
                        href="https://www.ninety5.in"
                        target="_blank"
                        rel="me noopener noreferrer"
                        className="text-foreground font-bold underline decoration-mat-yellow decoration-3 underline-offset-4 hover:decoration-folder-blue transition-colors"
                      >
                        Ninety5 Studio
                      </a>
                      , I lead custom AOSP kernel tuning and full-stack Next.js builds—bringing hardware profiling rigor into typography, layout grids, and motion choreography.
                    </p>
                    <p>
                      Minimalism to me isn&apos;t stripping interfaces bare; it&apos;s removing friction until every control, rule, and transition carries clear intent.
                    </p>
                  </div>
                </FadeUp>

                <FadeUp delay={0.14}>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
                    {profileSpecs.map((spec) => (
                      <div
                        key={spec.label}
                        className={`p-3.5 ${spec.bg} border-[1.5px] border-foreground`}
                      >
                        <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.04em] text-foreground/75 mb-1">
                          {spec.label}
                        </span>
                        {spec.href ? (
                          <a
                            href={spec.href}
                            target="_blank"
                            rel="me noopener noreferrer"
                            className="inline-flex items-center gap-1 font-sans text-sm font-extrabold text-foreground hover:text-folder-blue transition-colors"
                          >
                            {spec.value}
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <p className="font-sans text-sm font-extrabold text-foreground">
                            {spec.value}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </FadeUp>
              </div>

              {/* Right Taped Polaroid */}
              <FadeUp delay={0.12} className="lg:col-span-4 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[260px] bg-paper p-2.5 pb-5 border-[1.5px] border-foreground shadow-[5px_6px_0_rgba(23,25,30,0.14)] rotate-2 hover:rotate-0 transition-transform duration-200">
                  <WashiTape
                    tone="mint"
                    rotate={-7}
                    className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-16"
                  />
                  <div className="relative aspect-[3/3.6] overflow-hidden border border-foreground/20 bg-inset">
                    <Image
                      src="/profile.webp"
                      alt="Mohammed Rayyan M standing against misty green hills"
                      fill
                      sizes="260px"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="pt-2.5 flex items-center justify-between px-1">
                    <span className="font-hand text-xl font-semibold text-foreground leading-none">
                      rayyan m
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase text-text-muted">
                      Est. 2008
                    </span>
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
