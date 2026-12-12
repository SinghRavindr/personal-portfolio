
"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";

import {
  useRef,
  type ReactNode,
  type PointerEvent,
} from "react";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export default function MagneticButton({
  children,
  className = "",
  strength = 0.18,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = {
    stiffness: 180,
    damping: 18,
    mass: 0.3,
  };

  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMove = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    if (
      !ref.current ||
      reducedMotion ||
      event.pointerType === "touch"
    ) {
      return;
    }

    const rect = ref.current.getBoundingClientRect();

    x.set(
      (event.clientX - rect.left - rect.width / 2) *
        strength
    );

    y.set(
      (event.clientY - rect.top - rect.height / 2) *
        strength
    );
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`inline-flex ${className}`}
      style={{ x: springX, y: springY }}
    >
      {children}
    </motion.div>
  );
}
