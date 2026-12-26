"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Box,
  CheckCircle2,
  Database,
  GitBranch,
  Layers,
  Layout,
  Smartphone,
  Terminal,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeUp } from "@/components/ui/FadeUp";
import { PolaroidLift } from "@/components/ui/MotionPrimitives";
import { WashiTape } from "@/components/ui/PaperAccents";
import { ProjectPreview } from "./ProjectPreview";
import { labsProjects, type LabItem } from "@/lib/labs";

const iconMap = {
  database: Database,
  box: Box,
  smartphone: Smartphone,
  activity: Activity,
  terminal: Terminal,
  layout: Layout,
};

export function LabsGrid() {
  const [selectedLab, setSelectedLab] = useState<LabItem | null>(null);

  useEffect(() => {
    if (!selectedLab) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedLab(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedLab]);

  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
          {labsProjects.map((project, index) => {
            const Icon = iconMap[project.icon];
            return (
              <FadeUp key={project.title} delay={(index % 2) * 0.05}>
                <PolaroidLift rotate={parseFloat(project.rot)} className="h-full">
                  <article className="group relative flex flex-col justify-between h-full p-6 sm:p-7 pt-9 rounded-2xl bg-surface border-[1.5px] border-foreground sticker-shadow">
                  <WashiTape
                    tone={project.tape}
                    rotate={index % 2 === 0 ? -4 : 4}
                    className="absolute -top-2.5 left-8 w-20"
                  />

                  <div>
                    <div className="aspect-[16/8] rounded-xl overflow-hidden border-[1.5px] border-foreground mb-5">
                      <ProjectPreview type={project.preview} />
                    </div>

                    <div className="flex items-center justify-between gap-4 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-mat-yellow/60 border-[1.5px] border-foreground flex items-center justify-center text-foreground">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.04em] text-text-muted">
                        {project.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full bg-inset border border-foreground/25 font-mono text-[11px] font-semibold text-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h2 className="font-sans text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground mb-2">
                      {project.title}
                    </h2>
                    <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-5">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t-[1.5px] border-border-subtle flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedLab(project)}
                      className="inline-flex min-h-[42px] items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.04em] text-accent-primary hover:text-foreground transition-colors"
                    >
                      <Layers className="w-4 h-4" aria-hidden="true" />
                      Inspect Spec
                    </button>

                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 px-4 rounded-full bg-foreground text-surface border-[1.5px] border-foreground font-mono text-xs font-bold uppercase tracking-[0.04em] hover:bg-mat-yellow hover:text-foreground transition-colors"
                      >
                        <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                        Source
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-hand text-xl text-text-muted">
                        workbench build
                      </span>
                    )}
                  </div>
                </article>
                </PolaroidLift>
              </FadeUp>
            );
          })}
        </div>
      </div>

      {/* Lab Spec Modal */}
      <AnimatePresence>
        {selectedLab && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedLab(null)}
              className="fixed inset-0 bg-[#17191E]/55 backdrop-blur-sm z-[180]"
            />
            <div className="fixed inset-0 z-[190] flex items-center justify-center p-4 pointer-events-none">
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`${selectedLab.title} lab specification`}
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                className="w-full max-w-xl rounded-2xl bg-paper border-2 border-foreground overflow-hidden shadow-[8px_8px_0_rgba(23,25,30,0.24)] pointer-events-auto"
              >
                <div className="px-6 py-4 border-b-[1.5px] border-foreground bg-mat-yellow flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.04em] text-foreground">
                    Lab // {selectedLab.status}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedLab(null)}
                    aria-label="Close lab specification"
                    className="w-9 h-9 rounded-xl bg-surface border-[1.5px] border-foreground flex items-center justify-center text-foreground hover:bg-foreground hover:text-surface transition-colors"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
                <div className="p-6 space-y-5">
                  <div className="aspect-[16/8] rounded-xl border-[1.5px] border-foreground overflow-hidden">
                    <ProjectPreview type={selectedLab.preview} />
                  </div>
                  <div>
                    <h3 className="font-sans text-2xl font-extrabold text-foreground mb-2">
                      {selectedLab.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {selectedLab.description}
                    </p>
                  </div>
                  <ul className="space-y-2 pt-3 border-t-[1.5px] border-border-subtle">
                    {selectedLab.notes.map((note) => (
                      <li key={note} className="flex items-start gap-2.5 text-sm text-text-secondary">
                        <CheckCircle2 className="w-4 h-4 text-accent-primary shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-3 flex items-center justify-end gap-3">
                    {selectedLab.url && (
                      <a
                        href={selectedLab.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 px-5 rounded-full bg-foreground text-surface border-[1.5px] border-foreground font-mono text-xs font-bold uppercase tracking-[0.04em] hover:bg-accent-primary hover:border-accent-primary transition-colors"
                      >
                        View on GitHub
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedLab(null)}
                      className="inline-flex min-h-[44px] items-center px-5 rounded-full border-[1.5px] border-foreground bg-surface font-mono text-xs font-bold text-foreground hover:bg-surface-hover transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
