import { FadeUp } from "@/components/ui/FadeUp";

const techCategories = [
  {
    index: "01",
    title: "Full-Stack Engineering",
    description:
      "Architecting production web applications with modern component patterns, type-safe APIs, and predictable caching.",
    skills: ["React 19", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Firebase"],
    bg: "bg-sticker-sky",
  },
  {
    index: "02",
    title: "Design Engineering & Motion",
    description:
      "Building tokenized design systems, high-contrast interfaces, and fluid physics-based motion.",
    skills: ["Figma", "Tailwind CSS", "Framer Motion", "Lenis", "Design Tokens", "Blender"],
    bg: "bg-sticker-blush",
  },
  {
    index: "03",
    title: "Mobile & AOSP",
    description:
      "Developing native Jetpack Compose apps alongside custom Android kernels and thermal/scheduler optimization.",
    skills: ["Kotlin", "Jetpack Compose", "AOSP", "Linux Kernel", "Clang / LLVM", "Perfetto"],
    bg: "bg-sticker-mint",
  },
  {
    index: "04",
    title: "Digital Media Production",
    description:
      "Producing color-calibrated video assets, LUT workflows, and clean motion graphics for product launches.",
    skills: ["DaVinci Resolve", "Color Grading", "After Effects", "Motion Systems"],
    bg: "bg-mat-yellow",
  },
];

export function TechStack() {
  return (
    <section className="py-12 md:py-16 border-b-[1.5px] border-border-subtle">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="mb-8">
            <span className="block font-hand text-2xl text-accent-primary mb-1">
              02 · technical stack
            </span>
            <h2 className="font-pixel-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-foreground">
              Disciplines &amp; Toolchains
            </h2>
          </div>
        </FadeUp>

        <div className="border-t-[1.5px] border-border-subtle divide-y-[1.5px] divide-border-subtle">
          {techCategories.map((category, index) => (
            <FadeUp key={category.index} delay={index * 0.05}>
              <div className="py-7 md:py-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 flex items-baseline gap-4">
                  <span className="font-mono text-xs font-bold text-accent-primary shrink-0">
                    {category.index}
                  </span>
                  <h3 className="font-sans text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                    {category.title}
                  </h3>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-[58ch]">
                    {category.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, sIdx) => (
                      <span
                        key={skill}
                        className={`px-3 py-1.5 rounded-xl border-[1.5px] border-foreground font-mono text-xs font-bold text-foreground ${
                          sIdx === 0 ? category.bg : "bg-surface"
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
