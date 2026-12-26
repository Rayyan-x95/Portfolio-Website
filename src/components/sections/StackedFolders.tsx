"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";
import { ProjectPreview } from "./ProjectPreview";
import { WashiTape } from "@/components/ui/PaperAccents";

const folderStyles = [
  {
    bg: "bg-folder-blue",
    text: "text-white",
    muted: "text-white/85",
    chip: "bg-surface text-foreground border-foreground",
    cta: "text-white border-white hover:text-mat-yellow hover:border-mat-yellow",
    tape: "cream" as const,
  },
  {
    bg: "bg-folder-ink",
    text: "text-white",
    muted: "text-white/80",
    chip: "bg-surface text-foreground border-foreground",
    cta: "text-white border-white hover:text-mat-yellow hover:border-mat-yellow",
    tape: "cream" as const,
  },
  {
    bg: "bg-mat-yellow",
    text: "text-foreground",
    muted: "text-foreground/85",
    chip: "bg-folder-ink text-white border-foreground",
    cta: "text-foreground border-foreground hover:text-folder-blue hover:border-folder-blue",
    tape: "yellow" as const,
  },
  {
    bg: "bg-folder-pink",
    text: "text-foreground",
    muted: "text-foreground/90",
    chip: "bg-folder-ink text-white border-foreground",
    cta: "text-foreground border-foreground hover:text-white hover:border-white",
    tape: "blush" as const,
  },
];

export function StackedFolders({ limit = 4 }: { limit?: number }) {
  const folderItems = projects.slice(0, limit);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      aria-label="Stacked Case Study Folders"
      className="py-10 md:py-12 border-b-[1.5px] border-border-subtle"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Top Interactive Angled Folder Tab Strip */}
        <div
          role="tablist"
          aria-label="Select project folder"
          className="flex flex-wrap items-end gap-1 sm:gap-1.5 pl-2 sm:pl-4"
        >
          {folderItems.map((proj, idx) => {
            const style = folderStyles[idx % folderStyles.length];
            const isActive = idx === activeIndex;
            return (
              <motion.button
                key={proj.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 380, damping: 26 }}
                className={`folder-tab-clip px-5 sm:px-7 py-2.5 sm:py-3 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.06em] ${style.bg} ${style.text} ${
                  isActive ? "z-20 opacity-100" : "translate-y-1 opacity-85 hover:opacity-100 z-10"
                }`}
              >
                <span className="mr-1.5 opacity-80">+</span>
                Project {String(idx + 1).padStart(2, "0")}
              </motion.button>
            );
          })}
        </div>

        {/* Stacked Folder Drawers */}
        <div className="flex flex-col -space-y-2">
          {folderItems.map((proj, idx) => {
            const style = folderStyles[idx % folderStyles.length];
            const isActive = idx === activeIndex;

            return (
              <motion.div
                key={proj.id}
                layout
                transition={{ type: "spring", stiffness: 280, damping: 30 }}
                className={`relative ${style.bg} ${style.text} border-[1.5px] border-foreground ${
                  isActive ? "z-20" : "z-10"
                }`}
              >
                {!isActive && (
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="w-full px-6 sm:px-10 py-4 sm:py-5 flex flex-wrap items-center justify-between gap-4 text-left hover:brightness-105 transition-[filter]"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span className={`font-mono text-[11px] font-bold uppercase tracking-[0.05em] ${style.muted}`}>
                        • {proj.year}
                      </span>
                      <span className="font-sans text-xl sm:text-2xl font-extrabold tracking-tight truncate">
                        {proj.title}
                      </span>
                    </div>
                    <span className={`font-mono text-[11px] font-bold uppercase tracking-[0.05em] border-b border-current pb-0.5 shrink-0 ${style.muted}`}>
                      Open Folder ↗
                    </span>
                  </button>
                )}

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      key={`${proj.id}-content`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 p-6 sm:p-10 lg:p-12 items-center"
                    >
                      <div className="lg:col-span-6 flex flex-col justify-between gap-6">
                        <div>
                          <span className={`inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.06em] mb-4 ${style.muted}`}>
                            <span>•</span>
                            <span>{proj.year}</span>
                            <span>·</span>
                            <span>{proj.status}</span>
                          </span>

                          <h2 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[0.98] mb-4">
                            {proj.title}
                          </h2>

                          <p className={`text-base sm:text-lg leading-relaxed max-w-[44ch] mb-7 ${style.muted}`}>
                            {proj.description}
                          </p>

                          <div className="flex flex-wrap items-center gap-5">
                            <Link
                              href="/work"
                              className={`inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.06em] border-b-2 pb-1 transition-colors ${style.cta}`}
                            >
                              View Project
                              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                            </Link>

                            {proj.url && (
                              <a
                                href={proj.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.06em] border-b pb-1 transition-colors ${style.muted} hover:opacity-100`}
                              >
                                Source / Live
                                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-4">
                          {proj.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className={`px-3 py-1 border-[1.5px] font-mono text-[10px] font-bold uppercase tracking-[0.05em] ${style.chip}`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="lg:col-span-6 relative">
                        <motion.div
                          initial={{ scale: 0.96, rotate: 0.8 }}
                          animate={{ scale: 1, rotate: 0 }}
                          whileHover={{ y: -5, rotate: 0.5, scale: 1.015 }}
                          transition={{ type: "spring", stiffness: 280, damping: 22 }}
                          className="relative bg-surface p-2 sm:p-2.5 border-2 border-foreground shadow-[6px_6px_0_rgba(23,25,30,0.28)]"
                        >
                          <WashiTape
                            tone={style.tape}
                            rotate={-35}
                            className="absolute -top-2.5 -left-6 w-16 z-20"
                          />
                          <WashiTape
                            tone={style.tape}
                            rotate={32}
                            className="absolute -top-2.5 -right-6 w-16 z-20"
                          />
                          <div className="aspect-[16/10] w-full overflow-hidden border border-foreground/20">
                            <ProjectPreview type={proj.preview} />
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
