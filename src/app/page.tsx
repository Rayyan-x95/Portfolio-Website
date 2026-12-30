import { Hero } from "@/components/sections/Hero";
import { ScrollTapeTicker } from "@/components/ui/MotionPrimitives";
import { Stats } from "@/components/sections/Stats";
import { StackedFolders } from "@/components/sections/StackedFolders";
import { WorksSection } from "@/components/sections/WorksSection";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { PlaygroundPreview } from "@/components/sections/PlaygroundPreview";
import { Contact } from "@/components/sections/Contact";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";
import { FadeUp } from "@/components/ui/FadeUp";
import { JsonLd } from "@/components/SEO/JsonLd";

const homeFaqs = [
  {
    q: "Who is Mohammed Rayyan M?",
    a: "Mohammed Rayyan M (@rayyan-x95) is the Founder of Ninety5 (ninety5.in), a Creative Technologist, AOSP Kernel Developer, and UI/UX Designer based in Chennai, India.",
  },
  {
    q: "What is Ninety5 and who founded it?",
    a: "Ninety5 (ninety5.in) is a premium creative studio founded by Mohammed Rayyan M in Chennai, India. It specialises in AOSP development, ROM optimisation, UI/UX design, and cinematic digital experiences.",
  },
  {
    q: "What are Mohammed Rayyan M's primary skills and technologies?",
    a: "Android Open Source Project (AOSP) development, Linux kernel tuning, Next.js, React 19, TypeScript, Kotlin, Jetpack Compose, and physics-based motion design with Framer Motion.",
  },
  {
    q: "Where can I find Mohammed Rayyan M's social profiles?",
    a: "GitHub (https://github.com/rayyan-x95), LinkedIn (https://www.linkedin.com/in/mohrayyan/), Instagram (https://www.instagram.com/rayyan.x95), Telegram (https://t.me/rayyan_x95), Twitter/X (https://x.com/rayyan_x95), and his studio at https://www.ninety5.in.",
  },
];

export default function Home() {
  const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": "https://rayyan.ninety5.in/#profilepage",
    "url": "https://rayyan.ninety5.in",
    "name": "Mohammed Rayyan M - Creative Technologist & Designer",
    "mainEntity": {
      "@id": "https://rayyan.ninety5.in/#person"
    }
  };

  const homeFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <main className="flex min-h-screen flex-col w-full bg-notebook">
      <JsonLd data={profilePageSchema} />
      <JsonLd data={homeFaqSchema} />
      <Hero />
      <ScrollTapeTicker />
      <Stats />
      <StackedFolders limit={5} />

      {/* Projects — 6 Additional Builds (No Duplication with 5 Flagship Folders Above) */}
      <section id="work" className="py-12 md:py-16 border-b-[1.5px] border-border-subtle">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <FadeUp>
              <span className="block font-hand text-2xl sm:text-3xl text-text-secondary leading-none mb-1">
                more builds
              </span>
              <h2 className="font-pixel-display text-fluid-title font-bold uppercase tracking-tight text-foreground leading-none">
                Projects
              </h2>
            </FadeUp>

            <FadeUp delay={0.05}>
              <Link
                href="/work"
                className="group inline-flex min-h-[42px] items-center gap-2.5 pl-2 pr-5 bg-folder-ink hover:bg-folder-blue text-white border-[1.5px] border-foreground font-mono text-xs font-bold uppercase tracking-[0.05em] transition-colors sticker-shadow"
              >
                <span className="w-6 h-6 bg-mat-yellow text-foreground flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
                View All 11
              </Link>
            </FadeUp>
          </div>
          <WorksSection
            excludeIds={["ujrat", "titan", "educard", "ninety5", "habitate"]}
            enableFilter
            compact
          />
        </div>
      </section>

      <AboutPreview />
      <ServicesPreview />
      <PlaygroundPreview />

      {/* Quick Answers FAQ Ledger */}
      <section className="py-12 md:py-16 border-b-[1.5px] border-border-subtle">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <FadeUp>
                <span className="block font-hand text-2xl sm:text-3xl text-folder-blue mb-1">
                  quick answers
                </span>
                <h2 className="font-pixel-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-foreground mb-4">
                  FAQ Ledger
                </h2>
                <p className="text-base text-text-secondary leading-relaxed max-w-[40ch]">
                  Key context on Ninety5 Studio, engineering specialties, and verified channels.
                </p>
              </FadeUp>
            </div>

            <div className="lg:col-span-7 border-t-[1.5px] border-border-subtle">
              {homeFaqs.map((item) => (
                <details
                  key={item.q}
                  className="group border-b-[1.5px] border-border-subtle py-5 [&_summary::-webkit-details-marker]:hidden"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 py-1 text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-folder-blue rounded-sm">
                    <h3 className="font-sans text-lg md:text-xl font-bold tracking-tight group-hover:text-folder-blue transition-colors">
                      {item.q}
                    </h3>
                    <span className="relative w-8 h-8 bg-surface border-[1.5px] border-foreground flex items-center justify-center shrink-0 group-hover:bg-mat-yellow transition-colors">
                      <Plus className="w-4 h-4 block group-open:hidden" aria-hidden="true" />
                      <Minus className="w-4 h-4 hidden group-open:block" aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="mt-3 text-sm md:text-base text-text-secondary leading-relaxed max-w-[65ch]">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Contact />
    </main>
  );
}
