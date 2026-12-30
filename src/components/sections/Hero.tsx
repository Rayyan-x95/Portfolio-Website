"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Code2,
  Cpu,
  FlaskConical,
  FolderKanban,
  Home,
  Mail,
  PenTool,
} from "lucide-react";
import {
  SkyDoodleConfetti,
  SkyDoodleLoop,
  SkyDoodleSemicircle,
  SkyDoodleWaves,
} from "@/components/ui/PaperAccents";

const featuredDeck = [
  {
    id: "ujrat",
    tag: "PRODUCT & SAAS",
    year: "2026",
    title: "UJRAT — GST + UPI",
    href: "/work",
  },
  {
    id: "titan",
    tag: "WEB & APPS",
    year: "2026",
    title: "TITAN — OFFLINE PWA",
    href: "/work",
  },
  {
    id: "educard",
    tag: "SYSTEM DESIGN",
    year: "2025",
    title: "EDUCARD — CAMPUS ID",
    href: "/work",
  },
  {
    id: "ninety5",
    tag: "BRAND & UI",
    year: "2025",
    title: "NINETY5 — FLAGSHIP",
    href: "/work",
  },
];

const dockItems = [
  { label: "Home", href: "/", icon: Home, bg: "bg-[#FBF9F4] text-foreground" },
  { label: "Case Study", href: "/work", icon: FolderKanban, bg: "bg-[#C8E2FF] text-[#1742A8]" },
  { label: "Playground", href: "/labs", icon: FlaskConical, bg: "bg-[#D9CCFF] text-[#42288A]" },
  { label: "Contact", href: "#contact", icon: Mail, bg: "bg-[#F4C844] text-foreground" },
];

const stickerSpring = {
  type: "spring" as const,
  stiffness: 340,
  damping: 20,
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [deckIndex, setDeckIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Subtle GPU-only parallax layers
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);
  const doodleY = useTransform(scrollYProgress, [0, 1], [0, -64]);

  const orderedDeck = [
    featuredDeck[deckIndex],
    featuredDeck[(deckIndex + 1) % featuredDeck.length],
    featuredDeck[(deckIndex + 2) % featuredDeck.length],
  ];

  const handleCycleDeck = () => {
    setDeckIndex((prev) => (prev + 1) % featuredDeck.length);
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[100svh] pt-[60px] flex flex-col justify-between overflow-x-clip overflow-y-hidden bg-[#3B72A8] border-b-[1.5px] border-foreground/20"
    >
      {/* Full-Bleed Sunlit Hillside & Sky Backdrop with gentle scroll parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src="/hero-hillside.jpg"
          alt="Sunlit rolling green meadow under a soft blue sky with a cumulus cloud"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1D4B83]/28 via-[#23568F]/08 to-[#1B3314]/38"
        />
      </motion.div>

      {/* Sparse Hand-Drawn Sky Doodles with faster parallax depth */}
      <motion.div
        style={{ y: doodleY }}
        className="hidden md:block pointer-events-none select-none z-[1] absolute inset-0"
        aria-hidden="true"
      >
        <SkyDoodleLoop
          className="absolute right-[14%] top-[24%] w-16 lg:w-20 animate-float-gentle opacity-95"
          style={{ ["--doodle-rot" as string]: "10deg" }}
        />
        <SkyDoodleWaves
          className="absolute right-[5%] top-[16%] w-14 lg:w-20 animate-float-gentle-alt opacity-90"
          style={{ ["--doodle-rot" as string]: "-6deg" }}
        />
        <SkyDoodleSemicircle
          className="absolute left-[5%] bottom-[27%] w-20 lg:w-24 animate-float-gentle opacity-90"
          style={{ ["--doodle-rot" as string]: "-8deg" }}
        />
        <SkyDoodleConfetti
          className="absolute right-[8%] bottom-[31%] w-16 lg:w-20 animate-float-gentle-alt opacity-95"
          style={{ ["--doodle-rot" as string]: "6deg" }}
        />
      </motion.div>

      {/* Minimal Centered Frame */}
      <div className="relative z-10 flex-1 mx-auto max-w-[1400px] w-full px-5 sm:px-8 lg:px-12 py-7 sm:py-9 flex flex-col justify-between gap-8">
        {/* Top Minimal Name Anchor */}
        <motion.div
          initial={{ y: -8, opacity: 0.9 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center pt-1"
        >
          <span className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-white/95 drop-shadow-[0_1px_6px_rgba(14,36,72,0.45)]">
            Mohammed Rayyan M
          </span>
        </motion.div>

        {/* CENTER: Tagline Headline + Spring-Popping Pastel Stickers */}
        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="flex flex-col items-center text-center will-change-transform"
        >
          <div className="relative inline-block sm:px-20 lg:px-28">
            <h1 className="font-sans font-extrabold uppercase text-white tracking-[-0.045em] leading-[0.89] text-[clamp(3rem,8.6vw,7rem)] drop-shadow-[0_8px_30px_rgba(14,36,72,0.34)] select-none">
              <motion.span
                initial={{ y: 18, opacity: 0.9 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="block relative"
              >
                BUILDING
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0.72, rotate: -10, opacity: 0 }}
                  animate={{ scale: 1, rotate: -4, opacity: 1 }}
                  whileHover={{ scale: 1.09, rotate: 2, y: -3 }}
                  transition={{ ...stickerSpring, delay: 0.2 }}
                  className="pointer-events-auto cursor-default hidden sm:inline-flex items-center gap-1.5 absolute -top-4 -right-6 lg:-right-28 bg-[#C8E2FF] border border-white/80 px-2.5 py-1 rounded-md text-[11px] font-sans font-semibold tracking-normal normal-case text-[#17191E] shadow-md whitespace-nowrap"
                >
                  <span className="w-4.5 h-4.5 rounded-full bg-[#2653E0] text-white flex items-center justify-center">
                    <PenTool className="w-2.5 h-2.5" />
                  </span>
                  UI/UX Design
                </motion.span>
              </motion.span>

              <motion.span
                initial={{ y: 20, opacity: 0.9 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.54, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="block relative"
              >
                SYSTEMS
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0.72, rotate: 10, opacity: 0 }}
                  animate={{ scale: 1, rotate: 4, opacity: 1 }}
                  whileHover={{ scale: 1.09, rotate: -2, y: -3 }}
                  transition={{ ...stickerSpring, delay: 0.28 }}
                  className="pointer-events-auto cursor-default hidden sm:inline-flex items-center gap-1.5 absolute top-[48%] -translate-y-1/2 -left-10 lg:-left-32 bg-[#A8E5BE] border border-white/80 px-2.5 py-1 rounded-md text-[11px] font-sans font-semibold tracking-normal normal-case text-[#17191E] shadow-md whitespace-nowrap"
                >
                  <span className="w-4.5 h-4.5 rounded-full bg-emerald-700 text-white flex items-center justify-center">
                    <Cpu className="w-2.5 h-2.5" />
                  </span>
                  AOSP &amp; Kernels
                </motion.span>
              </motion.span>

              <motion.span
                initial={{ y: 22, opacity: 0.9 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.56, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="block relative"
              >
                THAT FEEL
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0.72, rotate: -8, opacity: 0 }}
                  animate={{ scale: 1, rotate: -2, opacity: 1 }}
                  whileHover={{ scale: 1.09, rotate: 3, y: -3 }}
                  transition={{ ...stickerSpring, delay: 0.36 }}
                  className="pointer-events-auto cursor-default hidden sm:inline-flex items-center gap-1.5 absolute -bottom-3 -right-8 lg:-right-24 bg-[#FFD3E0] border border-white/80 px-2.5 py-1 rounded-md text-[11px] font-sans font-semibold tracking-normal normal-case text-[#17191E] shadow-md whitespace-nowrap"
                >
                  <span className="w-4.5 h-4.5 rounded-full bg-[#F54B84] text-white flex items-center justify-center">
                    <Code2 className="w-2.5 h-2.5" />
                  </span>
                  Full-Stack Web
                </motion.span>
              </motion.span>

              <motion.span
                initial={{ y: 24, opacity: 0.9 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.58, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                <span className="font-serif-italic italic font-normal lowercase tracking-[-0.015em] text-[#F4C844] drop-shadow-[0_4px_18px_rgba(14,36,72,0.5)] pr-1">
                  alive
                </span>
                <span className="text-white">.</span>
              </motion.span>
            </h1>
          </div>

          {/* Mobile compact discipline stickers */}
          <div className="flex sm:hidden flex-wrap justify-center gap-1.5 mt-4">
            <span className="inline-flex items-center gap-1 rounded-md bg-[#A8E5BE] px-2.5 py-1 text-[11px] font-semibold text-[#17191E]">
              <Cpu className="w-3 h-3" aria-hidden="true" />
              AOSP
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-[#C8E2FF] px-2.5 py-1 text-[11px] font-semibold text-[#17191E]">
              <PenTool className="w-3 h-3" aria-hidden="true" />
              UI/UX
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-[#FFD3E0] px-2.5 py-1 text-[11px] font-semibold text-[#17191E]">
              <Code2 className="w-3 h-3" aria-hidden="true" />
              Next.js
            </span>
          </div>
        </motion.div>

        {/* BOTTOM ROW: Tagline + CTAs | Spring Dock Magnification | Shuffling Deck */}
        <motion.div
          initial={{ y: 16, opacity: 0.9 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end"
        >
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs sm:text-sm font-medium text-white/95 drop-shadow-[0_2px_8px_rgba(14,36,72,0.55)] leading-snug">
              — Not just raw benchmarks.
              <br />
              <span className="font-hand text-xl sm:text-2xl text-[#F4C844] leading-none">
                crafted for humans too.
              </span>
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <motion.a
                href="#contact"
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={stickerSpring}
                className="group inline-flex min-h-[38px] items-center gap-1.5 px-4 rounded-full bg-[#181818] hover:bg-[#2653E0] text-white text-[11px] font-mono font-semibold uppercase tracking-[0.04em] transition-colors"
              >
                Contact
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </motion.a>
              <motion.div whileHover={{ y: -2, scale: 1.03 }} whileTap={{ scale: 0.96 }} transition={stickerSpring}>
                <Link
                  href="/work"
                  className="inline-flex min-h-[38px] items-center gap-1 px-4 rounded-full hero-glass text-white hover:bg-white/25 text-[11px] font-mono font-semibold uppercase tracking-[0.04em] transition-colors"
                >
                  Work
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Center macOS-style Spring Floating Dock */}
          <div className="hidden lg:flex lg:col-span-4 justify-center">
            <nav
              aria-label="Quick dock"
              className="hero-glass rounded-2xl p-1.5 flex items-center gap-2"
            >
              {dockItems.map((item) => {
                const Icon = item.icon;
                const inner = (
                  <motion.span
                    whileHover={{ y: -9, scale: 1.18 }}
                    whileTap={{ scale: 0.92 }}
                    transition={stickerSpring}
                    className={`relative group/dock w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center shadow-sm`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    <span className="pointer-events-none opacity-0 group-hover/dock:opacity-100 transition-opacity absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-folder-ink text-white font-mono text-[9.5px] font-semibold whitespace-nowrap shadow">
                      {item.label}
                    </span>
                  </motion.span>
                );
                return item.href.startsWith("#") ? (
                  <a key={item.label} href={item.href} title={item.label} aria-label={item.label}>
                    {inner}
                  </a>
                ) : (
                  <Link key={item.label} href={item.href} title={item.label} aria-label={item.label}>
                    {inner}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Shuffling Glass Case-Study Deck */}
          <div className="hidden md:flex lg:col-span-4 justify-end">
            <div className="relative w-full max-w-[300px] pt-11">
              {orderedDeck
                .slice(1)
                .reverse()
                .map((card, i) => {
                  const depth = 2 - i;
                  return (
                    <motion.div
                      key={card.id}
                      layout
                      aria-hidden="true"
                      animate={{
                        top: (2 - depth) * 20,
                        scale: 1 - depth * 0.045,
                        opacity: depth === 2 ? 0.68 : 0.88,
                      }}
                      transition={{ type: "spring", stiffness: 280, damping: 26 }}
                      className="absolute inset-x-0 rounded-xl hero-glass px-3.5 py-1.5 text-white/90 pointer-events-none"
                    >
                      <div className="flex justify-between font-mono text-[9.5px] font-semibold leading-none">
                        <span>{card.tag}</span>
                        <span>{card.year}</span>
                      </div>
                    </motion.div>
                  );
                })}

              <div className="relative z-10 overflow-hidden rounded-xl hero-glass p-3 text-white">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={orderedDeck[0].id}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] text-white/85 mb-1">
                      <span>{orderedDeck[0].tag}</span>
                      <span>{orderedDeck[0].year}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <Link href={orderedDeck[0].href} className="group min-w-0 flex-1">
                        <p className="font-sans text-xs font-bold text-white truncate">
                          {orderedDeck[0].title}
                        </p>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-white/90 group-hover:text-[#F4C844] transition-colors mt-0.5">
                          View Case Study
                          <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                        </span>
                      </Link>
                      <motion.button
                        type="button"
                        onClick={handleCycleDeck}
                        whileHover={{ scale: 1.12, rotate: 6 }}
                        whileTap={{ scale: 0.9 }}
                        aria-label="Next featured project"
                        className="w-7 h-7 rounded-lg bg-white/20 hover:bg-white/35 flex items-center justify-center text-white transition-colors shrink-0"
                      >
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </motion.button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
