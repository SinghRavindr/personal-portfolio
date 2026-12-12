
"use client";

import { useEffect, useRef, useState } from "react";

import {
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

import {
  ArrowUpRight,
  Code2,
  Terminal,
  Braces,
  Activity,
} from "lucide-react";

import {
  SiLeetcode,
  SiGeeksforgeeks,
  SiCodeforces,
  SiCodechef,
} from "react-icons/si";

import {
  codingProfiles,
  problemSolvingSkills,
} from "@/data/coding";

import { profile } from "@/data/profile";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/effects/ScrollReveal";
import SpotlightCard from "@/components/effects/SpotlightCard";
import ProjectHoverCard from "@/components/effects/ProjectHoverCard";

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

  const reducedMotion = useReducedMotion();

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || reducedMotion) return;

    let frame = 0;
    let start: number | null = null;

    const duration = 1900;

    const animate = (timestamp: number) => {
      if (start === null) {
        start = timestamp;
      }

      const progress = Math.min(
        (timestamp - start) / duration,
        1
      );

      const eased =
        1 - Math.pow(1 - progress, 4);

      setCount(
        Math.round(value * eased)
      );

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
    };
  }, [isInView, value, reducedMotion]);

  return (
    <span ref={ref}>
      {reducedMotion ? value : count}
    </span>
  );
}

function CodingVisual() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative flex h-[180px] w-[180px] shrink-0 items-center justify-center sm:h-[220px] sm:w-[220px]">

      <div className="absolute inset-5 rounded-full bg-violet-500/10 blur-[40px]" />

      <motion.div
        animate={
          reducedMotion
            ? undefined
            : { rotate: 360 }
        }
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute inset-2 rounded-full border border-dashed border-violet-400/25"
      />

      <motion.div
        animate={
          reducedMotion
            ? undefined
            : { rotate: -360 }
        }
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute inset-7 rounded-full border border-violet-400/15"
      >
        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-300 shadow-[0_0_14px_#a78bfa]" />

        <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-violet-500" />
      </motion.div>

      <div className="relative flex h-24 w-24 items-center justify-center rounded-[28px] border border-violet-400/30 bg-[#1b1429] shadow-[0_0_45px_rgba(139,92,246,0.15)]">

        <Code2
          size={49}
          strokeWidth={1.4}
          className="text-violet-300"
        />

      </div>

      <Braces
        size={19}
        className="absolute bottom-3 right-5 text-violet-400/50"
      />

      <Terminal
        size={19}
        className="absolute left-3 top-7 text-violet-400/50"
      />

    </div>
  );
}

export default function ProblemSolver() {
  const totalProblems =
    Number(
      profile.stats.problems.replace(/\D/g, "")
    ) || 0;

  return (
    <section
      id="problem-solver"
      className="container-custom section-padding"
    >

      <SectionHeading
        number="04"
        label="Competitive Programming"
        title="Beyond the"
        accent="Code."
        description="Strengthening algorithmic thinking through consistent practice, challenging problems and competitive programming."
      />

      <div className="grid items-stretch gap-6 lg:grid-cols-[1fr_1.1fr]">

        {/* Animated statistics */}

        <ScrollReveal direction="right">

          <SpotlightCard
            tilt={false}
            className="relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] p-7 md:p-9"
          >

            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-violet-500/[0.07] blur-[75px]" />

            <div className="relative flex items-center gap-2.5">

              <Activity
                size={17}
                className="text-violet-300"
              />

              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-400">
                Problem Solving Journey
              </span>

            </div>

            <div className="relative my-7 flex flex-wrap items-center justify-between">

              <div>

                <div className="display-font text-[clamp(4.8rem,8vw,7.5rem)] leading-none tracking-[-0.055em] text-violet-200">

                  <AnimatedCounter
                    value={totalProblems}
                  />

                  <span className="text-violet-400">
                    +
                  </span>

                </div>

                <h3 className="mt-4 text-xl font-medium tracking-tight text-zinc-100">
                  Problems solved.
                </h3>

                <p className="mt-3 max-w-[270px] text-sm leading-7 text-zinc-400">
                  Across multiple coding platforms,
                  strengthening analytical thinking
                  and algorithmic skills.
                </p>

              </div>

              <CodingVisual />

            </div>

            <div className="relative border-t border-white/[0.07] pt-6">

              <p className="mb-4 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                Areas of practice
              </p>

              <div className="flex flex-wrap gap-2">

                {problemSolvingSkills.map((skill) => (

                  <span
                    key={skill}
                    className="rounded-lg border border-violet-400/10 bg-violet-500/[0.035] px-3 py-2 text-[11px] text-zinc-300 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:text-violet-200"
                  >
                    {skill}
                  </span>

                ))}

              </div>

            </div>

          </SpotlightCard>

        </ScrollReveal>

        {/* Coding platform cards */}

        <div className="grid gap-5 sm:grid-cols-2">

          {codingProfiles.map((platform, index) => {
            const Icon =
              platformIcons[
                platform.id as keyof typeof platformIcons
              ];

            return (
              <ScrollReveal
                key={platform.id}
                delay={index * 0.09}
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
                    className="coding-platform-content group flex h-full flex-col p-5 md:p-6"
                  >

                    <div className="flex items-start justify-between">

                      <div
                        className="coding-platform-logo flex h-[58px] w-[58px] items-center justify-center rounded-[18px] border"
                        style={{
                          color: platform.color,
                          backgroundColor:
                            `${platform.color}0d`,
                          borderColor:
                            `${platform.color}25`,
                        }}
                      >

                        <Icon size={30} />

                      </div>

                      <ArrowUpRight
                        size={19}
                        strokeWidth={1.5}
                        style={{
                          color: platform.color,
                        }}
                        className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      />

                    </div>

                    <h3 className="display-font mt-6 text-[25px] tracking-tight text-zinc-100">
                      {platform.name}
                    </h3>

                    <p className="mt-2 break-all font-mono text-[10px] text-zinc-500">
                      @{platform.username}
                    </p>

                    <p className="mt-4 text-[13px] leading-6 text-zinc-400">
                      {platform.description}
                    </p>

                    <div className="mt-auto pt-6">

                      <div className="flex items-center justify-between gap-2 border-t border-white/[0.07] pt-4">

                        <span
                          className="text-xs font-medium"
                          style={{
                            color: platform.color,
                          }}
                        >
                          View Profile
                        </span>

                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{
                            background:
                              platform.color,
                            boxShadow:
                              `0 0 10px ${platform.color}`,
                          }}
                        />

                      </div>

                    </div>

                  </a>

                </ProjectHoverCard>

              </ScrollReveal>
            );
          })}

        </div>

      </div>

    </section>
  );
}
