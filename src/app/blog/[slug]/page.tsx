import { posts, parsePostDate } from "@/lib/blog-data";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, Clock, ChevronRight, CheckCircle2, ShieldCheck, ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/SEO/JsonLd";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  const months: Record<string, string> = {
    JAN: '01', FEB: '02', MAR: '03', APR: '04', MAY: '05', JUN: '06',
    JUL: '07', AUG: '08', SEP: '09', OCT: '10', NOV: '11', DEC: '12'
  };
  const match = post.date.match(/([A-Za-z]+)\s+(\d+),\s+(\d{4})/);
  const isoPublishedTime = match
    ? `${match[3]}-${months[match[1].toUpperCase()] || '01'}-${match[2].padStart(2, '0')}T00:00:00.000Z`
    : new Date().toISOString();

  const ogImage = "https://rayyan.ninety5.in/og-image.png";

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `https://rayyan.ninety5.in/blog/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} — Mohammed Rayyan M`,
      description: post.excerpt,
      url: `https://rayyan.ninety5.in/blog/${post.slug}`,
      type: "article",
      publishedTime: isoPublishedTime,
      authors: ["Mohammed Rayyan M"],
      tags: post.tags,
      images: [
        {
          url: ogImage,
          width: 1024,
          height: 682,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} — Mohammed Rayyan M`,
      description: post.excerpt,
      creator: "@rayyan_x95",
      images: [ogImage],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const isoDate = parsePostDate(post.date).slice(0, 10);

  const relatedPosts = posts
    .filter((p) => p.slug !== post.slug)
    .filter((p) => p.tags.some((t) => post.tags.includes(t)))
    .slice(0, 2);

  const displayRelated = relatedPosts.length >= 2
    ? relatedPosts
    : posts.filter((p) => p.slug !== post.slug).slice(0, 2);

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
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": post.title,
        "item": `https://rayyan.ninety5.in/blog/${post.slug}`
      }
    ]
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `https://rayyan.ninety5.in/blog/${post.slug}#article`,
    "headline": post.title,
    "description": post.excerpt,
    "image": {
      "@type": "ImageObject",
      "url": "https://rayyan.ninety5.in/og-image.png",
      "width": 1024,
      "height": 682
    },
    "inLanguage": "en-IN",
    "datePublished": isoDate,
    "dateModified": isoDate,
    "keywords": post.tags.join(", "),
    "articleSection": post.tags[0] || "Technology",
    "author": {
      "@type": "Person",
      "@id": "https://rayyan.ninety5.in/#person",
      "name": "Mohammed Rayyan M",
      "jobTitle": "Creative Technologist & AOSP Developer",
      "url": "https://rayyan.ninety5.in",
      "image": "https://rayyan.ninety5.in/profile.webp",
      "sameAs": [
        "https://github.com/rayyan-x95",
        "https://www.linkedin.com/in/mohrayyan/",
        "https://www.instagram.com/rayyan.x95",
        "https://t.me/rayyan_x95",
        "https://x.com/rayyan_x95"
      ]
    },
    "publisher": {
      "@type": "Organization",
      "@id": "https://www.ninety5.in/#organization",
      "name": "Ninety5 Studio",
      "url": "https://www.ninety5.in/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://rayyan.ninety5.in/icon-512.png"
      }
    },
    "mainEntityOfPage": `https://rayyan.ninety5.in/blog/${post.slug}`
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": post.faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <main className="min-h-screen bg-notebook text-foreground pt-24 sm:pt-28 pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb & Back */}
          <div className="flex flex-col gap-4 mb-9">
            <nav aria-label="Breadcrumb" className="inline-flex items-center gap-1.5 rounded-full bg-surface border-[1.5px] border-border-subtle px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-text-muted w-fit max-w-full">
              <Link href="/" className="hover:text-accent-primary transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <Link href="/blogs" className="hover:text-accent-primary transition-colors">Blogs</Link>
              <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="text-foreground truncate max-w-[180px] sm:max-w-xs">{post.title}</span>
            </nav>

            <Link
              href="/blogs"
              className="inline-flex min-h-[40px] items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.04em] text-text-secondary hover:text-accent-primary transition-colors group w-fit"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
              Back to all articles
            </Link>
          </div>

          {/* Article Header */}
          <header className="mb-10 border-b-[1.5px] border-border-subtle pb-8">
            <div className="flex flex-wrap gap-2 mb-5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-sticker-yellow border-[1.5px] border-foreground font-mono text-[11px] font-bold text-foreground uppercase tracking-[0.04em]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="font-sans text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight leading-[1.08] mb-5">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs font-semibold text-text-muted">
              <div className="flex items-center gap-5">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-accent-primary" aria-hidden="true" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-accent-primary" aria-hidden="true" />
                  <span>{post.readTime}</span>
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sticker-mint border border-foreground text-foreground">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Hardware-Validated Guide</span>
              </div>
            </div>
          </header>

          {/* Article Body */}
          <article
            className="blog-content leading-relaxed mb-12"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Author Card */}
          <section className="my-10 p-6 sm:p-8 rounded-2xl bg-surface border-[1.5px] border-foreground sticker-shadow">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-4">
              <div className="relative w-16 h-16 rounded-xl overflow-hidden border-[1.5px] border-foreground shrink-0 bg-inset">
                <Image
                  src="/profile.webp"
                  alt="Mohammed Rayyan M - Author & Creative Technologist"
                  fill
                  className="object-cover object-center"
                />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <h2 className="font-sans text-lg font-extrabold text-foreground">
                    Mohammed Rayyan M
                  </h2>
                  <CheckCircle2 className="w-4 h-4 text-accent-primary" aria-hidden="true" />
                </div>
                <p className="font-mono text-xs font-bold text-accent-primary tracking-[0.04em] mb-2">
                  Founder, Ninety5 Studio · AOSP Kernel &amp; UI/UX Engineer
                </p>
                <div className="flex flex-wrap items-center gap-4 text-text-secondary text-xs font-mono font-semibold">
                  <a href="https://github.com/rayyan-x95" target="_blank" rel="noopener noreferrer" className="hover:text-accent-primary transition-colors">
                    GitHub (@rayyan-x95)
                  </a>
                  <a href="https://www.linkedin.com/in/mohrayyan/" target="_blank" rel="noopener noreferrer" className="hover:text-accent-primary transition-colors">
                    LinkedIn
                  </a>
                  <a href="https://x.com/rayyan_x95" target="_blank" rel="noopener noreferrer" className="hover:text-accent-primary transition-colors">
                    X (@rayyan_x95)
                  </a>
                </div>
              </div>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed mb-4">
              Chennai-based Creative Technologist specializing in Android Open Source Project (AOSP) system engineering, Linux kernel optimization, and high-performance Next.js interfaces.
            </p>
            <div className="flex items-center gap-2 pt-3 border-t border-border-subtle font-mono text-xs text-text-muted">
              <ShieldCheck className="w-4 h-4 text-accent-primary shrink-0" aria-hidden="true" />
              <span>Configurations and code patterns in this guide have been benchmarked on physical hardware.</span>
            </div>
          </section>

          {/* Related Guides */}
          {displayRelated.length > 0 && (
            <section className="mt-14 pt-10 border-t-[1.5px] border-border-subtle">
              <span className="font-hand text-2xl text-accent-primary block mb-1">
                continue reading
              </span>
              <h2 className="font-pixel-display text-2xl sm:text-3xl font-bold uppercase text-foreground tracking-tight mb-6">
                Related Deep Dives
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {displayRelated.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    className="group p-6 rounded-2xl bg-surface border-[1.5px] border-foreground hover:-translate-y-0.5 transition-transform flex flex-col justify-between sticker-shadow"
                  >
                    <div>
                      <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-text-muted mb-2.5">
                        <span>{rel.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{rel.readTime}</span>
                      </div>
                      <h3 className="font-sans text-lg font-extrabold text-foreground group-hover:text-accent-primary transition-colors leading-snug mb-2">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">
                        {rel.excerpt}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-accent-primary mt-5">
                      <span>Read Guide</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  );
}
