
"use client";

import { useEffect, useRef } from "react";

export default function AmbientBackground() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;

    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    let frame = 0;

    const move = (event: PointerEvent) => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        glow.style.transform = `translate3d(
          ${event.clientX - 325}px,
          ${event.clientY - 325}px,
          0
        )`;

        glow.style.opacity = "1";
      });
    };

    const leave = () => {
      glow.style.opacity = "0";
    };

    window.addEventListener("pointermove", move, {
      passive: true,
    });

    document.addEventListener("pointerleave", leave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        className="ambient-grid absolute inset-0"
      />

      <div
        className="absolute -right-48 -top-48 h-[650px] w-[650px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(124,58,237,0.10), transparent 70%)",
        }}
      />

      <div
        className="absolute -left-64 top-[40%] h-[650px] w-[650px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(79,46,150,0.07), transparent 70%)",
        }}
      />

      <div
        ref={glowRef}
        className="absolute left-0 top-0 hidden h-[650px] w-[650px] rounded-full opacity-0 transition-opacity duration-700 md:block"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.095), transparent 68%)",
          willChange: "transform",
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.95' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' opacity='.8' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
