"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

const springTactile = {
  type: "spring" as const,
  stiffness: 300,
  damping: 22,
  mass: 0.85,
};

export function StickerPop({
  children,
  delay = 0,
  rotate = 0,
  hoverRotate = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  rotate?: number;
  hoverRotate?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 10, rotate }}
      whileInView={{ opacity: 1, scale: 1, y: 0, rotate }}
      viewport={{ once: true, amount: "some" }}
      whileHover={{ y: -4, scale: 1.035, rotate: hoverRotate }}
      whileTap={{ scale: 0.97 }}
      transition={{ ...springTactile, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PolaroidLift({
  children,
  rotate = -2,
  className = "",
}: {
  children: ReactNode;
  rotate?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ rotate }}
      whileHover={{ rotate: 0, y: -7, scale: 1.02 }}
      transition={springTactile}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SmileyWiggle({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      whileHover={{ rotate: [0, -10, 10, -5, 0], scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`cursor-pointer ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function SlabLift({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ rotate: -0.6 }}
      whileHover={{ rotate: 0, y: -5 }}
      whileTap={{ scale: 0.985, y: -1 }}
      transition={springTactile}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const tickerItems = [
  "AOSP & Kernels",
  "Next.js & React 19",
  "UI/UX Systems",
  "Design Tokens",
  "Kotlin & Jetpack Compose",
  "Framer Motion",
  "Ninety5 Studio · Chennai",
];

export function ScrollTapeTicker() {
  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden bg-folder-ink border-b-2 border-foreground py-2.5 select-none group"
    >
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {[0, 1, 2].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 items-center gap-7 pr-7 font-mono text-[11px] font-bold uppercase tracking-[0.09em] text-white"
          >
            {tickerItems.map((item) => (
              <span key={`${copy}-${item}`} className="inline-flex items-center gap-7 whitespace-nowrap">
                <span>{item}</span>
                <span className="w-2 h-2 rounded-full bg-mat-yellow" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
