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

  const thumbHeight = 68;
  const maxTravel = Math.max(windowHeight - 136 - thumbHeight, 0);
  const translateY = useTransform(
    shouldReduceMotion ? scrollYProgress : smoothProgress,
    [0, 1],
    [0, maxTravel]
  );

  if (windowHeight === 0 || shouldReduceMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed right-2.5 top-24 bottom-12 w-[4px] z-[90] pointer-events-none hidden lg:block"
    >
      <div className="relative h-full w-full bg-[#17191E]/12 rounded-full">
        <motion.div
          style={{
            height: thumbHeight,
            y: translateY,
          }}
          className="w-full rounded-full bg-foreground/85"
        />
      </div>
    </div>
  );
}
