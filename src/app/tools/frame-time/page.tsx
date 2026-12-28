import { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { JsonLd } from "@/components/SEO/JsonLd";
import { FadeUp } from "@/components/ui/FadeUp";
import { FrameTimeCalculator } from "@/components/tools/FrameTimeCalculator";

export const metadata: Metadata = {
  title: "Frame-Time Calculator: Jank Metrics",
  description: "Free Android performance tool: paste frame-time samples to get p50/p90/p99, jank rate, severe-jank rate, and dropped-frame estimates against your vsync budget.",
  openGraph: {
    title: "Frame-Time Calculator | Mohammed Rayyan M",
    description: "Paste frame-time samples and get percentile, jank-rate, and dropped-frame metrics — the benchmarks that actually matter for UI smoothness.",
    url: "https://rayyan.ninety5.in/tools/frame-time",
    type: "website",
    images: [
      {
        url: "https://rayyan.ninety5.in/og-image.png",
        width: 1024,
        height: 682,
        alt: "Frame-Time Calculator — jank and stutter metrics",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Frame-Time Calculator | Mohammed Rayyan M",
    description: "Paste frame-time samples and get percentile, jank-rate, and dropped-frame metrics.",
    creator: "@rayyan_x95",
    images: ["https://rayyan.ninety5.in/og-image.png"],
  },
  alternates: {
    canonical: "https://rayyan.ninety5.in/tools/frame-time",
  },
};

const toolFaqs = [
  {
    q: "What counts as a jank frame?",
    a: "Any frame whose render time exceeds the display's vsync budget by more than 5% — 16.67 ms at 60 Hz, 11.1 ms at 90 Hz, or 8.33 ms at 120 Hz (the tolerance absorbs reported rounding, since tools report a nominal 60 Hz frame as 16.7 ms). Frames over three budgets are counted as severe jank, the stalls users actually perceive.",
  },
  {
    q: "How do I collect frame times on Android?",
    a: "Use adb shell dumpsys gfxinfo <package> framestats for a quick sample, or capture a Perfetto trace with the actual frame timeline for production-grade data. Thirty to sixty seconds of steady interaction after a warm-up is a sound window.",
  },
  {
    q: "Which percentile should I judge smoothness by?",
    a: "p99 and the severe-jank rate. Averages and p50 hide the single 80 ms stalls that read as stutters; two kernels can share a mean frame time and differ wildly at the tail.",
  },
];

export default function FrameTimeToolPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://rayyan.ninety5.in",
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Frame-Time Calculator",
        "item": "https://rayyan.ninety5.in/tools/frame-time",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": toolFaqs.map((item) => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.a,
      },
    })),
  };

  return (
    <main className="flex min-h-screen flex-col w-full bg-notebook">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
      <PageHeader
        eyebrow="Free Tool"
        title="Frame-Time Calculator"
        description="Measure jank the way users feel it — percentiles, severe-jank rate, and dropped frames against your real vsync budget."
      />

      <section className="py-10 md:py-14">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <FrameTimeCalculator />
        </div>
      </section>

      {/* Methodology — crawlable context and honesty about the math */}
      <section className="py-12 md:py-16 border-t-[1.5px] border-border-subtle">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5">
              <FadeUp>
                <span className="block font-hand text-2xl sm:text-3xl text-accent-primary mb-1">
                  methodology
                </span>
                <h2 className="font-pixel-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-foreground mb-4">
                  Why frame times, not FPS
                </h2>
                <p className="text-base text-text-secondary leading-relaxed max-w-[52ch]">
                  Average FPS smooths away exactly the moments users notice. A kernel patch that turns
                  steady 16.7 ms frames into a mix of 8 ms and 40 ms frames keeps the same average while
                  feeling twice as bad. Percentiles and severe-jank rate expose that; the mean never does.
                </p>
              </FadeUp>
            </div>

            <div className="lg:col-span-7 border-t-[1.5px] border-border-subtle lg:border-t-0">
              <FadeUp delay={0.05}>
                <dl className="divide-y-[1.5px] divide-border-subtle">
                  {toolFaqs.map((item) => (
                    <div key={item.q} className="py-5">
                      <dt className="font-sans text-lg font-bold tracking-tight text-foreground mb-1.5">
                        {item.q}
                      </dt>
                      <dd className="text-sm md:text-base text-text-secondary leading-relaxed max-w-[65ch]">
                        {item.a}
                      </dd>
                    </div>
                  ))}
                </dl>
              </FadeUp>
              <FadeUp delay={0.1}>
                <p className="mt-6 text-sm text-text-secondary leading-relaxed max-w-[62ch]">
                  Everything runs locally in your browser — samples never leave the page. The full
                  capture-and-compare protocol lives in{" "}
                  <Link href="/blog/android-kernel-benchmarks-measure-jank-not-fps" className="font-bold text-foreground underline decoration-accent-primary decoration-2 underline-offset-4 hover:text-accent-primary transition-colors">
                    Kernel Benchmarks: Measure Jank, Not FPS
                  </Link>
                  , and a one-page Kernel Change Evaluation Checklist is available on request via{" "}
                  <Link href="/contact" className="font-bold text-foreground underline decoration-accent-primary decoration-2 underline-offset-4 hover:text-accent-primary transition-colors">
                    the contact form
                  </Link>
                  .
                </p>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
