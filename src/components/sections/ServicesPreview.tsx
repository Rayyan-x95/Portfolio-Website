import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeUp } from "@/components/ui/FadeUp";

const services = [
  {
    index: "01",
    title: "Full-Stack Engineering",
    desc: "Production Next.js 15 & React 19 web applications built for type safety, resilient state, and sub-second page loads.",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
  },
  {
    index: "02",
    title: "UI/UX & Interaction",
    desc: "Clear information architecture, tactile micro-interactions, and responsive layouts verified across desktop and mobile viewports.",
    tags: ["Figma", "Motion", "WCAG AA"],
  },
  {
    index: "03",
    title: "Design Systems",
    desc: "Tokenized component architectures bridging Figma variables cleanly to Tailwind CSS and reusable React primitives.",
    tags: ["Design Tokens", "Primitives", "Docs"],
  },
  {
    index: "04",
    title: "Mobile & AOSP Kernels",
    desc: "Native Kotlin & Jetpack Compose apps alongside custom Android ROMs, Clang kernel builds, and EAS/ZRAM optimization.",
    tags: ["AOSP", "Linux Kernel", "Kotlin"],
  },
];

export function ServicesPreview() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 md:mb-16">
          <div className="lg:col-span-7">
            <FadeUp>
              <span className="block font-mono text-xs tracking-[0.04em] text-accent-primary mb-3">
                04 // Capabilities
              </span>
              <h2 className="font-heading text-fluid-title font-medium tracking-tight text-foreground">
                Core Services
              </h2>
            </FadeUp>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end">
            <FadeUp delay={0.06}>
              <Link
                href="/services"
                className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-lg border border-border-strong bg-surface hover:bg-foreground hover:text-[#09090B] px-6 font-heading text-xs font-medium tracking-[0.04em] text-foreground transition-colors duration-150"
              >
                Explore Service Tiers
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </FadeUp>
          </div>
        </div>

        {/* Architectural Index List */}
        <div className="border-t border-border-subtle divide-y divide-border-subtle">
          {services.map((service, index) => (
            <FadeUp key={service.index} delay={index * 0.05}>
              <Link
                href="/services"
                className="group grid grid-cols-1 md:grid-cols-12 gap-6 items-center py-8 md:py-10 hover:bg-surface/60 px-2 md:px-4 -mx-2 md:-mx-4 rounded-xl transition-colors duration-150"
              >
                <div className="md:col-span-5 flex items-baseline gap-4 md:gap-6">
                  <span className="font-mono text-xs text-accent-primary shrink-0">
                    {service.index}
                  </span>
                  <h3 className="font-heading text-2xl md:text-3xl font-medium tracking-tight text-foreground group-hover:text-accent-primary transition-colors">
                    {service.title}
                  </h3>
                </div>

                <div className="md:col-span-5">
                  <p className="text-sm md:text-base text-text-secondary leading-relaxed max-w-[46ch]">
                    {service.desc}
                  </p>
                </div>

                <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-3">
                  <div className="flex flex-wrap gap-1.5 md:hidden lg:flex">
                    <span className="px-2.5 py-1 rounded-md bg-surface border border-border-subtle font-mono text-[11px] text-text-muted">
                      {service.tags[0]}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="w-5 h-5 text-text-muted group-hover:text-accent-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-[color,transform] shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
