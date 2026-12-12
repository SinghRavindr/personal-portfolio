
import {
  ArrowUpRight,
  ArrowRight,
  GitBranch,
  FolderGit2,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import { projects } from "@/data/projects";
import { profile } from "@/data/profile";

import ProjectCard from "@/components/projects/ProjectCard";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/effects/ScrollReveal";
import SpotlightCard from "@/components/effects/SpotlightCard";
import MagneticButton from "@/components/effects/MagneticButton";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative"
    >

      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[900px] bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.055),transparent_70%)]" />

      <div className="container-custom section-padding">

        <div className="flex flex-wrap items-start justify-between gap-4">

          <SectionHeading
            number="03"
            label="Selected Work"
            title="Things I've"
            accent="Built."
            description="A selection of my featured projects, built around practical ideas and real-world applications."
          />

          <ScrollReveal delay={0.1}>
            <div className="hidden items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3 lg:flex">

              <FolderGit2
                size={20}
                className="text-violet-300"
              />

              <div>
                <p className="font-mono text-xs text-zinc-300">
                  04 / Featured Projects
                </p>

                <p className="mt-1 text-[10px] text-zinc-600">
                  Selected development work
                </p>
              </div>

            </div>
          </ScrollReveal>

        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">

          {projects.map((project, index) => (
            <ScrollReveal
              key={project.id}
              delay={(index % 2) * 0.1}
              className="h-full"
            >
              <ProjectCard project={project} />
            </ScrollReveal>
          ))}

        </div>

        {/* More GitHub Projects */}

        <ScrollReveal
          delay={0.15}
          className="mt-8"
        >

          <SpotlightCard
            tilt={false}
            className="group relative p-7 md:p-10"
          >

            <div className="pointer-events-none absolute -right-12 -top-16 rotate-[-15deg] text-violet-400/[0.035]">
              <FaGithub size={280} />
            </div>

            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

                <div className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-400/[0.06] text-violet-200 transition-all duration-500 group-hover:rotate-6 group-hover:scale-105 group-hover:border-violet-400/50">

                  <FaGithub size={37} />

                </div>

                <div>

                  <div className="mb-2 flex items-center gap-2">

                    <GitBranch
                      size={12}
                      className="text-violet-400"
                    />

                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-violet-400">
                      Beyond featured work
                    </span>

                  </div>

                  <h3 className="display-font text-2xl text-zinc-100 md:text-3xl">
                    There's more on{" "}
                    <span className="italic text-violet-300">
                      GitHub.
                    </span>
                  </h3>

                  <p className="mt-3 max-w-[550px] text-sm leading-7 text-zinc-400">
                    These are just a few of my featured projects.
                    Explore my other applications, experiments,
                    repositories and development work on GitHub.
                  </p>

                </div>

              </div>

              <MagneticButton>

                <a
                  href={`${profile.github}?tab=repositories`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary group/button whitespace-nowrap"
                >
                  Explore All Repositories

                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
                  />
                </a>

              </MagneticButton>

            </div>

            <div className="relative mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-5">

              <span className="font-mono text-[10px] tracking-wide text-zinc-600">
                github.com/SinghRavindr
              </span>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-zinc-400 transition-colors hover:text-violet-300"
              >
                GitHub Profile
                <ArrowRight size={13} />
              </a>

            </div>

          </SpotlightCard>

        </ScrollReveal>

      </div>

    </section>
  );
}

