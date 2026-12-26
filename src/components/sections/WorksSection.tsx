"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, CheckCircle2, Layers, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeUp } from "@/components/ui/FadeUp";
import { projects, type PortfolioProject, type ProjectCategory } from "@/lib/projects";
import { ProjectPreview } from "./ProjectPreview";

const categories: ("All" | ProjectCategory)[] = [
  "All",
  "Web & Apps",
  "Systems & Mobile",
  "Tools & 3D",
];

const tabColors = [
  "bg-folder-ink text-white",
  "bg-folder-blue text-white",
  "bg-mat-yellow text-foreground",
  "bg-folder-pink text-foreground",
];

export function WorksSection({
  limit,
  enableFilter = false,
  excludeIds,
  compact = false,
}: {
  limit?: number;
  enableFilter?: boolean;
  excludeIds?: string[];
  compact?: boolean;
}) {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const pool = useMemo(
    () => (excludeIds?.length ? projects.filter((p) => !excludeIds.includes(p.id)) : projects),
    [excludeIds]
  );

  const availableCategories = useMemo(
    () => categories.filter((cat) => cat === "All" || pool.some((p) => p.category === cat)),
    [pool]
  );

  const displayedProjects = useMemo(() => {
    const base =
      activeCategory === "All"
        ? pool
        : pool.filter((p) => p.category === activeCategory);
    return limit ? base.slice(0, limit) : base;
  }, [activeCategory, limit, pool]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <div className="w-full">
      {enableFilter && (
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-7 border-b-[1.5px] border-border-subtle">
          <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {availableCategories.map((cat) => {
              const count =
                cat === "All"
                  ? pool.length
                  : pool.filter((p) => p.category === cat).length;
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative isolate inline-flex min-h-[38px] items-center gap-2 px-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.04em] border-[1.5px] transition-colors duration-150 ${
                    active
                      ? "text-foreground border-foreground"
                      : "bg-surface text-text-secondary border-border-subtle hover:border-foreground hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={compact ? "works-filter-tab-home" : "works-filter-tab"}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-mat-yellow sticker-shadow -z-10"
                    />
                  )}
                  <span>{cat}</span>
                  <span className={active ? "text-foreground/75" : "text-text-muted"}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs font-bold text-text-muted">
            Showing {displayedProjects.length} of {pool.length} builds
          </span>
        </div>
      )}

      {/* Project Grid (compact 3-col on homepage, spacious 2-col on /work) */}
      <div
        className={
          compact
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            : "grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
        }
      >
        {displayedProjects.map((project, index) => {
          const tabColor = tabColors[index % tabColors.length];
          return (
            <FadeUp key={project.id} delay={(index % (compact ? 3 : 2)) * 0.05}>
              <article className="group flex flex-col h-full">
                {/* Dark / Colored Folder Frame */}
                <div
                  className={`bg-folder-ink border-2 border-foreground shadow-[4px_4px_0_rgba(23,25,30,0.16)] group-hover:-translate-y-1 transition-transform duration-200 ${
                    compact ? "p-2.5" : "p-3 sm:p-4"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-white/15">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.04em] text-white/80 truncate">
                      • {project.year} · {project.category}
                    </span>
                    <span
                      className={`px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.04em] shrink-0 ${tabColor}`}
                    >
                      {project.metricValue}
                    </span>
                  </div>
                  <div
                    className={`w-full overflow-hidden border border-white/15 ${
                      compact ? "aspect-[16/9]" : "aspect-[16/10]"
                    }`}
                  >
                    <ProjectPreview type={project.preview} />
                  </div>
                </div>

                {/* Clean Title & Actions Below Card */}
                <div className={`flex flex-col flex-1 ${compact ? "pt-3" : "pt-4"} text-left`}>
                  <h3
                    className={`font-sans font-extrabold tracking-tight text-foreground group-hover:text-folder-blue transition-colors mb-1 ${
                      compact ? "text-lg" : "text-xl sm:text-2xl"
                    }`}
                  >
                    {project.title}
                  </h3>
                  <p
                    className={`text-sm text-text-secondary leading-relaxed mb-3 ${
                      compact ? "line-clamp-2" : ""
                    }`}
                  >
                    {project.description}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-border-subtle">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[34px] items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.04em] text-foreground hover:text-folder-blue transition-colors"
                    >
                      <Layers className="w-3.5 h-3.5 text-folder-blue" aria-hidden="true" />
                      Inspect
                    </button>

                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} repository or live site`}
                        className="inline-flex min-h-[34px] items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-[0.04em] text-text-secondary hover:text-foreground transition-colors"
                      >
                        Source
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.04em] text-text-muted">
                        Case Brief
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </FadeUp>
          );
        })}
      </div>

      {/* Interactive Notebook Dossier Modal */}
      <AnimatePresence>
        {selectedProject && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-[#17191E]/55 backdrop-blur-sm z-[180]"
            />

            <div className="fixed inset-0 z-[190] flex items-center justify-center p-4 pointer-events-none">
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`${selectedProject.title} architecture overview`}
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-paper border-2 border-foreground shadow-[8px_8px_0_rgba(23,25,30,0.28)] pointer-events-auto"
              >
                <div className="flex items-center justify-between px-6 py-4 border-b-2 border-foreground bg-mat-yellow sticky top-0 z-10">
                  <div className="font-mono text-xs font-bold uppercase tracking-[0.05em] text-foreground">
                    {selectedProject.year} {"//"} {selectedProject.category}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="inline-flex w-9 h-9 items-center justify-center bg-surface border-[1.5px] border-foreground text-foreground hover:bg-folder-ink hover:text-surface transition-colors"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="p-6 md:p-8 space-y-6">
                  <div className="aspect-[16/8] border-[1.5px] border-foreground overflow-hidden">
                    <ProjectPreview type={selectedProject.preview} />
                  </div>

                  <div>
                    <h3 className="font-sans text-3xl font-extrabold tracking-tight text-foreground mb-2">
                      {selectedProject.title}
                    </h3>
                    <p className="text-base text-text-secondary leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-surface border-[1.5px] border-foreground">
                    <div>
                      <span className="block font-mono text-[10px] font-bold uppercase text-text-muted">
                        Role
                      </span>
                      <span className="text-sm font-bold text-foreground">
                        {selectedProject.role}
                      </span>
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] font-bold uppercase text-text-muted">
                        {selectedProject.metricLabel}
                      </span>
                      <span className="text-sm font-bold text-folder-blue">
                        {selectedProject.metricValue}
                      </span>
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] font-bold uppercase text-text-muted">
                        Status
                      </span>
                      <span className="text-sm font-bold text-foreground">
                        {selectedProject.status}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-bold uppercase tracking-[0.04em] text-text-muted mb-3">
                      Key Engineering Decisions
                    </h4>
                    <ul className="space-y-2.5">
                      {selectedProject.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-text-secondary">
                          <CheckCircle2 className="w-4 h-4 text-folder-blue shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-surface border-[1.5px] border-foreground/40 font-mono text-xs font-semibold text-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t-[1.5px] border-border-subtle flex flex-wrap items-center justify-between gap-3">
                    {selectedProject.url ? (
                      <a
                        href={selectedProject.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 bg-folder-ink text-surface border-[1.5px] border-foreground px-6 font-mono text-xs font-bold uppercase tracking-[0.04em] hover:bg-folder-blue transition-colors"
                      >
                        Open Project Link
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-mono text-xs text-text-muted">
                        Private / internal build — walkthrough available on request.
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      className="inline-flex min-h-[44px] items-center px-5 border-[1.5px] border-foreground bg-surface text-xs font-mono font-bold uppercase tracking-[0.04em] text-foreground hover:bg-mat-yellow transition-colors"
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
