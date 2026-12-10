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
    <main className="flex min-h-screen flex-col w-full pb-16">
      <JsonLd data={breadcrumbSchema} />
      <PageHeader
        eyebrow="Guestbook"
        title="Guestbook"
        description="Leave a quick signature, feedback on an article, or a hello from your corner of the internet."
      />
      <GuestbookClient />
    </main>
  );
}
