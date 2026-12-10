import { FadeUp } from "@/components/ui/FadeUp";

const testimonials = [
  {
    quote:
      "Mohammed delivered an exceptional website that exceeded all expectations. The attention to detail in design and code was outstanding.",
    author: "Alex Mercer",
    role: "CEO, Veloce Solutions",
  },
  {
    quote:
      "The branding and vision Rayyan produced for our startup was world-class. Strong creative direction and clear communication throughout.",
    author: "Julian Koren",
    role: "Marketing Lead, Massive Online Marketing",
  },
  {
    quote:
      "One of the sharpest engineers I have worked with—clean architecture, pixel-accurate UI, and rapid iteration on every review.",
    author: "Sarah Park",
    role: "Product Director, Cognizant",
  },
  {
    quote:
      "Rayyan's blend of custom AOSP engineering and responsive interface design brought our hardware integration project to life ahead of schedule.",
    author: "Thomas Ryan",
    role: "Founder, RyTech",
  },
];

export function Testimonials() {
  return (
    <section className="py-16 md:py-24 border-t border-border-subtle">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="mb-10">
            <span className="block font-mono text-xs tracking-[0.04em] text-accent-primary mb-2">
              03 // Client Outcomes
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
              Endorsements
            </h2>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((item, index) => (
            <FadeUp key={item.author} delay={index * 0.05}>
              <blockquote className="flex flex-col justify-between h-full p-7 sm:p-8 rounded-2xl bg-surface border border-border-subtle">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs text-accent-primary">
                      0{index + 1}
                    </span>
                    <div
                      className="flex gap-1 text-accent-secondary text-sm"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} aria-hidden="true">
                          ★
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="text-base sm:text-lg text-foreground leading-relaxed mb-8">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer className="pt-4 border-t border-border-subtle">
                  <cite className="not-italic block font-heading text-base font-medium text-foreground">
                    {item.author}
                  </cite>
                  <span className="block font-mono text-xs text-text-muted mt-0.5">
                    {item.role}
                  </span>
                </footer>
              </blockquote>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
