import { PageHeader } from "@/components/ui/PageHeader";
import { Contact } from "@/components/sections/Contact";
import { Metadata } from "next";
import { JsonLd } from "@/components/SEO/JsonLd";
import { TerminalWrapper } from "@/components/sections/TerminalWrapper";

export const metadata: Metadata = {
  title: "Contact — Start a Project",
  description: "Initiate transmission with Mohammed Rayyan M (@rayyan-x95). Open for AOSP engineering, custom ROM work, and cinematic product design collaborations.",
  openGraph: {
    title: "Contact Mohammed Rayyan M | Direct Transmission",
    description: "Get in touch with Mohammed Rayyan M for new engineering projects, design systems, and digital product inquiries.",
    url: "https://rayyan.ninety5.in/contact",
    type: "website",
    images: [
      {
        url: "https://rayyan.ninety5.in/og-image.png",
        width: 1024,
        height: 682,
        alt: "Contact Mohammed Rayyan M — Ninety5 Studio",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Mohammed Rayyan M | Direct Transmission",
    description: "Get in touch with Mohammed Rayyan M for new engineering projects, design systems, and digital product inquiries.",
    creator: "@rayyan_x95",
    images: ["https://rayyan.ninety5.in/og-image.png"],
  },
  alternates: {
    canonical: "https://rayyan.ninety5.in/contact",
  }
};

export default function ContactPage() {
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
        "name": "Contact",
        "item": "https://rayyan.ninety5.in/contact"
      }
    ]
  };

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": "https://rayyan.ninety5.in/contact#contactpage",
    "name": "Contact Mohammed Rayyan M",
    "url": "https://rayyan.ninety5.in/contact",
    "mainEntity": {
      "@id": "https://rayyan.ninety5.in/#person"
    }
  };

  return (
    <main className="flex min-h-screen flex-col w-full bg-notebook">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={contactSchema} />
      <PageHeader
        eyebrow="Contact"
        title="Let's Talk"
        description="Have a system, product, or design challenge in mind? Open for select engineering builds and technical audits."
      />
      <TerminalWrapper />
      <Contact />

      {/* Crawlable context — sets expectations before the visitor writes */}
      <section className="py-12 md:py-16 border-t-[1.5px] border-border-subtle">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-pixel-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-foreground mb-4">
              What makes a reply fast
            </h2>
            <ul className="space-y-3 text-base text-text-secondary leading-relaxed">
              <li className="flex gap-3">
                <span className="font-mono text-xs font-bold text-accent-primary shrink-0 mt-1">01</span>
                <span>State the scope and timeline — a kernel sprint, a full product build, or a one-week audit each need different calendars.</span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs font-bold text-accent-primary shrink-0 mt-1">02</span>
                <span>Link the repo, Figma file, or device details. Concrete artifacts turn a scoping call into a fixed quote.</span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs font-bold text-accent-primary shrink-0 mt-1">03</span>
                <span>Share the budget range if you have one. Engagements are milestone-based, and alignment up front saves everyone a round.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
