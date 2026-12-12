
"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

import Navbar from "@/components/layout/Navbar";

import CursorTrail from "@/components/effects/CursorTrail";
import AmbientBackground from "@/components/effects/AmbientBackground";
import SmoothScroll from "@/components/effects/SmoothScroll";
import PageTransition from "@/components/effects/PageTransition";

import ScrollProgress from "@/components/ui/ScrollProgress";
import BackToTop from "@/components/ui/BackToTop";

export default function Providers({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <AmbientBackground />
      <CursorTrail />
      <ScrollProgress />

      <Navbar />

      <PageTransition>
        {children}
      </PageTransition>

      <BackToTop />
    </MotionConfig>
  );
}
