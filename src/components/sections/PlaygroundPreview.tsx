import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeUp } from "@/components/ui/FadeUp";
import { PolaroidLift } from "@/components/ui/MotionPrimitives";
import { ProjectPreview } from "./ProjectPreview";
import type { ProjectPreviewType } from "@/lib/projects";

const snapshots: {
  title: string;
  label: string;
  preview: ProjectPreviewType;
  labelBg: string;
  rot: number;
}[] = [
  { title: "LUT Playground", label: "hello shaders", preview: "lut", labelBg: "bg-sticker-sky", rot: -2 },
  { title: "F1 Telemetry", label: "lap delta", preview: "f1", labelBg: "bg-sticker-mint", rot: 1.4 },
  { title: "3D Spatial", label: "webgl mesh", preview: "spatial", labelBg: "bg-sticker-cream", rot: -1.4 },
  { title: "Resume Engine", label: "print css", preview: "resume", labelBg: "bg-sticker-blush", rot: 1.8 },
];

export function PlaygroundPreview() {
  return (
    <section className="py-12 md:py-16 border-b-[1.5px] border-border-subtle">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <FadeUp>
            <span className="block font-hand text-2xl sm:text-3xl text-text-secondary leading-none mb-1">
              playground
            </span>
            <h2 className="font-pixel-display text-fluid-title font-bold uppercase tracking-tight text-foreground leading-none">
              Just For Fun
            </h2>
          </FadeUp>

          <FadeUp delay={0.05}>
            <Link
              href="/labs"
              className="group inline-flex min-h-[42px] items-center gap-2 px-5 bg-mat-yellow hover:bg-folder-ink hover:text-surface text-foreground border-[1.5px] border-foreground font-mono text-xs font-bold uppercase tracking-[0.05em] sticker-shadow transition-colors w-fit"
            >
              Open Playground
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
          </FadeUp>
        </div>

        {/* Tight 1-Row 4-Card Scrapbook Ribbon */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {snapshots.map((item, idx) => (
            <FadeUp key={item.title} delay={idx * 0.04}>
              <PolaroidLift rotate={item.rot}>
                <Link
                  href="/labs"
                  className="group block relative bg-surface p-2 pb-3 border-[1.5px] border-foreground shadow-[4px_5px_0_rgba(23,25,30,0.14)]"
                >
                  <span
                    className={`inline-block absolute -top-2.5 left-2.5 z-10 px-2.5 py-0.5 ${item.labelBg} border-[1.5px] border-foreground font-hand text-lg font-semibold text-foreground leading-none -rotate-2`}
                  >
                    {item.label}
                  </span>

                  <div className="aspect-[16/10] overflow-hidden border border-foreground/30">
                    <ProjectPreview type={item.preview} />
                  </div>

                  <div className="mt-2.5 px-1 flex items-center justify-between gap-2">
                    <h3 className="font-sans text-sm font-extrabold text-foreground group-hover:text-folder-blue transition-colors truncate">
                      {item.title}
                    </h3>
                    <span className="font-mono text-[10px] font-bold uppercase text-text-muted shrink-0">
                      Lab ↗
                    </span>
                  </div>
                </Link>
              </PolaroidLift>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
