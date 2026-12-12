
"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  decay: number;
  color: string;
}

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const touchDevice = window.matchMedia(
      "(pointer: coarse)"
    ).matches;

    if (reducedMotion || touchDevice) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: Particle[] = [];
    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationId = 0;
    let previousTime = 0;

    let lastX = 0;
    let lastY = 0;
    let initialized = false;

    const colors = [
      "#a78bfa",
      "#8b5cf6",
      "#c4b5fd",
      "#ddd6fe",
      "#7c3aed",
    ];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const animate = (time: number) => {
      const delta = previousTime
        ? Math.min((time - previousTime) / 16.67, 3)
        : 1;

      previousTime = time;

      ctx.clearRect(0, 0, width, height);

      particles = particles.filter((p) => p.life > 0);

      for (const p of particles) {
        p.life -= p.decay * delta;
        p.x += p.vx * delta;
        p.y += p.vy * delta;

        ctx.globalAlpha = Math.max(p.life, 0) * 0.85;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;

        ctx.beginPath();
        ctx.arc(
          p.x,
          p.y,
          Math.max(0.15, p.size * p.life),
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      if (particles.length > 0) {
        animationId = requestAnimationFrame(animate);
      } else {
        animationId = 0;
        previousTime = 0;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const x = event.clientX;
      const y = event.clientY;

      if (!initialized) {
        lastX = x;
        lastY = y;
        initialized = true;
      }

      const distance = Math.hypot(x - lastX, y - lastY);

      if (distance < 1) return;

      const count = Math.min(
        14,
        Math.max(2, Math.ceil(distance / 5))
      );

      for (let i = 0; i < count; i++) {
        const progress = i / count;

        particles.push({
          x: lastX + (x - lastX) * progress
            + (Math.random() - 0.5) * 8,
          y: lastY + (y - lastY) * progress
            + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 0.7,
          vy: (Math.random() - 0.5) * 0.7,
          size: Math.random() * 2.2 + 0.6,
          life: 0.65 + Math.random() * 0.35,
          decay: 0.012 + Math.random() * 0.015,
          color: colors[
            Math.floor(Math.random() * colors.length)
          ],
        });
      }

      if (particles.length > 160) {
        particles = particles.slice(-160);
      }

      lastX = x;
      lastY = y;

      if (!animationId) {
        animationId = requestAnimationFrame(animate);
      }
    };

    const handleLeave = () => {
      initialized = false;
    };

    resize();

    window.addEventListener("resize", resize);
    window.addEventListener(
      "pointermove",
      handlePointerMove,
      { passive: true }
    );
    document.addEventListener("pointerleave", handleLeave);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener(
        "pointermove",
        handlePointerMove
      );
      document.removeEventListener(
        "pointerleave",
        handleLeave
      );

      cancelAnimationFrame(animationId);
      particles = [];
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] hidden md:block"
    />
  );
}
