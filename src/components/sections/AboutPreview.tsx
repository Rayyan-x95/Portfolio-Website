import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Code2, Cpu, PenTool, Sparkles } from "lucide-react";
import { FadeUp } from "@/components/ui/FadeUp";
import { PolaroidLift, StickerPop } from "@/components/ui/MotionPrimitives";
import { WashiTape } from "@/components/ui/PaperAccents";

const skillBlocks = [
  { label: "AOSP & Kernels", mainBg: "bg-mat-yellow text-foreground", badgeBg: "bg-sticker-mint text-foreground", icon: Cpu },
  { label: "Next.js & React", mainBg: "bg-meadow text-foreground", badgeBg: "bg-folder-blue text-white", icon: Code2 },
  { label: "UI/UX Design", mainBg: "bg-folder-pink text-foreground", badgeBg: "bg-mat-yellow text-foreground", icon: PenTool },
  { label: "Motion & 3D", mainBg: "bg-folder-blue text-white", badgeBg: "bg-sticker-lavender text-foreground", icon: Sparkles },
];

export function AboutPreview() {
  return (
    <section className="py-12 md:py-16 border-b-[1.5px] border-border-subtle">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Centered "what's up" box flanked symmetrically */}
        <FadeUp>
          <div className="grid grid-cols-3 items-center mb-8">
            <span className="font-hand text-2xl sm:text-3xl text-text-secondary -rotate-2 justify-self-start">
              about me!
            </span>
            <span className="inline-flex items-center px-5 py-1.5 bg-surface border-[1.5px] border-foreground font-sans text-sm font-extrabold text-foreground sticker-shadow justify-self-center">
              what&apos;s up
            </span>
            <span aria-hidden="true" />
          </div>
        </FadeUp>

        {/* Flanking Taped Polaroids + Handwritten Center Intro + Chunky Skill Stickers */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Taped Polaroid */}
          <FadeUp delay={0.06} className="lg:col-span-3 flex justify-center">
            <PolaroidLift rotate={-3} className="w-full max-w-[240px]">
              <div className="relative bg-surface p-2.5 pb-5 border-[1.5px] border-foreground/85 shadow-[5px_6px_0_rgba(23,25,30,0.14)]">
                <WashiTape
                  tone="mint"
                  rotate={-8}
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-16"
                />
                <div className="relative aspect-[4/4.6] overflow-hidden border border-foreground/15 bg-inset">
                  <Image
                    src="/profile.webp"
                    alt="Mohammed Rayyan M standing against misty green hills"
                    fill
                    sizes="240px"
                    className="object-cover object-center"
                  />
                </div>
                <span className="block text-center font-hand text-lg text-foreground mt-2 leading-none">
                  rayyan · chennai
                </span>
              </div>
            </PolaroidLift>
          </FadeUp>

          {/* Center Handwritten Intro + Skill Sticker Blocks */}
          <FadeUp delay={0.12} className="lg:col-span-6 text-center flex flex-col items-center">
            <p className="font-hand text-[26px] sm:text-[31px] leading-[1.3] text-foreground max-w-[38ch] mb-8">
              I&apos;m a creative technologist who gets a little too excited about making complicated things feel simple. I care about the small details, the frame budget nobody checks, and shipping work that genuinely makes someone&apos;s day easier.
            </p>

            {/* Chunky Colorful Skill Blocks + Adjacent Icon Squares */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-[540px] mb-8">
              {skillBlocks.map((skill, sIdx) => {
                const Icon = skill.icon;
                return (
                  <StickerPop
                    key={skill.label}
                    delay={sIdx * 0.06}
                    rotate={sIdx % 2 === 0 ? -0.8 : 0.8}
                    hoverRotate={sIdx % 2 === 0 ? 1.5 : -1.5}
                    className="flex items-stretch gap-1.5"
                  >
                    <span
                      className={`flex-1 inline-flex items-center justify-center px-4 py-2.5 border-[1.5px] border-foreground font-sans text-sm font-extrabold tracking-tight ${skill.mainBg} sticker-shadow`}
                    >
                      {skill.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-11 border-[1.5px] border-foreground flex items-center justify-center ${skill.badgeBg} sticker-shadow shrink-0`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                  </StickerPop>
                );
              })}
            </div>

            <Link
              href="/about"
              className="group inline-flex min-h-[44px] items-center gap-2.5 pl-2 pr-5 bg-folder-ink hover:bg-folder-blue text-white border-[1.5px] border-foreground font-mono text-xs font-bold uppercase tracking-[0.05em] transition-colors sticker-shadow"
            >
              <span className="w-7 h-7 bg-mat-yellow text-foreground flex items-center justify-center">
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </span>
              Read Full About
            </Link>
          </FadeUp>

          {/* Right Taped Studio Snapshot Card */}
          <FadeUp delay={0.18} className="hidden lg:flex lg:col-span-3 justify-center">
            <PolaroidLift rotate={3} className="w-full max-w-[240px]">
              <div className="relative bg-surface p-2.5 pb-5 border-[1.5px] border-foreground/85 shadow-[5px_6px_0_rgba(23,25,30,0.14)]">
                <WashiTape
                  tone="yellow"
                  rotate={10}
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-16"
                />
                <div className="relative aspect-[4/4.6] overflow-hidden border border-foreground/15 bg-folder-ink p-4 flex flex-col justify-between font-mono text-[10px] text-white">
                  <div className="flex justify-between items-center text-white/65">
                    <span>NINETY5</span>
                    <span>EST. 2024</span>
                  </div>
                  <div className="space-y-2">
                    <span className="block font-pixel-display text-2xl font-bold text-mat-yellow leading-none">
                      BUILD LOG
                    </span>
                    <div className="grid grid-cols-2 gap-1.5">
                      <span className="px-2 py-1 bg-folder-blue text-white font-bold text-center">
                        AOSP
                      </span>
                      <span className="px-2 py-1 bg-meadow text-foreground font-bold text-center">
                        NEXT 15
                      </span>
                      <span className="px-2 py-1 bg-folder-pink text-foreground font-bold text-center">
                        FIGMA
                      </span>
                      <span className="px-2 py-1 bg-mat-yellow text-foreground font-bold text-center">
                        KOTLIN
                      </span>
                    </div>
                  </div>
                  <span className="text-white/60">13.08°N · 80.27°E</span>
                </div>
                <span className="block text-center font-hand text-lg text-foreground mt-2 leading-none">
                  ninety5 desk
                </span>
              </div>
            </PolaroidLift>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
