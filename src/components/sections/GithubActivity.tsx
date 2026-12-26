import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeUp } from "@/components/ui/FadeUp";

const languages = [
  { lang: "Kotlin", percent: 45, color: "bg-accent-primary" },
  { lang: "TypeScript", percent: 30, color: "bg-foreground" },
  { lang: "C / Kernel", percent: 15, color: "bg-mat-yellow" },
  { lang: "Shell", percent: 10, color: "bg-sticker-mint" },
];

export function GithubActivity() {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="block font-hand text-2xl text-accent-primary mb-1">
                open source
              </span>
              <h2 className="font-pixel-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-foreground">
                Engineering Activity
              </h2>
            </div>

            <Link
              href="https://github.com/rayyan-x95"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-surface border-[1.5px] border-foreground px-5 font-mono text-xs font-bold text-foreground hover:bg-mat-yellow transition-colors sticker-shadow"
            >
              github.com/rayyan-x95
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <FadeUp delay={0.06} className="lg:col-span-8">
            <div className="rounded-2xl border-[1.5px] border-foreground bg-surface p-6 sm:p-8 h-full flex flex-col justify-between sticker-shadow">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <h3 className="font-mono text-xs font-bold uppercase tracking-[0.04em] text-text-muted">
                  Commit Cadence Matrix (Representative)
                </h3>
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-text-muted">
                  <span>Less</span>
                  <span className="w-3 h-3 rounded-[3px] bg-inset border border-foreground/20" />
                  <span className="w-3 h-3 rounded-[3px] bg-sticker-mint/60 border border-foreground/20" />
                  <span className="w-3 h-3 rounded-[3px] bg-sticker-mint border border-foreground/30" />
                  <span className="w-3 h-3 rounded-[3px] bg-emerald-600 border border-foreground/40" />
                  <span>More</span>
                </div>
              </div>

              <div aria-hidden="true" className="grid grid-cols-16 sm:grid-cols-20 gap-1.5">
                {Array.from({ length: 160 }).map((_, i) => {
                  const intensity = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
                  const bg =
                    intensity > 0.82
                      ? "bg-emerald-600 border-foreground/40"
                      : intensity > 0.55
                      ? "bg-sticker-mint border-foreground/25"
                      : intensity > 0.25
                      ? "bg-mat-yellow/65 border-foreground/20"
                      : "bg-inset border-foreground/10";
                  return <div key={i} className={`aspect-square rounded-[3px] border ${bg}`} />;
                })}
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.12} className="lg:col-span-4">
            <div className="rounded-2xl border-[1.5px] border-foreground bg-surface p-6 sm:p-8 h-full flex flex-col justify-between gap-6 sticker-shadow">
              <div>
                <h3 className="font-mono text-xs font-bold uppercase tracking-[0.04em] text-text-muted mb-5">
                  Primary Stack Split
                </h3>
                <div className="space-y-4">
                  {languages.map((stat) => (
                    <div key={stat.lang}>
                      <div className="flex justify-between font-mono text-xs font-semibold mb-1.5">
                        <span className="text-foreground">{stat.lang}</span>
                        <span className="text-text-muted tabular-nums">{stat.percent}%</span>
                      </div>
                      <div className="h-2.5 bg-inset rounded-full border border-foreground/20 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${stat.color}`}
                          style={{ width: `${stat.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t-[1.5px] border-border-subtle flex items-baseline justify-between">
                <span className="font-pixel-display text-3xl sm:text-4xl font-bold text-foreground tabular-nums">
                  1,700+
                </span>
                <span className="font-mono text-xs font-semibold text-text-muted">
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
