import { FadeUp } from "@/components/ui/FadeUp";

const stats = [
  { index: "01", value: "11", label: "Projects Shipped", bg: "bg-sticker-mint" },
  { index: "02", value: "12", label: "Deep-Dive Guides", bg: "bg-mat-yellow" },
  { index: "03", value: "1,700+", label: "AOSP & OSS Commits", bg: "bg-sticker-sky" },
  { index: "04", value: "3+ Yrs", label: "Engineering Craft", bg: "bg-sticker-blush" },
];

export function Stats() {
  return (
    <section
      aria-label="Key metrics"
      className="border-b-[1.5px] border-border-subtle py-5 md:py-6"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((stat, index) => (
            <FadeUp key={stat.label} delay={index * 0.04}>
              <div className="flex items-center justify-between gap-2 px-4 py-3.5 bg-surface border-[1.5px] border-foreground sticker-shadow">
                <div className="min-w-0">
                  <span className="block font-pixel-display text-2xl sm:text-3xl font-bold tabular-nums text-foreground leading-none mb-1">
                    {stat.value}
                  </span>
                  <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.04em] text-text-muted truncate">
                    {stat.label}
                  </span>
                </div>
                <span
                  className={`hidden sm:inline-flex w-7 h-7 ${stat.bg} border-[1.5px] border-foreground items-center justify-center font-mono text-[10px] font-bold text-foreground shrink-0`}
                >
                  {stat.index}
                </span>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
