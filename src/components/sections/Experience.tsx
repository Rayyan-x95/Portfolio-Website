import { FadeUp } from "@/components/ui/FadeUp";

const experiences = [
  {
    role: "Founder & Lead Designer",
    company: "Ninety5 Studio",
    year: "2023 — PRESENT",
    desc: "Leading a creative engineering studio focused on uniting low-level system performance with bespoke web and product design.",
    status: "Active",
    accent: "primary" as const,
  },
  {
    role: "B.E. Computer Science",
    company: "Dhaanish Ahmed College of Engineering",
    year: "2025 — 2029",
    desc: "Pursuing computer science and systems architecture while expanding the Ninety5 engineering practice.",
    status: "Academic",
    accent: "secondary" as const,
  },
  {
    role: "Design Engineer",
    company: "Independent",
    year: "2022 — PRESENT",
    desc: "Partnering with product teams to architect design systems, motion-driven Next.js interfaces, and Core Web Vitals optimization.",
    status: "Active",
    accent: "primary" as const,
  },
  {
    role: "ROM & Kernel Developer",
    company: "AOSP Projects",
    year: "2021 — 2023",
    desc: "Engineered custom Android builds and kernel configurations focused on EAS task placement, thermal stability, and ZRAM tuning.",
    status: "Foundation",
    accent: "neutral" as const,
  },
  {
    role: "UI/UX Intern",
    company: "Cognifyz Tech",
    year: "2026",
    desc: "Contributed to component-system documentation and accessibility-first interface workflows.",
    status: "Internship",
    accent: "neutral" as const,
  },
];

export function Experience() {
  return (
    <section className="py-20 md:py-28 border-t border-border-subtle bg-inset">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Header */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <FadeUp>
              <span className="block font-mono text-xs tracking-[0.04em] text-accent-primary mb-3">
                02 // Trajectory
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-foreground mb-4">
                Career Path
              </h2>
              <p className="text-base text-text-secondary leading-relaxed max-w-[38ch]">
                Progression from low-level Android kernel tinkering to founding a studio shipping production software.
              </p>
            </FadeUp>
          </div>

          {/* Right Clean Left-Rail Timeline */}
          <div className="lg:col-span-8 relative border-l border-border-strong pl-6 sm:pl-10 space-y-6">
            {experiences.map((exp, index) => {
              const badgeClasses =
                exp.accent === "primary"
                  ? "bg-accent-primary/15 text-accent-primary border-accent-primary/30"
                  : exp.accent === "secondary"
                  ? "bg-accent-secondary/15 text-accent-secondary border-accent-secondary/30"
                  : "bg-inset text-text-secondary border-border-subtle";

              const dotClasses =
                exp.accent === "primary"
                  ? "bg-accent-primary"
                  : exp.accent === "secondary"
                  ? "bg-accent-secondary"
                  : "bg-text-muted";

              return (
                <FadeUp key={`${exp.role}-${exp.year}`} delay={index * 0.05}>
                  <article className="relative p-6 sm:p-8 rounded-2xl bg-surface border border-border-subtle hover:border-border-strong transition-colors">
                    {/* Rail Indicator Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[31px] sm:-left-[47px] top-8 w-3 h-3 rounded-full ring-4 ring-inset ${dotClasses}`}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <span className="font-mono text-xs tracking-[0.04em] text-text-muted">
                        {exp.year}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-lg border font-mono text-[11px] tracking-[0.04em] ${badgeClasses}`}
                      >
                        {exp.status}
                      </span>
                    </div>

                    <h3 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-foreground mb-1">
                      {exp.role}
                    </h3>
                    <p className="font-mono text-xs tracking-[0.04em] text-accent-primary mb-4">
                      @ {exp.company}
                    </p>
                    <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-[60ch]">
                      {exp.desc}
                    </p>
                  </article>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
