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
    <section className="pt-24 sm:pt-28 pb-10 border-b-[1.5px] border-border-subtle">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.04em] text-text-muted"
            >
              <Link href="/" className="hover:text-folder-blue transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="text-foreground bg-mat-yellow/70 px-2 py-0.5 border border-foreground/30">
                {eyebrow ?? title}
              </span>
            </nav>

            <span className="font-hand text-2xl text-folder-blue -rotate-1">
              {eyebrow ? `${eyebrow.toLowerCase()} index` : "notebook page"}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-pixel-display text-fluid-title font-bold uppercase tracking-tight text-foreground leading-none">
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
