
"use client";

import {
  motion,
  useScroll,
  useSpring,
} from "motion/react";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[110] h-[2px] origin-left"
      style={{
        scaleX,
        background:
          "linear-gradient(90deg, #6d28d9, #a78bfa, #ddd6fe)",
        boxShadow: "0 0 12px #8b5cf6",
      }}
    />
  );
}
