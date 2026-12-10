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

export function WorksSection({
  limit,
  enableFilter = false,
}: {
  limit?: number;
  enableFilter?: boolean;
}) {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const displayedProjects = useMemo(() => {
    const base =
      activeCategory === "All"
        ? projects
        : projects.filter((p) => p.category === activeCategory);
    return limit ? base.slice(0, limit) : base;
  }, [activeCategory, limit]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {enableFilter && (
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-border-subtle">
            <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const count =
                  cat === "All"
                    ? projects.length
                    : projects.filter((p) => p.category === cat).length;
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat)}
                    className={`inline-flex min-h-[40px] items-center gap-2 px-4 rounded-lg font-mono text-xs tracking-[0.04em] border transition-colors duration-150 ${
                      active
                        ? "bg-accent-primary text-[#09090B] border-accent-primary font-semibold"
                        : "bg-surface text-text-secondary border-border-subtle hover:border-border-strong hover:text-foreground"
                    }`}
                  >
                    <span>{cat}</span>
                    <span className={active ? "text-[#09090B]/70" : "text-text-muted"}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-xs tracking-[0.04em] text-text-muted">
              Showing {displayedProjects.length} of {projects.length} builds
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {displayedProjects.map((project, index) => (
            <FadeUp key={project.id} delay={(index % 2) * 0.06}>
              <article className="group h-full flex flex-col rounded-2xl bg-surface border border-border-subtle hover:border-border-strong transition-colors duration-200 overflow-hidden">
                {/* Preview Surface */}
                <div className="relative aspect-[16/9] border-b border-border-subtle overflow-hidden">
                  <ProjectPreview type={project.preview} />
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-background/85 backdrop-blur-sm border border-border-subtle font-mono text-[11px] tracking-[0.04em] text-text-secondary">
                    {project.metricValue}
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 md:p-8 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-3 mb-4 font-mono text-xs text-text-muted">
                    <span>
                      {String(index + 1).padStart(2, "0")} {"//"} {project.year} · {project.category}
                    </span>
                    <span className="text-accent-primary">{project.status}</span>
                  </div>

                  <h3 className="font-heading text-2xl md:text-3xl font-medium tracking-tight text-foreground group-hover:text-accent-primary transition-colors duration-150 mb-3">
                    {project.title}
                  </h3>

                  <p className="text-sm md:text-base text-text-secondary leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-inset border border-border-subtle font-mono text-[11px] tracking-[0.04em] text-text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Always-Visible Actions */}
                  <div className="mt-auto pt-5 border-t border-border-subtle flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs tracking-[0.04em] text-foreground hover:text-accent-primary transition-colors"
                    >
                      <Layers className="w-4 h-4 text-accent-primary" aria-hidden="true" />
                      Inspect Architecture
                    </button>

                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} repository or live site`}
                        className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs tracking-[0.04em] text-text-secondary hover:text-foreground transition-colors"
                      >
                        Source / Live
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-mono text-xs tracking-[0.04em] text-text-muted">
                        Case Brief
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>

      {/* Interactive Case Inspector Modal */}
      <AnimatePresence>
        {selectedProject && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm z-[180]"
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
                className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-surface border border-border-strong shadow-2xl pointer-events-auto"
              >
                <div className="flex items-center justify-between px-6 py-4 border-b border-border-subtle bg-inset sticky top-0 z-10">
                  <div className="font-mono text-xs tracking-[0.04em] text-accent-primary">
                    {selectedProject.year} {"//"} {selectedProject.category}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="inline-flex w-9 h-9 items-center justify-center rounded-lg border border-border-subtle hover:border-border-strong text-text-secondary hover:text-foreground transition-colors"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="p-6 md:p-8 space-y-6">
                  <div className="aspect-[16/8] rounded-xl border border-border-subtle overflow-hidden">
                    <ProjectPreview type={selectedProject.preview} />
                  </div>

                  <div>
                    <h3 className="font-heading text-3xl font-medium tracking-tight text-foreground mb-2">
                      {selectedProject.title}
                    </h3>
                    <p className="text-base text-text-secondary leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-inset border border-border-subtle">
                    <div>
                      <span className="block font-mono text-[11px] text-text-muted">
                        Role
                      </span>
                      <span className="text-sm font-medium text-foreground">
                        {selectedProject.role}
                      </span>
                    </div>
                    <div>
                      <span className="block font-mono text-[11px] text-text-muted">
                        {selectedProject.metricLabel}
                      </span>
                      <span className="text-sm font-medium text-accent-primary">
                        {selectedProject.metricValue}
                      </span>
                    </div>
                    <div>
                      <span className="block font-mono text-[11px] text-text-muted">
                        Status
                      </span>
                      <span className="text-sm font-medium text-foreground">
                        {selectedProject.status}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs tracking-[0.04em] text-text-muted mb-3">
                      Key Engineering Decisions
                    </h4>
                    <ul className="space-y-2.5">
                      {selectedProject.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-text-secondary">
                          <CheckCircle2
                            className="w-4 h-4 text-accent-primary shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-md bg-inset border border-border-subtle font-mono text-xs text-text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
                    {selectedProject.url ? (
                      <a
                        href={selectedProject.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-accent-primary text-[#09090B] px-6 font-heading text-xs font-medium tracking-[0.04em] hover:bg-foreground transition-colors"
                      >
                        Open Project Link
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-mono text-xs text-text-muted">
                        Private / Studio internal repository — live walkthrough available on request.
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      className="inline-flex min-h-[44px] items-center px-5 rounded-lg border border-border-strong text-xs font-mono tracking-[0.04em] text-text-secondary hover:text-foreground transition-colors"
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
