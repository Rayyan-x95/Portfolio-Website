import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { WorksSection } from "@/components/sections/WorksSection";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { Contact } from "@/components/sections/Contact";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeUp } from "@/components/ui/FadeUp";
import { JsonLd } from "@/components/SEO/JsonLd";

export default function Home() {
  const homeFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Who is Mohammed Rayyan M?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Mohammed Rayyan M (M Mohammed Rayyan / @rayyan-x95) is the Founder of Ninety5 (ninety5.in), a Creative Technologist, AOSP Kernel Developer, and UI/UX Designer based in Chennai, India."
        }
      },
      {
        "@type": "Question",
        "name": "What is Ninety5 and who founded it?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ninety5 (ninety5.in) is a premium creative studio founded by Mohammed Rayyan M in Chennai, India. It specialises in AOSP development, ROM optimisation, UI/UX design, and cinematic digital experiences."
        }
      },
      {
        "@type": "Question",
        "name": "What are Mohammed Rayyan M's primary skills and technologies?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Mohammed Rayyan M, Founder of Ninety5 (ninety5.in), specialises in Android Open Source Project (AOSP) development, Linux kernel tuning, Next.js 15, React 19, TypeScript, Kotlin, Jetpack Compose, and cinematic GSAP motion design."
        }
      },
      {
        "@type": "Question",
        "name": "Where can I find Mohammed Rayyan M's social profiles?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Mohammed Rayyan M's official profiles: GitHub (https://github.com/rayyan-x95), LinkedIn (https://www.linkedin.com/in/mohrayyan/), Instagram (https://www.instagram.com/rayyan.x95), Telegram (https://t.me/rayyan_x95), Twitter/X (https://x.com/rayyan_x95), and his studio at https://www.ninety5.in."
        }
      }
    ]
  };

  return (
    <main className="flex min-h-screen flex-col w-full selection:bg-accent-primary selection:text-black pb-24">
      <JsonLd data={homeFaqSchema} />
      <Hero />
      <Stats />
      
      <div className="pt-24 relative">
        <div className="container mx-auto max-w-7xl px-4 md:px-6 mb-12">
          <FadeUp>
            <p className="font-heading text-sm font-medium tracking-[0.2em] text-text-muted uppercase">
              {"// Selected Work"}
            </p>
          </FadeUp>
        </div>
        <WorksSection limit={4} />
        <section className="pb-32 px-4 md:px-6 relative flex justify-center">
          <FadeUp>
            <Link href="/work" className="group inline-flex items-center gap-4 bg-white text-black px-8 py-4 rounded-full font-heading text-xl uppercase tracking-widest hover:bg-accent-primary transition-colors duration-500">
              View All Work
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-500" />
            </Link>
          </FadeUp>
        </section>
      </div>

      <AboutPreview />
      <ServicesPreview />
      <section className="py-12 md:py-20 px-4 md:px-6 bg-black">
        <div className="container mx-auto max-w-4xl">
          <FadeUp>
            <h2 className="font-heading text-2xl md:text-4xl font-bold text-white uppercase tracking-tighter mb-8">Frequently Asked Questions</h2>
          </FadeUp>
          <dl className="space-y-8">
            {[
              ["Who is Mohammed Rayyan M?", "Mohammed Rayyan M (M Mohammed Rayyan / @rayyan-x95) is the Founder of Ninety5 (ninety5.in), a Creative Technologist, AOSP Kernel Developer, and UI/UX Designer based in Chennai, India."],
              ["What is Ninety5 and who founded it?", "Ninety5 (ninety5.in) is a premium creative studio founded by Mohammed Rayyan M in Chennai, India. It specialises in AOSP development, ROM optimisation, UI/UX design, and cinematic digital experiences."],
              ["What are Mohammed Rayyan M's primary skills and technologies?", "Android Open Source Project (AOSP) development, Linux kernel tuning, Next.js 15, React 19, TypeScript, Kotlin, Jetpack Compose, and cinematic GSAP motion design."],
              ["Where can I find Mohammed Rayyan M's social profiles?", "GitHub (https://github.com/rayyan-x95), LinkedIn (https://www.linkedin.com/in/mohrayyan/), Instagram (https://www.instagram.com/rayyan.x95), Telegram (https://t.me/rayyan_x95), Twitter/X (https://x.com/rayyan_x95), and his studio at https://www.ninety5.in."],
            ].map(([q, a]) => (
              <FadeUp key={q}>
                <div>
                  <dt className="text-lg font-heading font-bold text-white">{q}</dt>
                  <dd className="mt-2 text-text-muted leading-relaxed">{a}</dd>
                </div>
              </FadeUp>
            ))}
          </dl>
        </div>
      </section>
      <Contact />
    </main>
  );
}

