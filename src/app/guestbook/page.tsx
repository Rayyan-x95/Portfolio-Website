import { PageHeader } from "@/components/ui/PageHeader";
import { Metadata } from "next";
import { JsonLd } from "@/components/SEO/JsonLd";
import { GuestbookClient } from "@/components/sections/GuestbookClient";

export const metadata: Metadata = {
  title: "Digital Guestbook",
  description: "Leave a transmission, sign the wall, or connect directly with Mohammed Rayyan M (@rayyan-x95) on his digital workspace guestbook.",
  openGraph: {
    title: "Digital Guestbook | Mohammed Rayyan M",
    description: "Leave a transmission, sign the wall, or connect directly with Mohammed Rayyan M.",
    url: "https://rayyan.ninety5.in/guestbook",
    type: "website",
    images: [
      {
        url: "https://rayyan.ninety5.in/og-image.png",
        width: 1024,
        height: 682,
        alt: "Digital Guestbook | Mohammed Rayyan M",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Guestbook | Mohammed Rayyan M",
    description: "Leave a transmission, sign the wall, or connect directly with Mohammed Rayyan M.",
    creator: "@rayyan_x95",
    images: ["https://rayyan.ninety5.in/og-image.png"],
  },
  alternates: {
    canonical: "https://rayyan.ninety5.in/guestbook",
  }
};

export default function GuestbookPage() {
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
        "name": "Guestbook",
        "item": "https://rayyan.ninety5.in/guestbook"
      }
    ]
  };

  return (
    <main className="flex min-h-screen flex-col w-full bg-notebook">
      <JsonLd data={breadcrumbSchema} />
      <PageHeader
        eyebrow="Guestbook"
        title="Guestbook"
        description="Leave a quick signature, feedback on an article, or a hello from your corner of the internet."
      />
      <GuestbookClient />

      {/* Crawlable context — explains how the wall actually works */}
      <section className="pb-12 md:pb-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl border-t-[1.5px] border-border-subtle pt-8">
            <h2 className="font-pixel-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-foreground mb-3">
              How this wall works
            </h2>
            <p className="text-base text-text-secondary leading-relaxed mb-2">
              Signature notes are saved in your own browser&apos;s local storage — a private
              scratch wall, not a server database. Nothing you post here is transmitted, and
              clearing your browser data removes it.
            </p>
            <p className="text-base text-text-secondary leading-relaxed">
              For a message that actually reaches me — feedback on an article, a project brief,
              or a hello — use the{" "}
              <a href="/contact" className="font-bold text-foreground underline decoration-accent-primary decoration-2 underline-offset-4 hover:text-accent-primary transition-colors">
                contact form
              </a>{" "}
              or email rayyan@ninety5.in directly.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
