import { PageHeader } from "@/components/ui/PageHeader";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Metadata } from "next";
import { JsonLd } from "@/components/SEO/JsonLd";

export const metadata: Metadata = {
  title: "About — Founder of Ninety5",
  description: "Mohammed Rayyan M — Founder of Ninety5, Creative Technologist, AOSP kernel developer & UI/UX designer in Chennai. Background, philosophy, and approach.",
  openGraph: {
    title: "About Mohammed Rayyan M | Founder of Ninety5 · Creative Technologist & Designer",
    description: "Meet Mohammed Rayyan M — Founder of Ninety5 (ninety5.in). AOSP systems architect and UI/UX designer bridging raw performance with cinematic design.",
    url: "https://rayyan.ninety5.in/about",
    type: "profile",
    images: [
      {
        url: "https://rayyan.ninety5.in/og-image.png",
        width: 1024,
        height: 682,
        alt: "Mohammed Rayyan M — Founder of Ninety5, Creative Technologist & Designer",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "About Mohammed Rayyan M | Founder of Ninety5",
    description: "AOSP systems architect, UI/UX designer, and Founder of Ninety5 (ninety5.in). Bridging raw performance with cinematic design.",
    creator: "@rayyan_x95",
    images: ["https://rayyan.ninety5.in/og-image.png"],
  },
  alternates: {
    canonical: "https://rayyan.ninety5.in/about",
  }
};

export default function AboutPage() {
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
        "name": "About Mohammed Rayyan M",
        "item": "https://rayyan.ninety5.in/about"
      }
    ]
  };

  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": "https://rayyan.ninety5.in/about#aboutpage",
    "name": "About Mohammed Rayyan M",
    "url": "https://rayyan.ninety5.in/about",
    "mainEntity": {
      "@id": "https://rayyan.ninety5.in/#person"
    },
    "primaryImageOfPage": "https://rayyan.ninety5.in/profile.webp"
  };

  return (
    <main className="flex min-h-screen flex-col w-full bg-notebook">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={aboutSchema} />
      <PageHeader
        eyebrow="About"
        title="About"
        description="Background, engineering principles, and the path uniting low-level Android systems with tactile UI design."
      />
      <About />
      <Experience />
    </main>
  );
}
