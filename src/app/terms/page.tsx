import { PageHeader } from "@/components/ui/PageHeader";
import { FadeUp } from "@/components/ui/FadeUp";
import { Metadata } from "next";
import { JsonLd } from "@/components/SEO/JsonLd";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The operational framework and terms of service for Ninety5 Studio.",
  openGraph: {
    title: "Terms & Conditions | Ninety5 Studio",
    description: "The operational framework and terms of service for Ninety5 Studio.",
    url: "https://rayyan.ninety5.in/terms",
    type: "website",
    images: [
      {
        url: "https://rayyan.ninety5.in/og-image.png",
        width: 1024,
        height: 682,
        alt: "Terms & Conditions | Ninety5 Studio",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions | Ninety5 Studio",
    description: "The operational framework and terms of service for Ninety5 Studio.",
    creator: "@rayyan_x95",
    images: ["https://rayyan.ninety5.in/og-image.png"],
  },
  alternates: {
    canonical: "https://rayyan.ninety5.in/terms",
  }
};

export default function TermsPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://rayyan.ninety5.in"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Terms & Conditions",
        "item": "https://rayyan.ninety5.in/terms"
      }
    ]
  };

  const terms = [
    {
      index: "01",
      title: "Service Agreement",
      content:
        "All engineering and design engagements provided by Ninety5 Studio are governed by the deliverables and milestone scope confirmed in each project agreement.",
    },
    {
      index: "02",
      title: "Intellectual Property",
      content:
        "Unless explicitly stated otherwise in writing, custom design systems, source code, and assets created during an engagement transfer upon final milestone settlement.",
    },
    {
      index: "03",
      title: "Platform Usage",
      content:
        "Automated scraping, unauthorized redistribution of published content, or misuse of contact endpoints on this site is prohibited.",
    },
    {
      index: "04",
      title: "Consultation & Scheduling",
      content:
        "Scoping calls and engineering sprint reservations are subject to calendar availability and mutual fit with Ninety5 Studio's technical focus.",
    },
  ];

  return (
    <main className="flex min-h-screen flex-col w-full pb-16">
      <JsonLd data={breadcrumbSchema} />
      <PageHeader
        eyebrow="Terms"
        title="Terms & Conditions"
        description="Operational terms and engagement guidelines for Ninety5 Studio."
      />

      <div className="mx-auto max-w-3xl w-full px-4 sm:px-6 pt-12">
        <div className="divide-y divide-border-subtle border-y border-border-subtle">
          {terms.map((term, index) => (
            <FadeUp key={term.title} delay={index * 0.05}>
              <article className="py-8">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-mono text-xs text-accent-secondary">
                    {term.index}
                  </span>
                  <h2 className="font-heading text-xl font-medium text-foreground">
                    {term.title}
                  </h2>
                </div>
                <p className="text-base text-text-secondary leading-relaxed max-w-[62ch]">
                  {term.content}
                </p>
              </article>
            </FadeUp>
          ))}
        </div>

        <p className="mt-8 font-mono text-xs text-text-muted tracking-[0.04em]">
          Standard Operating Procedure // v1.1
        </p>
      </div>
    </main>
  );
}
