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
import { ProjectPreview } from "./ProjectPreview";
import type { ProjectPreviewType } from "@/lib/projects";

interface LabItem {
  title: string;
  description: string;
  icon: "database" | "box" | "smartphone" | "activity" | "terminal" | "layout";
  tags: string[];
  url: string | null;
  status: string;
  preview: ProjectPreviewType;
  notes: string[];
}

const iconMap = {
  database: Database,
  box: Box,
  smartphone: Smartphone,
  activity: Activity,
  terminal: Terminal,
  layout: Layout,
};

const labsProjects: LabItem[] = [
  {
    title: "Titan",
    description:
      "High-performance Progressive Web App optimized for offline resilience and deterministic IndexedDB state synchronization.",
    icon: "database",
    tags: ["Next.js", "PWA", "IndexedDB"],
    url: "https://github.com/rayyan-x95/Titan",
    status: "Open Source",
    preview: "titan",
    notes: [
      "Deterministic write-ahead queue surviving offline transitions",
      "Cache-first app shell with instant background revalidation",
    ],
  },
  {
    title: "EduCard",
    description:
      "Digital campus identity and encrypted credential verification system built for high-speed mobile attendance checks.",
    icon: "box",
    tags: ["React", "Auth", "Smart Card"],
    url: "https://github.com/rayyan-x95/EduCard",
    status: "Open Source",
    preview: "educard",
    notes: [
      "SHA-256 signed QR payload validation in under 120ms",
      "Role-scoped administrative roster and check-in ledger",
    ],
  },
  {
    title: "Habitate",
    description:
      "Native Android habit tracker crafted with Jetpack Compose, Room persistence, and low-wakeup alarm scheduling.",
    icon: "smartphone",
    tags: ["Kotlin", "Compose", "Room"],
    url: "https://github.com/rayyan-x95/Habitate",
    status: "Open Source",
    preview: "habitate",
    notes: [
      "100% local Room SQLite storage with Material 3 adaptive color",
      "Zero background telemetry drain",
    ],
  },
  {
    title: "AI Career Navigator",
    description:
      "LLM-orchestrated career roadmap and resume diagnostic tool producing schema-validated skill graphs.",
    icon: "activity",
    tags: ["AI Agents", "Zod", "Next.js"],
    url: null,
    status: "Internal Prototype",
    preview: "career",
    notes: [
      "Typed Zod output contracts enforcing reliable structured trees",
      "Role-specific gap scoring against real engineering competencies",
    ],
  },
  {
    title: "F1 Telemetry",
    description:
      "Multi-channel Formula 1 telemetry visualizer aligning speed, brake, throttle, and sector delta traces.",
    icon: "terminal",
    tags: ["D3.js", "Telemetry", "TypeScript"],
    url: null,
    status: "Interactive Lab",
    preview: "f1",
    notes: [
      "Synchronized 5-channel SVG cursor scrubbing across lap distance",
      "Braking-zone efficiency comparison between qualifying laps",
    ],
  },
  {
    title: "LUT Playground",
    description:
      "Browser-native WebGL color-grading workbench applying 3D .cube LUTs to footage in real time on GPU.",
    icon: "layout",
    tags: ["WebGL", "GLSL", "Color Grading"],
    url: null,
    status: "WebGL Experiment",
    preview: "lut",
    notes: [
      "33x33x33 3D LUT sampling inside custom GLSL fragment shaders",
      "Real-time split wipe comparator running at 60 FPS locally",
    ],
  },
];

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
    <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 pt-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {labsProjects.map((project, index) => {
          const Icon = iconMap[project.icon];
          return (
            <FadeUp key={project.title} delay={(index % 2) * 0.05}>
              <article className="group flex flex-col justify-between h-full p-7 sm:p-8 rounded-2xl bg-surface border border-border-subtle hover:border-border-strong transition-colors duration-150">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="w-11 h-11 rounded-xl bg-inset border border-border-subtle flex items-center justify-center text-accent-primary">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs tracking-[0.04em] text-text-muted">
                      {project.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-inset border border-border-subtle font-mono text-[11px] tracking-[0.04em] text-text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h2 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-foreground mb-3">
                    {project.title}
                  </h2>
                  <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedLab(project)}
                    className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs tracking-[0.04em] text-foreground hover:text-accent-primary transition-colors"
                  >
                    <Layers className="w-4 h-4 text-accent-primary" aria-hidden="true" />
                    Inspect Spec
                  </button>

                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 px-4 rounded-lg bg-inset border border-border-strong font-mono text-xs tracking-[0.04em] text-foreground hover:bg-foreground hover:text-[#09090B] transition-colors"
                    >
                      <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                      Source
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-text-muted tracking-[0.04em]">
                      Workbench Build
                    </span>
                  )}
                </div>
              </article>
            </FadeUp>
          );
        })}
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
              className="fixed inset-0 bg-black/75 backdrop-blur-sm z-[180]"
            />
            <div className="fixed inset-0 z-[190] flex items-center justify-center p-4 pointer-events-none">
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`${selectedLab.title} lab specification`}
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                className="w-full max-w-xl rounded-2xl bg-surface border border-border-strong overflow-hidden shadow-2xl pointer-events-auto"
              >
                <div className="px-6 py-4 border-b border-border-subtle bg-inset flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.04em] text-accent-primary">
                    Lab // {selectedLab.status}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedLab(null)}
                    aria-label="Close lab specification"
                    className="w-9 h-9 rounded-lg border border-border-subtle flex items-center justify-center text-text-secondary hover:text-foreground"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
                <div className="p-6 space-y-5">
                  <div className="aspect-[16/8] rounded-xl border border-border-subtle overflow-hidden">
                    <ProjectPreview type={selectedLab.preview} />
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-medium text-foreground mb-2">
                      {selectedLab.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {selectedLab.description}
                    </p>
                  </div>
                  <ul className="space-y-2 pt-3 border-t border-border-subtle">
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
                        className="inline-flex min-h-[44px] items-center gap-2 px-5 rounded-lg bg-accent-primary text-[#09090B] font-heading text-xs font-medium tracking-[0.04em]"
                      >
                        View on GitHub
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedLab(null)}
                      className="inline-flex min-h-[44px] items-center px-5 rounded-lg border border-border-strong font-mono text-xs text-text-secondary hover:text-foreground"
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
    </div>
  );
}
