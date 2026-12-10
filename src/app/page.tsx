import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { WorksSection } from "@/components/sections/WorksSection";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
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
    a: "Android Open Source Project (AOSP) development, Linux kernel tuning, Next.js 15, React 19, TypeScript, Kotlin, Jetpack Compose, and cinematic GSAP motion design.",
  },
  {
    q: "Where can I find Mohammed Rayyan M's social profiles?",
    a: "GitHub (https://github.com/rayyan-x95), LinkedIn (https://www.linkedin.com/in/mohrayyan/), Instagram (https://www.instagram.com/rayyan.x95), Telegram (https://t.me/rayyan_x95), Twitter/X (https://x.com/rayyan_x95), and his studio at https://www.ninety5.in.",
  },
];

export default function Home() {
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
    <main className="flex min-h-screen flex-col w-full">
      <JsonLd data={homeFaqSchema} />
      <Hero />
      <Stats />

      {/* Selected Work Band */}
      <section className="pt-20 md:pt-28 pb-12">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-6 border-b border-border-subtle">
            <div className="lg:col-span-7">
              <FadeUp>
                <span className="block font-mono text-xs tracking-[0.04em] text-accent-primary mb-3">
                  02 // Selected Work
                </span>
                <h2 className="font-heading text-fluid-title font-medium tracking-tight text-foreground">
                  Featured Builds
                </h2>
              </FadeUp>
            </div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <FadeUp delay={0.06}>
                <Link
                  href="/work"
                  className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-surface border border-border-strong hover:bg-foreground hover:text-[#09090B] px-6 font-heading text-xs font-medium tracking-[0.04em] text-foreground transition-colors duration-150"
                >
                  View All 10 Projects
                  <ArrowRight
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-150"
                    aria-hidden="true"
                  />
                </Link>
              </FadeUp>
            </div>
          </div>
        </div>
        <WorksSection limit={4} />
      </section>

      <AboutPreview />
      <ServicesPreview />

      {/* Structured FAQ Section */}
      <section className="py-20 md:py-28 border-t border-border-subtle bg-inset">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <FadeUp>
                <span className="block font-mono text-xs tracking-[0.04em] text-accent-primary mb-3">
                  05 // Quick Answers
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-medium tracking-tight text-foreground mb-4">
                  Frequently Asked Questions
                </h2>
                <p className="text-base text-text-secondary leading-relaxed max-w-[40ch]">
                  Key context on Ninety5 Studio, engineering specialties, and verified channels.
                </p>
              </FadeUp>
            </div>

            <div className="lg:col-span-7 border-t border-border-subtle">
              {homeFaqs.map((item) => (
                <details
                  key={item.q}
                  className="group border-b border-border-subtle py-5 [&_summary::-webkit-details-marker]:hidden"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 py-1 text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary rounded-md">
                    <h3 className="font-heading text-lg md:text-xl font-semibold tracking-tight group-hover:text-accent-primary transition-colors">
                      {item.q}
                    </h3>
                    <span className="relative w-5 h-5 shrink-0 text-text-muted group-hover:text-foreground transition-colors">
                      <Plus className="absolute inset-0 w-5 h-5 opacity-100 group-open:opacity-0 transition-opacity" aria-hidden="true" />
                      <Minus className="absolute inset-0 w-5 h-5 opacity-0 group-open:opacity-100 transition-opacity" aria-hidden="true" />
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
