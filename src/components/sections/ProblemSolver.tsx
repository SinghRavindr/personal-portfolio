"use client";

import { useEffect, useRef, useState } from "react";

import { motion, useInView } from "motion/react";

import {
  Code2,
  ArrowUpRight,
  Terminal,
} from "lucide-react";

import {
  SiLeetcode,
  SiGeeksforgeeks,
  SiCodeforces,
  SiCodechef,
} from "react-icons/si";

import { profile } from "@/data/profile";

import {
  codingProfiles,
  problemSolvingSkills,
} from "@/data/coding";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/effects/ScrollReveal";
import SpotlightCard from "@/components/effects/SpotlightCard";
import ProjectHoverCard from "@/components/effects/ProjectHoverCard";

import useSafeReducedMotion from "@/hooks/useSafeReducedMotion";

const platformIcons = {
  leetcode: SiLeetcode,
  geeksforgeeks: SiGeeksforgeeks,
  codeforces: SiCodeforces,
  codechef: SiCodechef,
};

function AnimatedCounter({
  value,
}: {
  value: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });

  const reducedMotion = useSafeReducedMotion();

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || reducedMotion) return;

    let frame: number;

    const duration = 1900;
    const start = performance.now();

    function animate(now: number) {
      const progress = Math.min(
        (now - start) / duration,
        1
      );

      const eased =
        1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(eased * value));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    }

    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
    };
  }, [value, isInView, reducedMotion]);

  return (
    <span ref={ref}>
      {reducedMotion ? value : count}
    </span>
  );
}

function CodingVisual() {
  const reducedMotion = useSafeReducedMotion();

  return (
    <div className="relative mx-auto flex h-36 w-36 items-center justify-center">

      <motion.div
        animate={
          reducedMotion
            ? { rotate: 0 }
            : { rotate: 360 }
        }
        transition={{
          duration: reducedMotion ? 0 : 18,
          repeat: reducedMotion ? 0 : Infinity,
          ease: "linear",
        }}
        className="absolute inset-0 rounded-full border border-dashed border-violet-400/25"
      >
        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-violet-400 shadow-[0_0_15px_#a78bfa]" />
      </motion.div>

      <div className="absolute inset-4 rounded-full border border-violet-400/10" />

      <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-violet-400/20 bg-violet-500/10 shadow-[0_0_45px_rgba(139,92,246,0.15)]">
        <Code2
          size={42}
          strokeWidth={1.5}
          className="text-violet-300"
        />
      </div>

    </div>
  );
}

export default function ProblemSolver() {
  const totalProblems =
    Number(
      profile.stats.problems.replace(/\D/g, "")
    ) || 800;

  return (
    <section
      id="problem-solver"
      className="section-padding scroll-mt-24"
    >
      <div className="container-custom">

        <ScrollReveal>
          <SectionHeading
            number="04"
            label="Problem Solving"
            title="Beyond the"
            accent="Code."
            description="Building strong algorithmic thinking through consistent practice, competitive programming and structured problem solving."
          />
        </ScrollReveal>

        <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-[0.85fr_1.15fr]">

          {/* Problem Solving Counter */}

          <ScrollReveal direction="right">

            <SpotlightCard
              tilt={false}
              className="relative flex h-full overflow-hidden rounded-[28px]"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(139,92,246,0.12),transparent_65%)]" />

              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px]" />

              <div className="relative mx-auto flex w-full flex-col items-center justify-center px-6 py-12 text-center md:px-10">

                <CodingVisual />

                <div className="mt-8">

                  <div className="display-font text-[clamp(4rem,7vw,6.5rem)] leading-none text-violet-300">

                    <AnimatedCounter
                      value={totalProblems}
                    />

                    <span className="text-violet-400">
                      +
                    </span>

                  </div>

                  <p className="mt-4 text-lg font-medium text-zinc-200">
                    DSA Problems Solved
                  </p>

                  <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-zinc-500">
                    Across multiple competitive programming
                    platforms, developing efficient and
                    scalable problem-solving approaches.
                  </p>

                </div>

                <div className="mt-8 flex flex-wrap justify-center gap-2">

                  {problemSolvingSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-violet-400/10 bg-violet-500/5 px-3 py-2 font-mono text-[10px] text-violet-300/80"
                    >
                      {skill}
                    </span>
                  ))}

                </div>

              </div>

            </SpotlightCard>

          </ScrollReveal>

          {/* Coding Platform Cards */}

          <div className="grid gap-5 sm:grid-cols-2">

            {codingProfiles.map((platform, index) => {
              const Icon =
                platformIcons[
                  platform.id as keyof typeof platformIcons
                ] || Code2;

              return (
                <ScrollReveal
                  key={platform.id}
                  delay={0.08 + index * 0.08}
                  className="h-full"
                >

                  <ProjectHoverCard
                    color={platform.color}
                    className="h-full"
                  >

                    <a
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${platform.name} profile`}
                      className="coding-platform-card group relative flex h-full min-h-[225px] flex-col rounded-[26px] p-6"
                    >

                      <div className="flex items-start justify-between">

                        <div
                          className="coding-platform-logo flex h-14 w-14 items-center justify-center rounded-2xl border"
                          style={{
                            color: platform.color,
                            borderColor: `${platform.color}25`,
                            background: `${platform.color}0d`,
                          }}
                        >
                          <Icon size={29} />
                        </div>

                        <ArrowUpRight
                          size={19}
                          className="text-zinc-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300"
                        />

                      </div>

                      <div className="coding-platform-content mt-5">

                        <h3 className="display-font text-2xl text-zinc-100">
                          {platform.name}
                        </h3>

                        <p
                          className="mt-2 break-all font-mono text-[10px]"
                          style={{
                            color: platform.color,
                          }}
                        >
                          @{platform.username}
                        </p>

                        <p className="mt-3 text-xs leading-6 text-zinc-500">
                          {platform.description}
                        </p>

                      </div>

                      <div className="mt-auto flex items-center gap-2 pt-5 font-mono text-[10px] uppercase tracking-wider text-zinc-500 transition-colors group-hover:text-violet-300">

                        <Terminal size={12} />

                        View Profile

                      </div>

                    </a>

                  </ProjectHoverCard>

                </ScrollReveal>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}