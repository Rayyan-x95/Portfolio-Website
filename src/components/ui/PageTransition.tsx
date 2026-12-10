"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export function PageTransition() {
  const pathname = usePathname();
  const isFirstMount = useRef(true);
  const [isActive, setIsActive] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    const frame = requestAnimationFrame(() => setIsActive(true));
    const timer = setTimeout(() => setIsActive(false), 360);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [pathname]);

  if (!isActive || shouldReduceMotion) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[200] pointer-events-none h-[2px]">
      <motion.div
        key={pathname}
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: [0, 0.85, 1], opacity: [1, 1, 0] }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="h-full w-full origin-left bg-accent-primary"
      />
    </div>
  );
}
