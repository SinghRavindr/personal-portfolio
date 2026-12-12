
"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  useRef,
  type ReactNode,
  type CSSProperties,
  type PointerEvent,
} from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  accent?: string;
  tilt?: boolean;
}

export default function SpotlightCard({
  children,
  className = "",
  accent = "167, 139, 250",
  tilt = true,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const handleMove = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    const card = cardRef.current;

    if (!card || event.pointerType === "touch") return;

    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);

    if (tilt && !reducedMotion) {
      const rotateX = (0.5 - y / rect.height) * 6;
      const rotateY = (x / rect.width - 0.5) * 6;

      card.style.transform = `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-3px)
      `;
    }
  };

  const handleLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = `
        perspective(1000px)
        rotateX(0deg)
        rotateY(0deg)
        translateY(0px)
      `;
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`spotlight-card ${className}`}
      style={
        {
          "--card-accent": accent,
          transition:
            "transform 180ms ease-out, border-color 250ms ease, box-shadow 250ms ease",
        } as CSSProperties
      }
    >
      {children}
    </motion.div>
  );
}
