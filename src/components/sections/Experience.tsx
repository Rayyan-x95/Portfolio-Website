import { FadeUp } from "@/components/ui/FadeUp";

const experiences = [
  {
    role: "Founder & Lead Designer",
    company: "Ninety5 Studio",
    year: "2023 — PRESENT",
    desc: "Leading a creative engineering studio focused on uniting low-level system performance with bespoke web and product design.",
    status: "Active",
    accent: "mint" as const,
  },
  {
    role: "B.E. Computer Science",
    company: "Dhaanish Ahmed College of Engineering",
    year: "2025 — 2029",
    desc: "Pursuing computer science and systems architecture while expanding the Ninety5 engineering practice.",
    status: "Academic",
    accent: "yellow" as const,
  },
  {
    role: "Design Engineer",
    company: "Independent",
    year: "2022 — PRESENT",
    desc: "Partnering with product teams to architect design systems, motion-driven Next.js interfaces, and Core Web Vitals optimization.",
    status: "Active",
    accent: "mint" as const,
  },
  {
    role: "ROM & Kernel Developer",
    company: "AOSP Projects",
    year: "2021 — 2023",
    desc: "Engineered custom Android builds and kernel configurations focused on EAS task placement, thermal stability, and ZRAM tuning.",
    status: "Foundation",
    accent: "sky" as const,
  },
  {
    role: "UI/UX Intern",
    company: "Cognifyz Tech",
    year: "2026",
    desc: "Contributed to component-system documentation and accessibility-first interface workflows.",
    status: "Internship",
    accent: "blush" as const,
  },
];

const badgeMap = {
  mint: { pill: "bg-sticker-mint", dot: "bg-emerald-600" },
  yellow: { pill: "bg-mat-yellow", dot: "bg-amber-600" },
  sky: { pill: "bg-sticker-sky", dot: "bg-sky-blue" },
  blush: { pill: "bg-sticker-blush", dot: "bg-pink-500" },
};

export function Experience() {
  return (
    <section id="trajectory" className="py-12 md:py-16">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <FadeUp>
              <span className="block font-hand text-2xl text-accent-primary mb-1">
                02 · trajectory
              </span>
              <h2 className="font-pixel-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-foreground mb-4">
                Career Path
              </h2>
              <p className="text-base text-text-secondary leading-relaxed max-w-[38ch]">
                Progression from low-level Android kernel tinkering to founding a studio shipping production software.
              </p>
            </FadeUp>
          </div>

          <div className="lg:col-span-8 relative border-l-2 border-foreground/80 pl-6 sm:pl-10 space-y-5">
            {experiences.map((exp, index) => {
              const style = badgeMap[exp.accent];
              return (
                <FadeUp key={`${exp.role}-${exp.year}`} delay={index * 0.05}>
                  <article className="relative p-6 sm:p-7 rounded-2xl bg-surface border-[1.5px] border-foreground sticker-shadow hover:-translate-y-0.5 transition-transform">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[33px] sm:-left-[49px] top-8 w-4 h-4 rounded-full border-2 border-foreground ${style.pill}`}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <span className="font-mono text-xs font-semibold text-text-muted">
                        {exp.year}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full border-[1.5px] border-foreground font-mono text-[10px] font-bold uppercase tracking-[0.04em] text-foreground ${style.pill}`}
                      >
                        {exp.status}
                      </span>
                    </div>

                    <h3 className="font-sans text-xl sm:text-2xl font-extrabold tracking-tight text-foreground mb-1">
                      {exp.role}
                    </h3>
                    <p className="font-mono text-xs font-bold text-accent-primary mb-3">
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
