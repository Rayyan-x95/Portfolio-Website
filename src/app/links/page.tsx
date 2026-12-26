import { PageHeader } from "@/components/ui/PageHeader";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/SEO/JsonLd";
import { LinksDirectory } from "@/components/sections/LinksDirectory";

export const metadata: Metadata = {
  title: "Official Links & Profiles",
  description: "Direct access to verified official profiles of Mohammed Rayyan M (@rayyan-x95) across GitHub, LinkedIn, Instagram, Telegram, Twitter/X, and Ninety5 Studio.",
  openGraph: {
    title: "Official Links & Profiles | Mohammed Rayyan M",
    description: "Verified official profiles and social media directory for Mohammed Rayyan M (@rayyan-x95).",
    url: "https://rayyan.ninety5.in/links",
    type: "profile",
    images: [
      {
        url: "https://rayyan.ninety5.in/og-image.png",
        width: 1024,
        height: 682,
        alt: "Official Links & Profiles | Mohammed Rayyan M",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Official Links & Profiles | Mohammed Rayyan M",
    description: "Verified official profiles and social media directory for Mohammed Rayyan M (@rayyan-x95).",
    creator: "@rayyan_x95",
    images: ["https://rayyan.ninety5.in/og-image.png"],
  },
  alternates: {
    canonical: "https://rayyan.ninety5.in/links",
  }
};

export default function LinksPage() {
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
        "name": "Links & Profiles",
        "item": "https://rayyan.ninety5.in/links"
      }
    ]
  };

  const linksSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": "https://rayyan.ninety5.in/links#profilepage",
    "name": "Mohammed Rayyan M - Official Links Directory",
    "url": "https://rayyan.ninety5.in/links",
    "mainEntity": {
      "@id": "https://rayyan.ninety5.in/#person"
    }
  };

  return (
    <main className="flex min-h-screen flex-col w-full bg-notebook">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={linksSchema} />
      <PageHeader
        eyebrow="Links"
        title="Links"
        description="Verified social profiles, developer channels, and direct contact endpoints for Mohammed Rayyan M."
      />
      <LinksDirectory />

      {/* Crawlable context section — gives the directory real editorial depth */}
      <section className="py-12 md:py-16 border-t-[1.5px] border-border-subtle">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-pixel-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-foreground mb-3">
              Prefer email?
            </h2>
            <p className="text-base text-text-secondary leading-relaxed mb-2">
              Every profile above is verified and monitored, but the fastest route for project
              work is direct email: <span className="font-mono font-bold text-foreground">rayyan@ninety5.in</span>.
              Send a short brief — what you are building, your timeline, and the decision you need
              made — and replies land within 24 hours on business days.
            </p>
            <p className="text-sm text-text-muted leading-relaxed mb-5">
              Studio work is published under Ninety5 (ninety5.in); personal engineering notes and
              kernel experiments live on the blog and in Labs.
            </p>
            <Link
              href="/contact"
              className="group inline-flex min-h-[44px] items-center gap-2 px-6 bg-folder-ink hover:bg-folder-blue text-white border-[1.5px] border-foreground font-mono text-xs font-bold uppercase tracking-[0.05em] transition-colors sticker-shadow"
            >
              Open the contact form
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
