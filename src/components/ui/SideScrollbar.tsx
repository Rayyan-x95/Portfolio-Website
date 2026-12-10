"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export function SideScrollbar() {
  const { scrollYProgress } = useScroll();
  const [windowHeight, setWindowHeight] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleResize = () => setWindowHeight(window.innerHeight);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  const thumbHeight = 72;
  const maxTravel = Math.max(windowHeight - 128 - thumbHeight, 0);
  const translateY = useTransform(
    shouldReduceMotion ? scrollYProgress : smoothProgress,
    [0, 1],
    [0, maxTravel]
  );

  if (windowHeight === 0 || shouldReduceMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed right-3 top-20 bottom-12 w-[3px] z-[90] pointer-events-none hidden lg:block"
    >
      <div className="relative h-full w-full bg-white/[0.06] rounded-full">
        <motion.div
          style={{
            height: thumbHeight,
            y: translateY,
          }}
          className="w-full rounded-full bg-accent-primary/80"
        />
      </div>
    </div>
  );
}
