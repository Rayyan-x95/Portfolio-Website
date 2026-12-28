"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, Calculator } from "lucide-react";
import { FadeUp } from "@/components/ui/FadeUp";

const RATES = [
  { hz: 60, label: "60 Hz" },
  { hz: 90, label: "90 Hz" },
  { hz: 120, label: "120 Hz" },
];

function percentile(sorted: number[], p: number): number {
  if (sorted.length === 0) return 0;
  const idx = (p / 100) * (sorted.length - 1);
  const lo = Math.floor(idx);
  const hi = Math.ceil(idx);
  if (lo === hi) return sorted[lo];
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (idx - lo);
}

interface Metrics {
  count: number;
  mean: number;
  p50: number;
  p90: number;
  p95: number;
  p99: number;
  max: number;
  jankPct: number;
  severePct: number;
  droppedFrames: number;
  impliedFps: number;
}

function compute(samples: number[], budgetMs: number): Metrics {
  const sorted = [...samples].sort((a, b) => a - b);
  const n = sorted.length;
  const mean = sorted.reduce((a, b) => a + b, 0) / n;
  // Reported frame times are rounded (16.7 ms for a nominal 60 Hz frame), so
  // a strict > budget test would flag every on-time frame. 5% tolerance.
  const lateMs = budgetMs * 1.05;
  let jank = 0;
  let severe = 0;
  let dropped = 0;
  for (const t of sorted) {
    if (t > lateMs) {
      jank++;
      dropped += Math.round(t / budgetMs) - 1;
      if (t > budgetMs * 3) severe++;
    }
  }
  return {
    count: n,
    mean,
    p50: percentile(sorted, 50),
    p90: percentile(sorted, 90),
    p95: percentile(sorted, 95),
    p99: percentile(sorted, 99),
    max: sorted[n - 1],
    jankPct: (jank / n) * 100,
    severePct: (severe / n) * 100,
    droppedFrames: dropped,
    impliedFps: 1000 / mean,
  };
}

const fmt = (v: number, digits = 2) => v.toFixed(digits);

export function FrameTimeCalculator() {
  const [raw, setRaw] = useState("");
  const [rate, setRate] = useState(60);

  const metrics = useMemo(() => {
    const samples = (raw.match(/\d+(?:\.\d+)?/g) || []).map(Number).filter((v) => v > 0 && v < 5000);
    if (samples.length < 2) return null;
    return compute(samples, 1000 / rate);
  }, [raw, rate]);

  const lowSampleWarning = metrics !== null && metrics.count < 20;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Input card */}
      <FadeUp className="lg:col-span-5">
        <div className="p-6 sm:p-7 bg-surface border-2 border-foreground sticker-shadow space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-mat-yellow border-[1.5px] border-foreground flex items-center justify-center text-foreground">
              <Calculator className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-sans text-xl font-extrabold text-foreground">Paste your frame times</h2>
              <p className="font-mono text-xs text-text-muted">Milliseconds, any separator</p>
            </div>
          </div>

          <div>
            <span className="block font-mono text-xs font-bold uppercase tracking-[0.04em] text-foreground mb-2">
              Display refresh rate
            </span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Select display refresh rate">
              {RATES.map((r) => {
                const active = rate === r.hz;
                return (
                  <button
                    key={r.hz}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setRate(r.hz)}
                    className={`min-h-[40px] px-4 border-[1.5px] font-mono text-xs font-bold transition-colors ${
                      active
                        ? "bg-mat-yellow border-foreground text-foreground sticker-shadow"
                        : "bg-paper border-border-subtle text-text-secondary hover:border-foreground hover:text-foreground"
                    }`}
                  >
                    {r.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="frame-times-input" className="block font-mono text-xs font-bold uppercase tracking-[0.04em] text-foreground">
              Frame-time samples (ms)
            </label>
            <textarea
              id="frame-times-input"
              rows={8}
              value={raw}
              onChange={(e) => setRaw(e.target.value)}
              placeholder={"16.6, 16.7, 33.2, 16.6, 48.9, …\nor one value per line"}
              className="w-full p-4 bg-paper border-[1.5px] border-foreground/45 focus:border-folder-blue focus:bg-surface text-foreground placeholder:text-text-muted/70 text-sm font-mono outline-none transition-colors resize-y"
            />
            <p className="font-mono text-[11px] text-text-muted leading-relaxed">
              Budget at {rate} Hz = {fmt(1000 / rate, 2)} ms per frame.
            </p>
          </div>
        </div>
      </FadeUp>

      {/* Results card */}
      <FadeUp delay={0.06} className="lg:col-span-7">
        {metrics === null ? (
          <div className="h-full p-8 sm:p-10 bg-surface border-2 border-foreground/30 sticker-shadow flex flex-col items-center justify-center text-center min-h-[320px]">
            <p className="font-pixel-display text-2xl sm:text-3xl font-bold uppercase text-foreground mb-2">
              Awaiting samples
            </p>
            <p className="text-sm text-text-secondary max-w-[44ch] leading-relaxed">
              Paste at least two frame times — from <code className="font-mono text-xs bg-inset px-1.5 py-0.5 border border-foreground/20">dumpsys gfxinfo</code>, a Perfetto trace, or your own harness — and the percentile breakdown appears here instantly.
            </p>
          </div>
        ) : (
          <div className="p-6 sm:p-7 bg-surface border-2 border-foreground sticker-shadow space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="font-pixel-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-foreground">
                Results
              </h2>
              <span className="font-mono text-xs font-bold text-text-muted">
                {metrics.count} frames · {rate} Hz
              </span>
            </div>

            {lowSampleWarning && (
              <p className="flex items-start gap-2 p-3 bg-sticker-yellow/40 border-[1.5px] border-foreground font-mono text-[11px] font-semibold text-foreground leading-relaxed">
                <AlertCircle className="w-4 h-4 shrink-0 mt-px" aria-hidden="true" />
                <span>
                  Only {metrics.count} samples — percentiles (especially p99) are unstable below ~20 frames. Capture 30–60 seconds of steady interaction for a trustworthy read.
                </span>
              </p>
            )}

            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: "p50 frame", value: `${fmt(metrics.p50)} ms` },
                { label: "p90 frame", value: `${fmt(metrics.p90)} ms` },
                { label: "p99 frame", value: `${fmt(metrics.p99)} ms` },
                { label: "Worst frame", value: `${fmt(metrics.max)} ms` },
                { label: "Mean frame", value: `${fmt(metrics.mean)} ms` },
                { label: "Implied FPS", value: fmt(metrics.impliedFps, 1) },
                { label: "Jank rate", value: `${fmt(metrics.jankPct, 1)}%` },
                { label: "Severe jank (>3×)", value: `${fmt(metrics.severePct, 1)}%` },
              ].map((cell) => (
                <div key={cell.label} className="p-3 bg-paper border-[1.5px] border-foreground/25">
                  <dt className="block font-mono text-[10px] font-bold uppercase tracking-[0.04em] text-text-muted mb-1">
                    {cell.label}
                  </dt>
                  <dd className="block font-pixel-display text-lg sm:text-xl font-bold tabular-nums text-foreground">
                    {cell.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="text-sm text-text-secondary leading-relaxed max-w-[62ch]">
              Estimated {metrics.droppedFrames} dropped frame{metrics.droppedFrames === 1 ? "" : "s"} in this
              window. Jank = frames over the {fmt(1000 / rate, 2)} ms budget by more than 5% (rounding
              tolerance); severe jank = frames over three budgets, the ones users actually feel as stutters.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/contact"
                className="group inline-flex min-h-[44px] items-center gap-2 px-6 bg-folder-ink hover:bg-folder-blue text-white border-[1.5px] border-foreground font-mono text-xs font-bold uppercase tracking-[0.05em] transition-colors"
              >
                Get this benchmarked for you
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </Link>
              <Link
                href="/blog/android-kernel-benchmarks-measure-jank-not-fps"
                className="inline-flex min-h-[44px] items-center px-6 bg-paper hover:bg-mat-yellow border-[1.5px] border-foreground font-mono text-xs font-bold uppercase tracking-[0.05em] text-foreground transition-colors"
              >
                Read the method
              </Link>
            </div>
          </div>
        )}
      </FadeUp>
    </div>
  );
}
