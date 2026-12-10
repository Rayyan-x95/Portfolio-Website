import { FadeUp } from "@/components/ui/FadeUp";

const techCategories = [
  {
    index: "01",
    title: "Full-Stack Engineering",
    description:
      "Architecting production web applications with modern component patterns, type-safe APIs, and predictable caching.",
    skills: ["React 19", "Next.js 15", "TypeScript", "Node.js", "PostgreSQL", "Firebase"],
  },
  {
    index: "02",
    title: "Design Engineering & 3D",
    description:
      "Building tokenized design systems, high-contrast interfaces, and GPU-accelerated spatial visuals.",
    skills: ["Figma", "Tailwind CSS", "Framer Motion", "GSAP", "Blender", "Three.js"],
  },
  {
    index: "03",
    title: "Mobile & AOSP",
    description:
      "Developing native Jetpack Compose apps alongside custom Android kernels and thermal/scheduler optimization.",
    skills: ["Kotlin", "Jetpack Compose", "AOSP", "Linux Kernel", "Clang / LLVM", "Perfetto"],
  },
  {
    index: "04",
    title: "Digital Media Production",
    description:
      "Producing color-calibrated video assets, LUT workflows, and clean motion graphics for product launches.",
    skills: ["DaVinci Resolve", "Color Grading", "After Effects", "Motion Systems"],
  },
];

export function TechStack() {
  return (
    <section className="py-16 md:py-24 border-t border-border-subtle bg-inset">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="mb-10">
            <span className="block font-mono text-xs tracking-[0.04em] text-accent-primary mb-2">
              02 // Technical Stack
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
              Disciplines &amp; Toolchains
            </h2>
          </div>
        </FadeUp>

        <div className="border-t border-border-subtle divide-y divide-border-subtle">
          {techCategories.map((category, index) => (
            <FadeUp key={category.index} delay={index * 0.05}>
              <div className="py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 flex items-baseline gap-4">
                  <span className="font-mono text-xs text-accent-primary shrink-0">
                    {category.index}
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-foreground">
                    {category.title}
                  </h3>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-[58ch]">
                    {category.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-md bg-surface border border-border-subtle font-mono text-xs text-text-secondary"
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
