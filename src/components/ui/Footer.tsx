"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUp, ArrowUpRight, GitBranch, Globe, Camera, Send } from "lucide-react";
import { SlabLift } from "@/components/ui/MotionPrimitives";

const navLinks = [
  { name: "About", href: "/about" },
  { name: "Case Study", href: "/work" },
  { name: "Playground", href: "/labs" },
  { name: "Services", href: "/services" },
  { name: "Blogs", href: "/blogs" },
];

const footerSocials = [
  { name: "GitHub", href: "https://github.com/rayyan-x95", icon: GitBranch, bg: "bg-mat-yellow" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/mohrayyan/", icon: Globe, bg: "bg-folder-blue text-white" },
  { name: "Instagram", href: "https://www.instagram.com/rayyan.x95", icon: Camera, bg: "bg-folder-pink text-white" },
  { name: "Telegram", href: "https://t.me/rayyan_x95", icon: Send, bg: "bg-meadow" },
];

export function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();
  const showContactSlab = pathname !== "/" && pathname !== "/contact";

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className={`bg-notebook border-t-[1.5px] border-border-subtle pb-8 ${
        showContactSlab ? "pt-14 md:pt-20" : "pt-10 md:pt-12"
      }`}
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Iconic Yellow CONTACT Slab — shown on sub-pages without an inline Contact form */}
        {showContactSlab && (
          <div className="relative max-w-2xl mx-auto mb-16 md:mb-20 pt-8 sm:pt-4">
            {/* Overlapping Pale-Lavender Mini Sticky Note on top-left */}
            <div className="hidden sm:block absolute -top-4 -left-10 lg:-left-16 w-[210px] p-3.5 bg-sticker-lavender border-[1.5px] border-foreground shadow-[3px_3px_0_rgba(23,25,30,0.16)] -rotate-3 z-10">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="relative w-7 h-7 rounded-full overflow-hidden border border-foreground shrink-0">
                  <Image
                    src="/profile.webp"
                    alt="Mohammed Rayyan M"
                    fill
                    sizes="28px"
                    className="object-cover"
                  />
                </div>
                <span className="font-sans text-xs font-extrabold text-foreground leading-none">
                  Rayyan M
                </span>
              </div>
              <p className="font-mono text-[10px] text-foreground/85 leading-snug">
                Open for select 2026 builds — AOSP kernels, Next.js &amp; tactile UI systems.
              </p>
            </div>

            <SlabLift>
              <Link
                href="/contact"
                className="group block relative bg-mat-yellow border-2 border-foreground px-8 py-12 sm:py-16 text-center shadow-[7px_7px_0_#17191E]"
              >
                <span className="block font-hand text-2xl sm:text-3xl text-foreground mb-2">
                  let&apos;s make something together
                </span>
                <span className="block font-pixel-display text-5xl sm:text-7xl font-bold uppercase tracking-tight text-foreground leading-none mb-5">
                  CONTACT
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.06em] text-foreground border-b-2 border-foreground pb-0.5 group-hover:text-folder-blue group-hover:border-folder-blue transition-colors">
                  Drop a line
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                </span>
              </Link>
            </SlabLift>
          </div>
        )}

        {/* Bottom Wordmark & Links Bar */}
        <div
          className={`grid grid-cols-1 md:grid-cols-12 gap-8 items-end ${
            showContactSlab ? "pt-8 border-t-[1.5px] border-border-subtle" : ""
          }`}
        >
          <div className="md:col-span-6">
            <Link
              href="/"
              className="inline-block font-pixel-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-foreground leading-none mb-2"
            >
              RAYYAN M
            </Link>
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.05em] text-text-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-folder-blue" aria-hidden="true" />
                Founder · Ninety5 Studio
              </span>
              <span>·</span>
              <span>Chennai, IN</span>
            </div>
          </div>

          <div className="md:col-span-6 flex flex-col md:items-end gap-5">
            <nav aria-label="Footer navigation" className="flex flex-wrap md:justify-end gap-x-5 gap-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="font-mono text-[11px] font-bold uppercase tracking-[0.05em] text-foreground hover:text-folder-blue transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="flex flex-wrap items-center gap-2.5">
              {footerSocials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label={social.name}
                    className={`w-9 h-9 rounded-full ${social.bg} border-[1.5px] border-foreground flex items-center justify-center hover:-translate-y-0.5 transition-transform sticker-shadow`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </a>
                );
              })}

              <button
                type="button"
                onClick={handleScrollToTop}
                className="ml-2 inline-flex min-h-[36px] items-center gap-1.5 border-[1.5px] border-foreground bg-surface hover:bg-mat-yellow px-3.5 font-mono text-[10px] font-bold uppercase tracking-[0.05em] text-foreground transition-colors"
              >
                Top
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Fine Print Metadata */}
        <div className="mt-8 pt-5 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-text-muted">
          <span>© {currentYear} Mohammed Rayyan M · Ninety5 Studio</span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/links" className="hover:text-foreground transition-colors">
              Links
            </Link>
            <Link href="/uses" className="hover:text-foreground transition-colors">
              Uses
            </Link>
            <Link href="/guestbook" className="hover:text-foreground transition-colors">
              Guestbook
            </Link>
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">
              Terms
            </Link>
            <Link href="/rss.xml" className="hover:text-foreground transition-colors">
              RSS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
