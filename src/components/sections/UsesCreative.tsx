import { FadeUp } from "@/components/ui/FadeUp";

const tools = [
  {
    name: "Figma",
    sub: "Interface Design",
    icon: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" aria-hidden="true">
        <path d="M12 0H8a4 4 0 0 0 0 8h4V0z" />
        <circle cx="16" cy="4" r="4" />
        <path d="M12 8H8a4 4 0 0 0 0 8h4V8z" />
        <circle cx="16" cy="12" r="4" />
        <path d="M8 16a4 4 0 0 0-4 4 4 4 0 0 0 4 4h4v-8H8z" />
      </svg>
    ),
  },
  {
    name: "Framer",
    sub: "Interactive Prototypes",
    icon: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" aria-hidden="true">
        <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" />
      </svg>
    ),
  },
  {
    name: "Photoshop",
    sub: "Raster & Assets",
    icon: () => (
      <span className="font-heading text-base font-medium">Ps</span>
    ),
  },
  {
    name: "Illustrator",
    sub: "Vector Systems",
    icon: () => (
      <span className="font-heading text-base font-medium">Ai</span>
    ),
  },
  {
    name: "After Effects",
    sub: "Motion Graphics",
    icon: () => (
      <span className="font-heading text-base font-medium">Ae</span>
    ),
  },
  {
    name: "Premiere Pro",
    sub: "Video Editing",
    icon: () => (
      <span className="font-heading text-base font-medium">Pr</span>
    ),
  },
  {
    name: "DaVinci Resolve",
    sub: "Color & Grading",
    icon: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" aria-hidden="true">
        <circle cx="12" cy="7" r="3" />
        <circle cx="7.5" cy="15.5" r="3" />
        <circle cx="16.5" cy="15.5" r="3" />
      </svg>
    ),
  },
  {
    name: "Lightroom",
    sub: "Photo Grading",
    icon: () => (
      <span className="font-heading text-base font-medium">Lr</span>
    ),
  },
];

export function UsesCreative() {
  return (
    <section className="py-12 md:py-14 border-b-[1.5px] border-border-subtle">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <FadeUp>
              <span className="block font-hand text-2xl text-accent-primary mb-1">
                03 · creative
              </span>
              <h2 className="font-pixel-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-foreground mb-4">
                Design &amp; Cinema
              </h2>
              <p className="text-base text-text-secondary leading-relaxed">
                Figma anchors tokenized UI design, Illustrator handles vector geometry, and DaVinci Resolve plus After Effects cover color grading and motion graphics.
              </p>
            </FadeUp>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {tools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <FadeUp key={tool.name} delay={index * 0.03}>
                  <div className="group p-5 rounded-2xl bg-surface border-[1.5px] border-foreground hover:-translate-y-0.5 transition-transform flex flex-col items-center text-center h-full justify-center sticker-shadow">
                    <div className="w-12 h-12 rounded-xl bg-sticker-blush/80 border-[1.5px] border-foreground flex items-center justify-center text-foreground group-hover:bg-mat-yellow transition-colors mb-3.5">
                      <Icon />
                    </div>
                    <h3 className="font-sans text-sm font-extrabold text-foreground mb-0.5">
                      {tool.name}
                    </h3>
                    <p className="font-mono text-[11px] font-semibold text-text-muted">
                      {tool.sub}
                    </p>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
