import { PageHeader } from "@/components/ui/PageHeader";
import { Metadata } from "next";
import { JsonLd } from "@/components/SEO/JsonLd";
import { LinksDirectory } from "@/components/sections/LinksDirectory";

export const metadata: Metadata = {
  title: "Official Social Links & Profiles",
  description: "Direct access to verified official profiles of Mohammed Rayyan M (@rayyan-x95) across GitHub, LinkedIn, Instagram, Telegram, Twitter/X, and Ninety5 Studio.",
  openGraph: {
    title: "Official Links & Profiles | Mohammed Rayyan M",
    description: "Verified official profiles and social media directory for Mohammed Rayyan M (@rayyan-x95).",
    url: "https://rayyan.ninety5.in/links",
    type: "profile",
    images: [
      {
        url: "https://rayyan.ninety5.in/profile.webp",
        width: 1200,
        height: 1600,
        alt: "Official Links & Profiles | Mohammed Rayyan M",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Official Links & Profiles | Mohammed Rayyan M",
    description: "Verified official profiles and social media directory for Mohammed Rayyan M (@rayyan-x95).",
    creator: "@rayyan_x95",
    images: ["https://rayyan.ninety5.in/profile.webp"],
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
    <main className="flex min-h-screen flex-col w-full pb-16">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={linksSchema} />
      <PageHeader
        eyebrow="Links"
        title="Links"
        description="Verified social profiles, developer channels, and direct contact endpoints for Mohammed Rayyan M."
      />
      <LinksDirectory />
    </main>
  );
}
