import { PageHeader } from "@/components/ui/PageHeader";
import { FadeUp } from "@/components/ui/FadeUp";
import { Metadata } from "next";
import { JsonLd } from "@/components/SEO/JsonLd";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Ninety5 Studio's privacy policy and data handling protocols.",
  openGraph: {
    title: "Privacy Policy | Ninety5 Studio",
    description: "Ninety5 Studio's privacy policy and data handling protocols.",
    url: "https://rayyan.ninety5.in/privacy",
    type: "website",
    images: [
      {
        url: "https://rayyan.ninety5.in/og-image.png",
        width: 1024,
        height: 682,
        alt: "Privacy Policy | Ninety5 Studio",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Ninety5 Studio",
    description: "Ninety5 Studio's privacy policy and data handling protocols.",
    creator: "@rayyan_x95",
    images: ["https://rayyan.ninety5.in/og-image.png"],
  },
  alternates: {
    canonical: "https://rayyan.ninety5.in/privacy",
  }
};

export default function PrivacyPage() {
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
        "name": "Privacy Policy",
        "item": "https://rayyan.ninety5.in/privacy"
      }
    ]
  };

  const sections = [
    {
      index: "01",
      title: "Data Collection",
      content:
        "We only collect information that you voluntarily provide to us, such as your name and email address when you submit an inquiry. We do not deploy tracking or advertising cookies.",
    },
    {
      index: "02",
      title: "How We Use Your Data",
      content:
        "Your information is used strictly to evaluate project scope, communicate regarding services, and improve internal studio workflows. Personal data is never sold or shared with third-party marketers.",
    },
    {
      index: "03",
      title: "Security Protocols",
      content:
        "Ninety5 Studio applies HTTPS transport encryption and disciplined hosting controls to protect submitted communications.",
    },
    {
      index: "04",
      title: "Your Rights",
      content:
        "You may request access to, correction of, or deletion of your correspondence at any time by writing to rayyan@ninety5.in.",
    },
  ];

  return (
    <main className="flex min-h-screen flex-col w-full pb-16">
      <JsonLd data={breadcrumbSchema} />
      <PageHeader
        eyebrow="Privacy"
        title="Privacy Policy"
        description="How Ninety5 Studio collects, processes, and safeguards information you share."
      />

      <div className="mx-auto max-w-3xl w-full px-4 sm:px-6 pt-12">
        <div className="divide-y divide-border-subtle border-y border-border-subtle">
          {sections.map((section, index) => (
            <FadeUp key={section.title} delay={index * 0.05}>
              <article className="py-8">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-mono text-xs text-accent-primary">
                    {section.index}
                  </span>
                  <h2 className="font-heading text-xl font-medium text-foreground">
                    {section.title}
                  </h2>
                </div>
                <p className="text-base text-text-secondary leading-relaxed max-w-[62ch]">
                  {section.content}
                </p>
              </article>
            </FadeUp>
          ))}
        </div>

        <p className="mt-8 font-mono text-xs text-text-muted tracking-[0.04em]">
          Last Updated: May 2026 // Ninety5 Studio
        </p>
      </div>
    </main>
  );
}
