"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Camera,
  Check,
  Copy,
  GitBranch,
  Globe,
  Mail,
  Send,
} from "lucide-react";
import { FadeUp } from "@/components/ui/FadeUp";

function XTwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const directoryLinks = [
  { name: "GitHub", handle: "@rayyan-x95", icon: GitBranch, url: "https://github.com/rayyan-x95", bg: "bg-sticker-yellow" },
  { name: "LinkedIn", handle: "in/mohrayyan", icon: Globe, url: "https://www.linkedin.com/in/mohrayyan/", bg: "bg-sticker-sky" },
  { name: "Twitter / X", handle: "@rayyan_x95", icon: XTwitterIcon, url: "https://x.com/rayyan_x95", bg: "bg-sticker-cream" },
  { name: "Instagram", handle: "@rayyan.x95", icon: Camera, url: "https://www.instagram.com/rayyan.x95", bg: "bg-sticker-blush" },
  { name: "Telegram", handle: "@rayyan_x95", icon: Send, url: "https://t.me/rayyan_x95", bg: "bg-sticker-mint" },
  { name: "Ninety5 Studio", handle: "ninety5.in", icon: Globe, url: "https://www.ninety5.in/", bg: "bg-sticker-lavender" },
  { name: "Email", handle: "rayyan@ninety5.in", icon: Mail, url: "mailto:rayyan@ninety5.in", bg: "bg-sticker-yellow" },
  { name: "Portfolio Core", handle: "rayyan.ninety5.in", icon: Globe, url: "/", bg: "bg-sticker-sky" },
];

export function LinksDirectory() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("rayyan@ninety5.in");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:rayyan@ninety5.in";
    }
  };

  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Quick Copy Bar */}
          <div className="mb-8 p-5 rounded-2xl bg-mat-yellow border-[1.5px] border-foreground flex flex-wrap items-center justify-between gap-4 sticker-shadow">
            <div>
              <span className="block font-hand text-xl text-foreground leading-none mb-0.5">
                direct inbox
              </span>
              <span className="font-mono text-sm font-bold text-foreground">
                rayyan@ninety5.in
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[42px] items-center gap-2 px-5 rounded-full bg-foreground text-surface border-[1.5px] border-foreground font-mono text-xs font-bold uppercase tracking-[0.04em] hover:bg-accent-primary hover:border-accent-primary transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  Copy Email
                </>
              )}
            </button>
          </div>

          {/* Directory Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {directoryLinks.map((link, index) => {
              const Icon = link.icon;
              const isExternal = link.url.startsWith("http");
              const isInternal = link.url === "/";

              const cardContent = (
                <div className="group flex items-center justify-between p-5 rounded-2xl bg-surface border-[1.5px] border-foreground hover:-translate-y-0.5 transition-transform sticker-shadow">
                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      className={`w-11 h-11 rounded-xl ${link.bg} border-[1.5px] border-foreground flex items-center justify-center text-foreground shrink-0`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-sans text-lg font-extrabold text-foreground truncate">
                        {link.name}
                      </span>
                      <span className="block font-mono text-xs font-semibold text-text-muted truncate">
                        {link.handle}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-5 h-5 text-text-muted group-hover:text-accent-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-[color,transform] shrink-0"
                    aria-hidden="true"
                  />
                </div>
              );

              return (
                <FadeUp key={link.name} delay={index * 0.04}>
                  {isInternal ? (
                    <Link href={link.url}>{cardContent}</Link>
                  ) : (
                    <a
                      href={link.url}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "me noopener noreferrer" : undefined}
                    >
                      {cardContent}
                    </a>
                  )}
                </FadeUp>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
