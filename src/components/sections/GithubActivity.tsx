import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeUp } from "@/components/ui/FadeUp";

const languages = [
  { lang: "Kotlin", percent: 45, color: "bg-accent-primary" },
  { lang: "TypeScript", percent: 30, color: "bg-foreground" },
  { lang: "C / Kernel", percent: 15, color: "bg-accent-secondary" },
  { lang: "Shell", percent: 10, color: "bg-text-muted" },
];

export function GithubActivity() {
  return (
    <section className="py-16 md:py-24 border-t border-border-subtle bg-inset">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="block font-mono text-xs tracking-[0.04em] text-accent-primary mb-2">
                Open Source
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
                Engineering Activity
              </h2>
            </div>

            <Link
              href="https://github.com/rayyan-x95"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs tracking-[0.04em] text-text-secondary hover:text-accent-primary transition-colors"
            >
              github.com/rayyan-x95
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Matrix Card */}
          <FadeUp delay={0.06} className="lg:col-span-8">
            <div className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8 h-full flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <h3 className="font-mono text-xs tracking-[0.04em] text-text-muted">
                  Commit Cadence Matrix (Representative)
                </h3>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-text-muted">
                  <span>Less</span>
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-inset border border-border-subtle" />
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-accent-primary/30" />
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-accent-primary/65" />
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-accent-primary" />
                  <span>More</span>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="grid grid-cols-16 sm:grid-cols-20 gap-1.5"
              >
                {Array.from({ length: 160 }).map((_, i) => {
                  const intensity = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
                  const bg =
                    intensity > 0.82
                      ? "bg-accent-primary"
                      : intensity > 0.55
                      ? "bg-accent-primary/60"
                      : intensity > 0.25
                      ? "bg-accent-primary/25"
                      : "bg-inset border border-border-subtle";
                  return (
                    <div
                      key={i}
                      className={`aspect-square rounded-[3px] ${bg}`}
                    />
                  );
                })}
              </div>
            </div>
          </FadeUp>

          {/* Languages Card */}
          <FadeUp delay={0.12} className="lg:col-span-4">
            <div className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8 h-full flex flex-col justify-between gap-6">
              <div>
                <h3 className="font-mono text-xs tracking-[0.04em] text-text-muted mb-5">
                  Primary Stack Split
                </h3>
                <div className="space-y-4">
                  {languages.map((stat) => (
                    <div key={stat.lang}>
                      <div className="flex justify-between font-mono text-xs mb-1.5">
                        <span className="text-foreground">{stat.lang}</span>
                        <span className="text-text-muted tabular-nums">{stat.percent}%</span>
                      </div>
                      <div className="h-1.5 bg-inset rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${stat.color}`}
                          style={{ width: `${stat.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-border-subtle flex items-baseline justify-between">
                <span className="font-heading text-3xl font-medium text-foreground tabular-nums">
                  1,700+
                </span>
                <span className="font-mono text-xs tracking-[0.04em] text-text-muted">
                  Total contributions
                </span>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
