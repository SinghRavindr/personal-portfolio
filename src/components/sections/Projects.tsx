
import {
  ArrowUpRight,
  ArrowRight,
  GitBranch,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import { projects } from "@/data/projects";
import { profile } from "@/data/profile";

import ProjectCard from "@/components/projects/ProjectCard";
import ProjectCarousel from "@/components/projects/ProjectCarousel";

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

      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[850px] bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.045),transparent_75%)]" />

      <div className="container-custom section-padding">

        <SectionHeading
          number="03"
          label="Selected Work"
          title="Things I've"
          accent="Built."
          description="A selection of my featured projects, built around practical ideas and real-world applications."
        />

        {/* Horizontal gallery */}

        <ScrollReveal>

          <ProjectCarousel
            titles={projects.map(
              (project) => project.title
            )}
          >

            {projects.map((project) => (

              <ProjectCard
                key={project.id}
                project={project}
              />

            ))}

          </ProjectCarousel>

        </ScrollReveal>

        {/* GitHub exploration */}

        <ScrollReveal className="mt-12">

          <SpotlightCard
            tilt={false}
            className="group relative overflow-hidden rounded-[28px] p-7 md:p-10"
          >

            <div className="pointer-events-none absolute -right-12 -top-16 -rotate-12 text-violet-400/[0.035]">

              <FaGithub size={280} />

            </div>

            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

                <div className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-[22px] border border-violet-400/20 bg-violet-400/[0.06] text-violet-200 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:border-violet-400/50 group-hover:shadow-[0_0_30px_rgba(139,92,246,0.18)]">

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

                    There&apos;s more on{" "}

                    <span className="italic text-violet-300">
                      GitHub.
                    </span>

                  </h3>

                  <p className="mt-3 max-w-[550px] text-sm leading-7 text-zinc-400">
                    These are just a few of my featured
                    projects. Explore my other applications,
                    experiments and repositories on GitHub.
                  </p>

                </div>

              </div>

              <MagneticButton strength={0.18}>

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
