import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { FadeUp } from "./FadeUp";

interface PageHeaderProps {
  title: string;
  description: string;
  eyebrow?: string;
}

export function PageHeader({ title, description, eyebrow }: PageHeaderProps) {
  return (
    <section className="relative pt-28 pb-10 md:pt-36 md:pb-14 border-b border-border-subtle bg-grid-architectural">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-xs tracking-[0.04em] text-text-muted mb-6"
          >
            <Link href="/" className="hover:text-accent-primary transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-text-muted" aria-hidden="true" />
            <span className="text-foreground">{eyebrow ?? title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-heading text-fluid-title font-medium tracking-tight text-foreground">
                {title}
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base md:text-lg text-text-secondary leading-relaxed max-w-[48ch]">
                {description}
              </p>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
