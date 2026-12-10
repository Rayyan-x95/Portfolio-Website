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
  { name: "GitHub", handle: "@rayyan-x95", icon: GitBranch, url: "https://github.com/rayyan-x95" },
  { name: "LinkedIn", handle: "in/mohrayyan", icon: Globe, url: "https://www.linkedin.com/in/mohrayyan/" },
  { name: "Twitter / X", handle: "@rayyan_x95", icon: XTwitterIcon, url: "https://x.com/rayyan_x95" },
  { name: "Instagram", handle: "@rayyan.x95", icon: Camera, url: "https://www.instagram.com/rayyan.x95" },
  { name: "Telegram", handle: "@rayyan_x95", icon: Send, url: "https://t.me/rayyan_x95" },
  { name: "Ninety5 Studio", handle: "ninety5.in", icon: Globe, url: "https://www.ninety5.in/" },
  { name: "Email", handle: "rayyan@ninety5.in", icon: Mail, url: "mailto:rayyan@ninety5.in" },
  { name: "Portfolio Core", handle: "rayyan.ninety5.in", icon: Globe, url: "/" },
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
    <div className="mx-auto max-w-4xl w-full px-4 sm:px-6 pt-12">
      {/* Quick Copy Bar */}
      <div className="mb-8 p-5 rounded-2xl bg-surface border border-border-subtle flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="block font-mono text-xs tracking-[0.04em] text-accent-primary mb-1">
            Direct Transmission
          </span>
          <span className="font-mono text-sm text-foreground">rayyan@ninety5.in</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[42px] items-center gap-2 px-5 rounded-lg bg-accent-primary text-[#09090B] font-heading text-xs font-medium tracking-[0.04em] hover:bg-foreground transition-colors"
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
            <div className="group flex items-center justify-between p-6 rounded-2xl bg-surface border border-border-subtle hover:border-accent-primary/60 transition-colors">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-inset border border-border-subtle flex items-center justify-center text-foreground group-hover:text-accent-primary group-hover:border-accent-primary/40 transition-colors shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="block font-heading text-lg font-medium text-foreground truncate">
                    {link.name}
                  </span>
                  <span className="block font-mono text-xs text-text-muted truncate">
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
  );
}
