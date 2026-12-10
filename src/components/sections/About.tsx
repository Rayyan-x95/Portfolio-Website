import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeUp } from "@/components/ui/FadeUp";

const profileSpecs = [
  { label: "Location", value: "Chennai, India" },
  { label: "Studio", value: "Ninety5 (ninety5.in)", href: "https://www.ninety5.in" },
  { label: "Specialty", value: "AOSP & Next.js" },
  { label: "Education", value: "B.E. Computer Science" },
];

export function About() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Portrait Card */}
          <div className="lg:col-span-5">
            <FadeUp>
              <div className="rounded-2xl bg-surface border border-border-subtle overflow-hidden">
                <div className="px-4 py-3 border-b border-border-subtle bg-inset flex items-center justify-between font-mono text-xs tracking-[0.04em] text-text-muted">
                  <span>Fig. 01 // Portrait</span>
                  <span>Est. 2008</span>
                </div>
                <div className="relative aspect-[3/3.6] bg-inset overflow-hidden group">
                  <Image
                    src="/profile.webp"
                    alt="Mohammed Rayyan M"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-bottom grayscale group-hover:grayscale-0 transition-[filter] duration-500"
                  />
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Editorial Bio */}
          <div className="lg:col-span-7 space-y-8">
            <FadeUp delay={0.06}>
              <span className="block font-mono text-xs tracking-[0.04em] text-accent-primary mb-3">
                01 // Designer Who Codes
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-foreground leading-[1.06] mb-6">
                Bridging raw system performance with purposeful visual storytelling.
              </h2>
            </FadeUp>

            <FadeUp delay={0.12}>
              <div className="space-y-5 text-base md:text-lg text-text-secondary leading-relaxed max-w-[62ch]">
                <p>
                  Working at the intersection of systems architecture and product design, I build digital experiences where responsiveness is engineered from the metal up rather than painted on afterward.
                </p>
                <p>
                  As Founder &amp; Lead Designer of{" "}
                  <a
                    href="https://www.ninety5.in"
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="text-foreground font-medium underline decoration-accent-primary/50 hover:decoration-accent-primary underline-offset-4 transition-colors"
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

            <FadeUp delay={0.18}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-border-subtle">
                {profileSpecs.map((spec) => (
                  <div key={spec.label} className="p-4 rounded-xl bg-surface border border-border-subtle">
                    <span className="block font-mono text-[11px] tracking-[0.04em] text-accent-primary mb-1.5">
                      {spec.label}
                    </span>
                    {spec.href ? (
                      <a
                        href={spec.href}
                        target="_blank"
                        rel="me noopener noreferrer"
                        className="inline-flex items-center gap-1 font-heading text-sm font-medium text-foreground hover:text-accent-primary transition-colors"
                      >
                        Ninety5
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <p className="font-heading text-sm font-medium text-foreground">
                        {spec.value}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </FadeUp>

            <FadeUp delay={0.22}>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/work"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-accent-primary text-[#09090B] px-6 font-heading text-xs font-medium tracking-[0.04em] hover:bg-foreground transition-colors"
                >
                  Explore Selected Work
                </Link>
                <Link
                  href="/uses"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border-strong bg-surface px-6 font-heading text-xs font-medium tracking-[0.04em] text-foreground hover:border-foreground transition-colors"
                >
                  View Workstation &amp; Tools
                </Link>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
