"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";

const categories = [
  {
    title: "Navigation",
    links: [
      { name: "Home", href: "/" },
      { name: "Work", href: "/work" },
      { name: "About", href: "/about" },
      { name: "Services", href: "/services" },
      { name: "Blogs", href: "/blogs" },
    ],
  },
  {
    title: "Explore",
    links: [
      { name: "Labs", href: "/labs" },
      { name: "Uses & Gear", href: "/uses" },
      { name: "Guestbook", href: "/guestbook" },
      { name: "All Links", href: "/links" },
    ],
  },
  {
    title: "Selected Builds",
    links: [
      { name: "Ninety5 Studio", href: "https://www.ninety5.in" },
      { name: "Titan PWA", href: "https://github.com/rayyan-x95/Titan" },
      { name: "EduCard", href: "https://github.com/rayyan-x95/EduCard" },
      { name: "Habitate", href: "https://github.com/rayyan-x95/Habitate" },
    ],
  },
  {
    title: "Channels",
    links: [
      { name: "GitHub", href: "https://github.com/rayyan-x95" },
      { name: "LinkedIn", href: "https://www.linkedin.com/in/mohrayyan/" },
      { name: "Twitter / X", href: "https://x.com/rayyan_x95" },
      { name: "Instagram", href: "https://www.instagram.com/rayyan.x95" },
      { name: "Telegram", href: "https://t.me/rayyan_x95" },
    ],
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("rayyan@ninety5.in");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = "mailto:rayyan@ninety5.in";
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border-subtle bg-inset mt-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        {/* Top Editorial CTA Row */}
        <div className="pb-12 mb-12 border-b border-border-subtle grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <span className="block font-mono text-xs tracking-[0.04em] text-accent-primary mb-3">
              {"// Open for Q4 2026 Builds"}
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-medium tracking-tight text-foreground leading-[1.02]">
              Ready to ship systems &amp; interfaces built to endure.
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <Link
              href="/contact"
              className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-accent-primary text-[#09090B] px-6 font-heading text-xs font-medium tracking-[0.04em] hover:bg-foreground transition-colors duration-150"
            >
              Start a Project
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-border-strong bg-surface px-5 font-mono text-xs text-foreground hover:border-accent-primary transition-colors duration-150"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5 text-accent-primary" aria-hidden="true" />
                  Copied rayyan@ninety5.in
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-text-muted" aria-hidden="true" />
                  rayyan@ninety5.in
                </>
              )}
            </button>
          </div>
        </div>

        {/* Middle Directory */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-14">
          <div className="lg:col-span-4 flex flex-col justify-between gap-8">
            <div>
              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center font-heading text-2xl font-medium tracking-tight text-foreground mb-3"
              >
                RAYYAN<span className="text-accent-primary">.</span>
              </Link>
              <p className="text-sm text-text-secondary leading-relaxed max-w-xs mb-5">
                Mohammed Rayyan M — Founder of Ninety5 Studio. Bridging low-level AOSP kernel work with tactile Next.js interfaces.
              </p>
              <a
                href="https://www.ninety5.in"
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs tracking-[0.04em] text-text-muted hover:text-accent-primary transition-colors"
              >
                Founder · <span className="text-foreground">Ninety5.in</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-surface border border-border-subtle w-fit">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-secondary" />
              </span>
              <span className="font-mono text-xs tracking-[0.04em] text-foreground">
                Accepting Q4 2026 Projects
              </span>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {categories.map((cat) => (
              <div key={cat.title}>
                <h3 className="font-mono text-xs tracking-[0.04em] text-text-muted mb-4">
                  {cat.title}
                </h3>
                <ul className="space-y-1">
                  {cat.links.map((link) => {
                    const isExternal = link.href.startsWith("http");
                    return (
                      <li key={link.name}>
                        {isExternal ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="me noopener noreferrer"
                            className="group inline-flex min-h-[40px] items-center gap-1.5 text-sm text-text-secondary hover:text-accent-primary transition-colors"
                          >
                            {link.name}
                            <ArrowUpRight
                              className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity"
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          <Link
                            href={link.href}
                            className="inline-flex min-h-[40px] items-center text-sm text-text-secondary hover:text-accent-primary transition-colors"
                          >
                            {link.name}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Metadata Bar */}
        <div className="pt-8 border-t border-border-subtle flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-text-muted">
            <span>© {currentYear} Ninety5 Studio</span>
            <span aria-hidden="true">·</span>
            <span>Mohammed Rayyan M · Chennai, IN</span>
            <span aria-hidden="true">·</span>
            <Link href="/privacy" className="hover:text-foreground transition-colors py-1">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-foreground transition-colors py-1">
              Terms
            </Link>
            <Link href="/rss.xml" className="hover:text-foreground transition-colors py-1">
              RSS
            </Link>
          </div>

          <button
            type="button"
            onClick={handleScrollToTop}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border-subtle hover:border-accent-primary bg-surface px-4 font-mono text-xs tracking-[0.04em] text-text-secondary hover:text-accent-primary transition-colors"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
