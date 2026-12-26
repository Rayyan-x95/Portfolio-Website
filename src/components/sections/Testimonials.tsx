import { Star } from "lucide-react";
import { FadeUp } from "@/components/ui/FadeUp";
import { WashiTape } from "@/components/ui/PaperAccents";

const testimonials = [
  {
    quote:
      "Mohammed delivered an exceptional website that exceeded all expectations. The attention to detail in design and code was outstanding.",
    author: "Alex Mercer",
    role: "CEO, Veloce Solutions",
    tape: "mint" as const,
    rot: "-0.8deg",
  },
  {
    quote:
      "The branding and vision Rayyan produced for our startup was world-class. Strong creative direction and clear communication throughout.",
    author: "Julian Koren",
    role: "Marketing Lead, Massive Online Marketing",
    tape: "yellow" as const,
    rot: "0.8deg",
  },
  {
    quote:
      "One of the sharpest engineers I have worked with—clean architecture, pixel-accurate UI, and rapid iteration on every review.",
    author: "Sarah Park",
    role: "Product Director, Cognizant",
    tape: "sky" as const,
    rot: "0.6deg",
  },
  {
    quote:
      "Rayyan's blend of custom AOSP engineering and responsive interface design brought our hardware integration project to life ahead of schedule.",
    author: "Thomas Ryan",
    role: "Founder, RyTech",
    tape: "blush" as const,
    rot: "-0.7deg",
  },
];

export function Testimonials() {
  return (
    <section className="py-12 md:py-16 border-b-[1.5px] border-border-subtle">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="mb-10">
            <span className="block font-hand text-2xl text-accent-primary mb-1">
              03 · client outcomes
            </span>
            <h2 className="font-pixel-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-foreground">
              Endorsements
            </h2>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {testimonials.map((item, index) => (
            <FadeUp key={item.author} delay={index * 0.05}>
              <blockquote
                className="relative flex flex-col justify-between h-full p-7 sm:p-8 pt-9 rounded-2xl bg-surface border-[1.5px] border-foreground sticker-shadow hover:rotate-0 transition-transform duration-200"
                style={{ transform: `rotate(${item.rot})` }}
              >
                <WashiTape
                  tone={item.tape}
                  rotate={index % 2 === 0 ? -4 : 4}
                  className="absolute -top-2.5 left-8"
                />
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs font-bold text-accent-primary">
                      0{index + 1}
                    </span>
                    <div
                      className="flex gap-1 text-foreground"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-mat-yellow text-foreground"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>

                  <p className="font-hand text-2xl sm:text-[26px] text-foreground leading-snug mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer className="pt-4 border-t-[1.5px] border-border-subtle">
                  <cite className="not-italic block font-sans text-base font-extrabold text-foreground">
                    {item.author}
                  </cite>
                  <span className="block font-mono text-xs font-semibold text-text-muted mt-0.5">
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
