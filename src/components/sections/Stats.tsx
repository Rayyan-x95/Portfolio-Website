import { FadeUp } from "@/components/ui/FadeUp";

const stats = [
  { index: "01", value: "100+", label: "Clients Served", sub: "Global remote engagements" },
  { index: "02", value: "400+", label: "Shipped Builds", sub: "Web, mobile & brand systems" },
  { index: "03", value: "1,700+", label: "Contributions", sub: "Open source & AOSP commits" },
  { index: "04", value: "3+ Yrs", label: "Engineering Craft", sub: "Production UI & systems" },
];

export function Stats() {
  return (
    <section
      aria-label="Key metrics"
      className="border-y border-border-subtle bg-inset"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 sm:divide-x divide-border-subtle">
          {stats.map((stat, index) => (
            <FadeUp key={stat.label} delay={index * 0.05}>
              <div className="py-8 md:py-10 px-4 sm:px-6 flex flex-col justify-between h-full">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs text-accent-primary">{stat.index}</span>
                  <span className="font-mono text-[11px] tracking-[0.04em] text-text-muted">
                    {stat.label}
                  </span>
                </div>
                <div>
                  <span className="block font-heading text-4xl md:text-5xl font-medium tracking-tight tabular-nums text-foreground">
                    {stat.value}
                  </span>
                  <span className="block mt-1.5 font-mono text-xs text-text-muted">
                    {stat.sub}
                  </span>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
