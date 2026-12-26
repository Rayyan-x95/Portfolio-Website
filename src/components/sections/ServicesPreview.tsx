import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FadeUp } from "@/components/ui/FadeUp";

const services = [
  {
    index: "01",
    title: "Full-Stack Engineering",
    desc: "Production Next.js & React 19 apps built for type safety, resilient state, and sub-second page loads.",
    tag: "Next.js",
    tabBg: "bg-folder-blue text-white",
  },
  {
    index: "02",
    title: "UI/UX & Interaction",
    desc: "Clear information architecture, tactile micro-interactions, and responsive WCAG AA layouts.",
    tag: "WCAG AA",
    tabBg: "bg-folder-ink text-white",
  },
  {
    index: "03",
    title: "Design Systems",
    desc: "Tokenized component architectures bridging Figma variables cleanly to Tailwind CSS and React primitives.",
    tag: "Tokens",
    tabBg: "bg-mat-yellow text-foreground",
  },
  {
    index: "04",
    title: "Mobile & AOSP Kernels",
    desc: "Native Kotlin & Jetpack Compose apps alongside custom Android ROMs, Clang builds, and EAS/ZRAM tuning.",
    tag: "AOSP",
    tabBg: "bg-folder-pink text-foreground",
  },
];

export function ServicesPreview() {
  return (
    <section className="py-12 md:py-16 border-b-[1.5px] border-border-subtle">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <FadeUp>
            <span className="block font-hand text-2xl sm:text-3xl text-folder-blue leading-none mb-1">
              what I build
            </span>
            <h2 className="font-pixel-display text-fluid-title font-bold uppercase tracking-tight text-foreground leading-none">
              Core Services
            </h2>
          </FadeUp>

          <FadeUp delay={0.05}>
            <Link
              href="/services"
              className="group inline-flex min-h-[42px] items-center gap-2.5 pl-2 pr-5 bg-folder-ink hover:bg-folder-blue text-white border-[1.5px] border-foreground font-mono text-xs font-bold uppercase tracking-[0.05em] transition-colors sticker-shadow"
            >
              <span className="w-6 h-6 bg-mat-yellow text-foreground flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </span>
              Service Tiers
            </Link>
          </FadeUp>
        </div>

        {/* Tight 2×2 Balanced Folder-Header Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {services.map((service, index) => (
            <FadeUp key={service.index} delay={index * 0.04}>
              <Link
                href="/services"
                className="group flex flex-col h-full bg-surface border-[1.5px] border-foreground hover:-translate-y-1 transition-transform sticker-shadow overflow-hidden"
              >
                <div className={`px-5 py-3.5 flex items-center justify-between gap-3 ${service.tabBg} border-b-[1.5px] border-foreground`}>
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-mono text-xs font-bold opacity-85 shrink-0">
                      {service.index}
                    </span>
                    <h3 className="font-sans text-lg sm:text-xl font-extrabold tracking-tight truncate">
                      {service.title}
                    </h3>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </div>

                <div className="p-5 flex items-center justify-between gap-4 flex-1">
                  <p className="text-sm text-text-secondary leading-relaxed max-w-[46ch]">
                    {service.desc}
                  </p>
                  <span className="px-2.5 py-1 bg-inset border border-foreground/30 font-mono text-[10px] font-bold uppercase text-foreground shrink-0">
                    {service.tag}
                  </span>
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
