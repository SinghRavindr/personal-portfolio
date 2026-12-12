"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import useSafeReducedMotion from "@/hooks/useSafeReducedMotion";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right";
}

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.65,
  direction = "up",
}: ScrollRevealProps) {
  const reducedMotion = useSafeReducedMotion();

  const offsets = {
    up: { x: 0, y: 28 },
    down: { x: 0, y: -28 },
    left: { x: 28, y: 0 },
    right: { x: -28, y: 0 },
  };

  const visible = {
    opacity: 1,
    x: 0,
    y: 0,
    filter: "blur(0px)",
  };

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        ...offsets[direction],
        filter: "blur(3px)",
      }}
      animate={reducedMotion ? visible : undefined}
      whileInView={visible}
      viewport={{
        once: true,
        amount: 0.12,
      }}
      transition={{
        duration: reducedMotion ? 0 : duration,
        delay: reducedMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}