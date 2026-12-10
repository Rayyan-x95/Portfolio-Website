import { PageHeader } from "@/components/ui/PageHeader";
import { TechStack } from "@/components/sections/TechStack";
import { Metadata } from "next";
import { JsonLd } from "@/components/SEO/JsonLd";
import { Testimonials } from "@/components/sections/Testimonials";
import {
  Plus,
  Minus,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Layout,
  Layers,
} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services & Engineering Solutions",
  description: "AOSP ROM engineering, Linux kernel tuning, UI/UX design systems, and Next.js full-stack development. Custom work — request a proposal.",
  openGraph: {
    title: "Services & Engineering Solutions | Mohammed Rayyan M",
    description: "AOSP ROM engineering, mobile systems optimization, design systems, and modern Next.js development by Mohammed Rayyan M.",
    url: "https://rayyan.ninety5.in/services",
    type: "website",
  },
  alternates: {
    canonical: "https://rayyan.ninety5.in/services",
  },
  twitter: {
    card: "summary_large_image",
    title: "Services & Engineering Solutions | Mohammed Rayyan M",
    description: "AOSP ROM engineering, mobile systems optimization, design systems, and modern Next.js development by Mohammed Rayyan M.",
    creator: "@rayyan_x95",
    images: ["https://rayyan.ninety5.in/og-image.png"],
  },
};

const engagementTiers = [
  {
    name: "Performance & Architecture Audit",
    tagline: "Diagnostic Blueprint",
    description:
      "In-depth code and kernel review isolating UI frame stalls, scheduler bottlenecks, and memory fragmentation.",
    turnaround: "3–5 Business Days",
    features: [
      "Systrace & Perfetto UI latency profiling",
      "Kernel defconfig & EAS scheduler audit",
      "Web Core Vitals & bundle analysis",
      "Actionable 15-page remediation roadmap",
    ],
    cta: "Request Audit",
    recommended: false,
    icon: Cpu,
  },
  {
    name: "Custom AOSP & Kernel Engineering",
    tagline: "Most Requested",
    description:
      "Complete low-level system tuning, EAS task placement optimization, custom thermal drivers, and production ROM builds.",
    turnaround: "2–4 Week Sprints",
    features: [
      "Clang/LLVM optimized custom kernel compilation",
      "ZSTD ZRAM & virtual memory tuning",
      "Qualcomm & Tensor thermal throttling mitigation",
      "Up to 35% frame pacing stability enhancement",
      "Complete source code & build artifact handoff",
    ],
    cta: "Initiate AOSP Project",
    recommended: true,
    icon: Layers,
  },
  {
    name: "Full-Stack Product & UI/UX Craft",
    tagline: "End-to-End Delivery",
    description:
      "Bespoke web and mobile applications engineered with Next.js 15, tokenized design systems, and deliberate motion.",
    turnaround: "4–8 Weeks Delivery",
    features: [
      "Figma interactive prototyping & tokenized handoff",
      "Next.js 15 App Router + React 19 architecture",
      "Hardware-accelerated motion & accessible UI",
      "Strict SEO-AEO & Schema Graph optimization",
      "Production CI/CD deployment & post-launch support",
    ],
    cta: "Build Product",
    recommended: false,
    icon: Layout,
  },
];

export default function ServicesPage() {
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
        "name": "Services",
        "item": "https://rayyan.ninety5.in/services",
      },
    ],
  };

  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": "https://rayyan.ninety5.in/services#services",
    "name": "Services Offered by Ninety5 Studio & Mohammed Rayyan M",
    "description":
      "Professional services spanning system engineering, Android ROM development, and premium UI/UX full-stack development.",
    "url": "https://rayyan.ninety5.in/services",
    "numberOfItems": engagementTiers.length,
    "itemListElement": engagementTiers.map((tier, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Service",
        "name": tier.name,
        "description": tier.description,
        "provider": {
          "@type": ["ProfessionalService", "LocalBusiness"],
          "@id": "https://www.ninety5.in/#organization",
          "name": "Ninety5 Studio",
          "url": "https://www.ninety5.in/",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Chennai",
            "addressRegion": "Tamil Nadu",
            "postalCode": "600001",
            "addressCountry": "IN",
          },
        },
      },
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What services does Mohammed Rayyan M offer?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Mohammed Rayyan M offers three core engineering solutions: custom AOSP ROM and kernel development, end-to-end full-stack Next.js web application engineering, and premium UI/UX design systems with fluid GSAP motion.",
        },
      },
      {
        "@type": "Question",
        "name": "What is the typical turnaround time for an engineering engagement?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Architectural audits take 3–5 business days, custom kernel and AOSP optimization sprints span 2–4 weeks, and comprehensive full-stack product builds typically require 4–8 weeks.",
        },
      },
      {
        "@type": "Question",
        "name": "Do you support custom Android ROM and kernel optimization for specific devices?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We specialize in custom defconfig tuning, EAS scheduler adjustments, Clang compilation, and thermal throttling mitigation across modern Snapdragon, MediaTek, and Tensor platforms.",
        },
      },
      {
        "@type": "Question",
        "name": "How does Ninety5 Studio guarantee project delivery and code quality?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "All engagements follow milestone-based deliverable checkpoints with physical hardware benchmarking, automated linting, 100% type safety, and direct client review before sign-off.",
        },
      },
      {
        "@type": "Question",
        "name": "Can you work with existing engineering teams and codebases?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. We seamlessly integrate with in-house teams, providing specialized systems expertise, clean Git PRs, and detailed architecture decision records (ADRs).",
        },
      },
    ],
  };

  return (
    <main className="flex min-h-screen flex-col w-full pb-12">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={servicesSchema} />
      <JsonLd data={faqSchema} />
      <PageHeader
        eyebrow="Services"
        title="Solutions"
        description="Systems-level Android engineering and full-stack product delivery structured around measurable performance."
      />

      {/* Engagement Tiers */}
      <section className="mx-auto max-w-[1360px] w-full px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7">
            <span className="block font-mono text-xs tracking-[0.04em] text-accent-primary mb-3">
              01 // Engagement Framework
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
              Service Tiers
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-text-secondary leading-relaxed">
              Select the collaboration model matching your roadmap. Every engagement includes milestone checkpoints and direct engineering access.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {engagementTiers.map((tier) => {
            const Icon = tier.icon;
            return (
              <div
                key={tier.name}
                className={`relative flex flex-col justify-between p-7 sm:p-8 rounded-2xl bg-surface border transition-colors duration-200 ${
                  tier.recommended
                    ? "border-accent-primary"
                    : "border-border-subtle hover:border-border-strong"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="w-11 h-11 rounded-xl bg-inset border border-border-subtle flex items-center justify-center text-accent-primary">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs tracking-[0.04em] text-text-muted">
                      {tier.turnaround}
                    </span>
                  </div>

                  <span
                    className={`inline-block font-mono text-xs tracking-[0.04em] mb-2 ${
                      tier.recommended ? "text-accent-primary font-semibold" : "text-accent-secondary"
                    }`}
                  >
                    {tier.tagline}
                  </span>

                  <h3 className="font-heading text-2xl font-medium tracking-tight text-foreground mb-3">
                    {tier.name}
                  </h3>

                  <p className="text-sm text-text-secondary leading-relaxed mb-7">
                    {tier.description}
                  </p>

                  <ul className="space-y-3 pt-6 border-t border-border-subtle mb-8">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-text-secondary"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-accent-primary shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className={`w-full min-h-[48px] rounded-lg font-heading text-xs font-medium tracking-[0.04em] flex items-center justify-center gap-2 transition-colors duration-150 ${
                    tier.recommended
                      ? "bg-accent-primary text-[#09090B] hover:bg-foreground"
                      : "bg-inset border border-border-strong text-foreground hover:bg-foreground hover:text-[#09090B]"
                  }`}
                >
                  <span>{tier.cta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Discovery Banner */}
        <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-inset border border-border-subtle flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-surface border border-border-subtle flex items-center justify-center text-accent-primary shrink-0">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-heading text-lg font-medium text-foreground">
                Zero-Risk Technical Discovery
              </h3>
              <p className="text-sm text-text-secondary mt-1 max-w-[60ch]">
                Every build begins with a clear scoping roadmap. No locked retainers until technical architecture and milestones are aligned.
              </p>
            </div>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center px-6 rounded-lg bg-foreground text-[#09090B] font-heading text-xs font-medium tracking-[0.04em] hover:bg-accent-primary transition-colors shrink-0"
          >
            Book Scoping Call
          </Link>
        </div>
      </section>

      <TechStack />
      <Testimonials />

      {/* FAQ Section */}
      <section className="mx-auto max-w-[1360px] w-full px-4 sm:px-6 lg:px-8 py-20 border-t border-border-subtle">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <span className="block font-mono text-xs tracking-[0.04em] text-accent-primary mb-2">
              FAQ
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="lg:col-span-8 border-t border-border-subtle">
            {faqSchema.mainEntity.map((item) => (
              <details
                key={item.name}
                className="group border-b border-border-subtle py-5 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 py-1 text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary rounded-md">
                  <h3 className="font-heading text-lg md:text-xl font-semibold tracking-tight group-hover:text-accent-primary transition-colors">
                    {item.name}
                  </h3>
                  <span className="relative w-5 h-5 shrink-0 text-text-muted group-hover:text-foreground transition-colors">
                    <Plus className="absolute inset-0 w-5 h-5 opacity-100 group-open:opacity-0 transition-opacity" aria-hidden="true" />
                    <Minus className="absolute inset-0 w-5 h-5 opacity-0 group-open:opacity-100 transition-opacity" aria-hidden="true" />
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-text-secondary text-sm md:text-base max-w-[65ch]">
                  {item.acceptedAnswer.text}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
