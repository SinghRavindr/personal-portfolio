
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  Terminal,
  MousePointer2,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import type { Project } from "@/data/projects";

import ProjectDemo from "@/components/demos/ProjectDemo";
import ScrollReveal from "@/components/effects/ScrollReveal";
import SpotlightCard from "@/components/effects/SpotlightCard";
import MagneticButton from "@/components/effects/MagneticButton";

const instructions: Record<string, string> = {
  "ai-leetcode-debugger":
    "Select Hint, Debug or Optimize to explore how contextual AI assistance works.",

  weatheriq:
    "Switch between cities, explore weather conditions and compare forecast and prediction charts.",

  lecturegoal:
    "Explore generated notes, flip flashcards and attempt the practice question.",

  calcify:
    "Run the sorting visualization or switch to the function grapher to explore mathematical functions.",
};

export default function ProjectDetails({
  project,
}: {
  project: Project;
}) {
  return (
    <main className="relative min-h-screen">

      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[800px]"
        style={{
          background: `radial-gradient(ellipse at 50% 20%, ${project.color}0d, transparent 70%)`,
        }}
      />

      <div className="container-custom pb-20 pt-36">

        {/* Navigation */}

        <ScrollReveal>

          <div className="flex items-center justify-between gap-3">

            <Link
              href="/#projects"
              className="group flex items-center gap-2 text-xs text-zinc-400 transition-colors hover:text-white"
            >
              <ArrowLeft
                size={16}
                className="transition-transform group-hover:-translate-x-1"
              />
              All Projects
            </Link>

            <span
              className="font-mono text-[10px] uppercase tracking-[0.2em]"
              style={{ color: project.color }}
            >
              Project / {project.number}
            </span>

          </div>

        </ScrollReveal>

        {/* Project Title */}

        <ScrollReveal className="mx-auto mt-12 max-w-4xl text-center">

          <p
            className="font-mono text-[10px] uppercase tracking-[0.24em]"
            style={{ color: project.color }}
          >
            Interactive Project Showcase
          </p>

          <h1 className="display-font mt-5 text-[clamp(2.8rem,6vw,5.8rem)] leading-[1.08] tracking-tight text-zinc-100">

            {project.title}

            <span style={{ color: project.color }}>
              .
            </span>

          </h1>

          <p
            className="display-font mt-5 text-xl italic md:text-2xl"
            style={{ color: project.color }}
          >
            {project.subtitle}
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-zinc-400 md:text-base">
            {project.description}
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">

            <MagneticButton>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <FaGithub size={17} />
                Source Code
                <ArrowUpRight size={14} />
              </a>

            </MagneticButton>

            {project.liveUrl && (

              <MagneticButton>

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Live Application
                  <ArrowUpRight size={15} />
                </a>

              </MagneticButton>

            )}

          </div>

        </ScrollReveal>

        {/* Interactive Demonstration */}

        <ScrollReveal delay={0.12} className="mx-auto mt-12 max-w-4xl">

          <SpotlightCard
            accent={project.accent}
            tilt={false}
            className="p-3 sm:p-6"
          >

            <div
              data-project-demo
              className="mx-auto rounded-xl"
              style={{
                background: `radial-gradient(ellipse at center, ${project.color}08, transparent 80%)`,
              }}
            >

              <div
                data-cover-content
                className="mx-auto w-full max-w-[640px]"
              >

                {/* Browser Header */}

                <div className="flex items-center justify-between rounded-t-xl border border-b-0 border-white/[0.08] bg-[#101014] px-4 py-3">

                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#ff605c]" />
                    <span className="h-2 w-2 rounded-full bg-[#ffbd44]" />
                    <span className="h-2 w-2 rounded-full bg-[#00ca4e]" />
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[10px] text-zinc-400">

                    <Terminal size={12} />

                    {project.title}

                  </div>

                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: project.color }}
                  />

                </div>

                <ProjectDemo projectId={project.id} />

              </div>

            </div>

            <div className="mt-5 flex items-start justify-center gap-2 border-t border-white/[0.06] pt-5">

              <MousePointer2
                size={14}
                className="mt-0.5 shrink-0"
                style={{ color: project.color }}
              />

              <p className="max-w-xl text-center text-xs leading-6 text-zinc-400">
                {instructions[project.id]}
              </p>

            </div>

            <p className="mt-3 text-center font-mono text-[10px] text-zinc-500">
              Portfolio demonstration · Not the full application
            </p>

          </SpotlightCard>

        </ScrollReveal>

        {/* Explore More */}

        <ScrollReveal className="mx-auto mt-14 max-w-4xl">

          <SpotlightCard
            accent={project.accent}
            tilt={false}
            className="p-7 text-center md:p-10"
          >

            <p
              className="font-mono text-[10px] uppercase tracking-[0.2em]"
              style={{ color: project.color }}
            >
              Beyond the demonstration
            </p>

            <h2 className="display-font mt-4 text-3xl text-zinc-100 md:text-4xl">
              Look under the hood.
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-zinc-400">
              Explore the complete project, its features,
              architecture and underlying technologies.
            </p>

            <div className="mt-7 flex justify-center">

              <MagneticButton>

                <Link
                  href={`/projects/${project.id}/details`}
                  className="btn-primary group"
                  style={{
                    background: project.color,
                    color: "#08080b",
                    boxShadow: `0 5px 30px ${project.color}20`,
                  }}
                >
                  Explore More

                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />

                </Link>

              </MagneticButton>

            </div>

            <ArrowDown
              size={16}
              className="mx-auto mt-6 animate-bounce text-zinc-600"
            />

          </SpotlightCard>

        </ScrollReveal>

        <div className="mt-10 text-center">

          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs text-zinc-500 transition-colors hover:text-violet-300"
          >
            <ArrowLeft size={14} />
            Return to Portfolio
          </Link>

        </div>

      </div>

    </main>
  );
}
