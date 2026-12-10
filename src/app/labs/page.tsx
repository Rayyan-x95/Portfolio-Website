import { PageHeader } from "@/components/ui/PageHeader";
import { Metadata } from "next";
import { JsonLd } from "@/components/SEO/JsonLd";
import { LabsGrid } from "@/components/sections/LabsGrid";

export const metadata: Metadata = {
  title: "Labs & Experimental Prototypes",
  description: "Experimental playground of PWA utilities, mobile apps, telemetry dashboards, and WebGL shader prototypes by Mohammed Rayyan M (@rayyan-x95).",
  openGraph: {
    title: "Labs & Experimental Prototypes | Mohammed Rayyan M",
    description: "Experimental research playground featuring PWA utilities, mobile applications, and WebGL prototypes.",
    url: "https://rayyan.ninety5.in/labs",
    type: "website",
    images: [
      {
        url: "https://rayyan.ninety5.in/og-image.png",
        width: 1024,
        height: 682,
        alt: "Labs & Experimental Prototypes | Mohammed Rayyan M",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Labs & Experimental Prototypes | Mohammed Rayyan M",
    description: "Experimental research playground featuring PWA utilities, mobile applications, and WebGL prototypes.",
    creator: "@rayyan_x95",
    images: ["https://rayyan.ninety5.in/og-image.png"],
  },
  alternates: {
    canonical: "https://rayyan.ninety5.in/labs",
  }
};

export default function LabsPage() {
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
        "name": "Labs & Experiments",
        "item": "https://rayyan.ninety5.in/labs"
      }
    ]
  };

  const labsSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": "https://rayyan.ninety5.in/labs#labs",
    "name": "Mohammed Rayyan M's Experimental Labs",
    "description": "Interactive prototypes, software experiments, and micro-tools created by Mohammed Rayyan M.",
    "url": "https://rayyan.ninety5.in/labs",
    "author": {
      "@id": "https://rayyan.ninety5.in/#person"
    }
  };

  return (
    <main className="flex min-h-screen flex-col w-full pb-16">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={labsSchema} />
      <PageHeader
        eyebrow="Labs"
        title="Labs"
        description="Experimental prototypes, WebGL workbenches, and micro-tools exploring performance and interaction."
      />
      <LabsGrid />
    </main>
  );
}
