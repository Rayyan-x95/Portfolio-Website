import Link from "next/link";
import { ArrowRight, Home, Briefcase, FileText, Mail } from "lucide-react";
import { FadeUp } from "@/components/ui/FadeUp";
import { SmileyBadge } from "@/components/ui/PaperAccents";

const recoveryRoutes = [
  { href: "/", label: "Home", sub: "Return to overview", icon: Home, bg: "bg-mat-yellow" },
  { href: "/work", label: "Case Study", sub: "Inspect builds", icon: Briefcase, bg: "bg-sticker-sky" },
  { href: "/blogs", label: "Blogs", sub: "Read articles", icon: FileText, bg: "bg-sticker-mint" },
  { href: "/contact", label: "Contact", sub: "Start a conversation", icon: Mail, bg: "bg-sticker-blush" },
];

export function NotFoundClient() {
  return (
    <main className="min-h-[82vh] flex flex-col items-center justify-center px-4 sm:px-6 pt-28 pb-16 text-center">
      <FadeUp>
        <SmileyBadge className="w-16 h-16 mx-auto mb-3 -rotate-6" />
        <span className="inline-block font-hand text-2xl text-accent-secondary mb-2">
          oops, wrong notebook page!
        </span>
      </FadeUp>

      <FadeUp delay={0.05}>
        <h1 className="font-pixel-display text-[5.5rem] sm:text-[8.5rem] font-bold leading-none tracking-tight text-foreground select-none mb-3">
          404
        </h1>
      </FadeUp>

      <FadeUp delay={0.1}>
        <h2 className="font-sans text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground mb-3">
          Lost in the stack
        </h2>
        <p className="text-base text-text-secondary leading-relaxed max-w-md mb-10">
          This route has moved, been renamed, or doesn&apos;t exist. Pick a real destination below.
        </p>
      </FadeUp>

      <FadeUp delay={0.15} className="w-full max-w-xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8 text-left">
          {recoveryRoutes.map((route) => {
            const Icon = route.icon;
            return (
              <Link
                key={route.href}
                href={route.href}
                className="group flex items-center gap-3.5 p-4 bg-surface border-[1.5px] border-foreground hover:bg-surface-hover transition-colors sticker-shadow"
              >
                <div
                  className={`w-10 h-10 ${route.bg} border-[1.5px] border-foreground flex items-center justify-center text-foreground shrink-0`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="block font-bold text-sm text-foreground group-hover:text-folder-blue transition-colors">
                    {route.label}
                  </span>
                  <span className="block font-mono text-xs text-text-muted">
                    {route.sub}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </FadeUp>

      <FadeUp delay={0.2}>
        <Link
          href="/"
          className="inline-flex min-h-[48px] items-center gap-2 bg-folder-ink text-surface border-[1.5px] border-foreground px-7 font-mono text-xs font-bold uppercase tracking-[0.04em] hover:bg-folder-blue transition-colors"
        >
          Back to Homepage
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </FadeUp>
    </main>
  );
}
