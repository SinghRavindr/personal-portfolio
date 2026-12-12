
"use client";

import { useRef, useState } from "react";

import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";

import type {
  ReactNode,
  PointerEvent,
} from "react";

interface ProjectHoverCardProps {
  children: ReactNode;
  color: string;
  className?: string;
}

const springConfig = {
  stiffness: 220,
  damping: 24,
  mass: 0.7,
};

export default function ProjectHoverCard({
  children,
  color,
  className = "",
}: ProjectHoverCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const [hovered, setHovered] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const scale = useMotionValue(1);
  const lift = useMotionValue(0);

  const springX = useSpring(rotateX, springConfig);
  const springY = useSpring(rotateY, springConfig);
  const springScale = useSpring(scale, springConfig);
  const springLift = useSpring(lift, springConfig);

  function handleMove(
    event: PointerEvent<HTMLDivElement>
  ) {
    if (
      !ref.current ||
      reducedMotion ||
      event.pointerType === "touch" ||
      ref.current.closest('[data-dragging="true"]')
    ) {
      return;
    }

    const rect =
      ref.current.getBoundingClientRect();

    const x = Math.max(
      0,
      Math.min(1, (event.clientX - rect.left) / rect.width)
    );

    const y = Math.max(
      0,
      Math.min(1, (event.clientY - rect.top) / rect.height)
    );

    rotateX.set((0.5 - y) * 16);
    rotateY.set((x - 0.5) * 18);

    scale.set(1.045);
    lift.set(-12);

    ref.current.style.setProperty(
      "--project-mouse-x",
      `${x * 100}%`
    );

    ref.current.style.setProperty(
      "--project-mouse-y",
      `${y * 100}%`
    );

    setHovered(true);
  }

  function reset() {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
    lift.set(0);

    setHovered(false);
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onPointerDown={reset}
      onPointerCancel={reset}
      className="project-hover-wrapper"
      style={
        {
          "--project-color": color,
          "--project-mouse-x": "50%",
          "--project-mouse-y": "50%",
        } as React.CSSProperties
      }
    >
      <motion.div
        className={`project-hover-card ${className}`}
        data-hovered={hovered}
        style={{
          rotateX: springX,
          rotateY: springY,
          scale: springScale,
          y: springLift,
          transformPerspective: 1100,
          transformStyle: "preserve-3d",
          zIndex: hovered ? 10 : 1,
        }}
      >
        <div className="project-card-halo" />

        <div className="project-card-surface" />

        <div className="project-card-border" />

        <div className="project-card-reflection" />

        {children}
      </motion.div>
    </div>
  );
}
