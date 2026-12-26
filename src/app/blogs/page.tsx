import { BlogsList } from "@/components/sections/BlogsList";
import { Metadata } from "next";
import { JsonLd } from "@/components/SEO/JsonLd";
import { posts, parsePostDate } from "@/lib/blog-data";

export const metadata: Metadata = {
  title: "Blogs & Technical Insights",
  description: "Engineering essays, architectural breakdowns, AI agentic patterns, and mobile ROM optimization guides by Mohammed Rayyan M (@rayyan-x95).",
  openGraph: {
    title: "Blogs & Technical Insights | Mohammed Rayyan M",
    description: "Engineering essays, architectural breakdowns, AI agentic patterns, and mobile ROM optimization guides by Mohammed Rayyan M.",
    url: "https://rayyan.ninety5.in/blogs",
    type: "website",
    images: [
      {
        url: "https://rayyan.ninety5.in/og-image.png",
        width: 1024,
        height: 682,
        alt: "Blogs & Technical Insights | Mohammed Rayyan M",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Blogs & Technical Insights | Mohammed Rayyan M",
    description: "Engineering essays, architectural breakdowns, AI agentic patterns, and mobile ROM optimization guides by Mohammed Rayyan M.",
    creator: "@rayyan_x95",
    images: ["https://rayyan.ninety5.in/og-image.png"],
  },
  alternates: {
    canonical: "https://rayyan.ninety5.in/blogs",
  }
};

export default function BlogsPage() {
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
        "name": "Blogs",
        "item": "https://rayyan.ninety5.in/blogs"
      }
    ]
  };

  const blogsSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Mohammed Rayyan M's Articles and Insights",
    "description": "Insights on artificial intelligence, design systems, systems architecture, and mobile ROM optimization from Mohammed Rayyan M.",
    "url": "https://rayyan.ninety5.in/blogs",
    "numberOfItems": posts.length,
    "itemListElement": posts.map((post, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "BlogPosting",
        "headline": post.title,
        "description": post.excerpt,
        "datePublished": parsePostDate(post.date),
        "author": {
          "@type": "Person",
          "@id": "https://rayyan.ninety5.in/#person",
          "name": "Mohammed Rayyan M"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Ninety5 Studio",
          "logo": {
            "@type": "ImageObject",
            "url": "https://rayyan.ninety5.in/icon-512.png"
          }
        },
        "mainEntityOfPage": `https://rayyan.ninety5.in/blog/${post.slug}`
      }
    }))
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={blogsSchema} />
      <BlogsList />
    </>
  );
}
