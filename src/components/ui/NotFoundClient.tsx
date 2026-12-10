import Link from "next/link";
import { ArrowRight, AlertTriangle, Home, Briefcase, FileText, Mail } from "lucide-react";
import { FadeUp } from "@/components/ui/FadeUp";

const recoveryRoutes = [
  { href: "/", label: "Home", sub: "Return to overview", icon: Home },
  { href: "/work", label: "Work", sub: "Inspect builds", icon: Briefcase },
  { href: "/blogs", label: "Blogs", sub: "Read articles", icon: FileText },
  { href: "/contact", label: "Contact", sub: "Start a conversation", icon: Mail },
];

export function NotFoundClient() {
  return (
    <main className="relative min-h-[82vh] flex flex-col items-center justify-center px-4 sm:px-6 py-24 w-full bg-grid-architectural">
      <div className="max-w-xl w-full flex flex-col items-center text-center">
        <FadeUp>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-accent-secondary/40 bg-accent-secondary/10 text-accent-secondary mb-6">
            <AlertTriangle className="w-4 h-4" aria-hidden="true" />
            <span className="font-mono text-xs tracking-[0.04em]">
              Error 404 // Route Not Found
            </span>
          </div>
        </FadeUp>

        <FadeUp delay={0.05}>
          <h1 className="font-heading text-[6rem] sm:text-[9rem] font-medium leading-none tracking-tight text-foreground select-none mb-4">
            404
          </h1>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h2 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-foreground mb-3">
            Lost in the stack
          </h2>
          <p className="text-base text-text-secondary leading-relaxed max-w-md mb-10">
            The requested route has moved, been renamed, or doesn&apos;t exist. Pick a verified destination below.
          </p>
        </FadeUp>

        <FadeUp delay={0.15} className="w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 text-left">
            {recoveryRoutes.map((route) => {
              const Icon = route.icon;
              return (
                <Link
                  key={route.href}
                  href={route.href}
                  className="group flex items-center gap-3.5 p-4 rounded-xl border border-border-subtle bg-surface hover:border-accent-primary/60 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-inset border border-border-subtle flex items-center justify-center text-accent-primary shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block font-heading text-sm font-medium text-foreground group-hover:text-accent-primary transition-colors">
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
            className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-accent-primary text-[#09090B] px-7 font-heading text-xs font-medium tracking-[0.04em] hover:bg-foreground transition-colors"
          >
            Back to Homepage
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </FadeUp>
      </div>
    </main>
  );
}
