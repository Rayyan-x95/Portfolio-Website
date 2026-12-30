import { PageHeader } from "@/components/ui/PageHeader";
import { StackedFolders } from "@/components/sections/StackedFolders";
import { WorksSection } from "@/components/sections/WorksSection";
import { Metadata } from "next";
import { JsonLd } from "@/components/SEO/JsonLd";
import { GithubActivity } from "@/components/sections/GithubActivity";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Selected Work & Engineering Projects",
  description: "Curated portfolio of engineering projects, digital products, custom ROM optimizations, and design systems built by Mohammed Rayyan M (@rayyan-x95).",
  openGraph: {
    title: "Selected Work & Engineering Projects | Mohammed Rayyan M",
    description: "Curated portfolio of engineering projects, digital products, custom ROM optimizations, and design systems built by Mohammed Rayyan M.",
    url: "https://rayyan.ninety5.in/work",
    type: "website",
    images: [
      {
        url: "https://rayyan.ninety5.in/og-image.png",
        width: 1024,
        height: 682,
        alt: "Selected Work & Engineering Projects | Mohammed Rayyan M",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Selected Work & Engineering Projects | Mohammed Rayyan M",
    description: "Curated portfolio of engineering projects, digital products, custom ROM optimizations, and design systems built by Mohammed Rayyan M.",
    creator: "@rayyan_x95",
    images: ["https://rayyan.ninety5.in/og-image.png"],
  },
  alternates: {
    canonical: "https://rayyan.ninety5.in/work",
  }
};

export default function WorkPage() {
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
        "name": "Work",
        "item": "https://rayyan.ninety5.in/work"
      }
    ]
  };

  const portfolioSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": "https://rayyan.ninety5.in/work#portfolio",
    "name": "Mohammed Rayyan M's Selected Works",
    "description": "A showcase of custom AOSP engineering, mobile ROM features, design systems, and web application developments by Mohammed Rayyan M.",
    "url": "https://rayyan.ninety5.in/work",
    "author": {
      "@id": "https://rayyan.ninety5.in/#person"
    },
    "creator": {
      "@id": "https://rayyan.ninety5.in/#person"
    },
    "numberOfItems": projects.length,
    "itemListElement": projects.map((project, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "CreativeWork",
        "name": project.title,
        "description": project.description,
        ...(project.url ? { "url": project.url } : {}),
      },
    })),
  };

  return (
    <main className="flex min-h-screen flex-col w-full bg-notebook">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={portfolioSchema} />
      <PageHeader
        eyebrow="Case Study"
        title="Case Studies"
        description="A curated archive of full-stack web applications, native Android systems, and interactive WebGL tooling."
      />
      <StackedFolders limit={5} />
      <section className="py-12 md:py-16 border-b-[1.5px] border-border-subtle">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="block font-hand text-2xl text-folder-blue mb-1">
              full archive
            </span>
            <h2 className="font-pixel-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-foreground">
              All 11 Builds
            </h2>
          </div>
          <WorksSection enableFilter />
        </div>
      </section>
      <GithubActivity />
    </main>
  );
}
