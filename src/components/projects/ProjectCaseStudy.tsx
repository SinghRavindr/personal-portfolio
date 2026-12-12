
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  Layers,
  Workflow,
  BookOpen,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import {
  type Project,
  getNextProject,
} from "@/data/projects";

import ArchitectureDiagram from "./ArchitectureDiagram";

import ScrollReveal from "@/components/effects/ScrollReveal";
import SpotlightCard from "@/components/effects/SpotlightCard";
import MagneticButton from "@/components/effects/MagneticButton";

function DetailHeading({
  number,
  title,
  color,
}: {
  number: string;
  title: string;
  color: string;
}) {
  return (
    <ScrollReveal className="mb-7">

      <div className="flex items-center gap-3">

        <span
          className="font-mono text-[11px]"
          style={{ color }}
        >
          / {number}
        </span>

        <span className="h-px w-7 bg-white/10" />

        <h2 className="display-font text-3xl tracking-tight text-zinc-100 md:text-4xl">
          {title}
        </h2>

      </div>

    </ScrollReveal>
  );
}

export default function ProjectCaseStudy({
  project,
}: {
  project: Project;
}) {
  const next = getNextProject(project.id);

  const sections = [
    { id: "overview", label: "Overview" },
    { id: "features", label: "Key Features" },
    { id: "working", label: "How It Works" },
    { id: "architecture", label: "Architecture" },
    { id: "technology", label: "Technical Stack" },
  ];

  return (
    <main className="relative min-h-screen">

      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[700px]"
        style={{
          background: `radial-gradient(ellipse at 75% 20%, ${project.color}0d, transparent 70%)`,
        }}
      />

      <div className="container-custom pb-20 pt-36">

        {/* Breadcrumb */}

        <ScrollReveal>

          <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500">

            <Link
              href="/#projects"
              className="hover:text-violet-300"
            >
              Projects
            </Link>

            <span>/</span>

            <Link
              href={`/projects/${project.id}`}
              className="hover:text-white"
            >
              {project.title}
            </Link>

            <span>/</span>

            <span style={{ color: project.color }}>
              Details
            </span>

          </div>

        </ScrollReveal>

        {/* Heading */}

        <ScrollReveal className="mt-12">

          <span
            className="font-mono text-[10px] uppercase tracking-[0.22em]"
            style={{ color: project.color }}
          >
            Project {project.number} / Technical Overview
          </span>

          <h1 className="display-font mt-5 text-[clamp(2.8rem,6vw,5.8rem)] leading-[1.1] tracking-tight text-zinc-100">

            {project.title}

            <span style={{ color: project.color }}>
              .
            </span>

          </h1>

          <p className="mt-5 max-w-3xl text-sm leading-7 text-zinc-400 md:text-base">
            {project.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">

            <MagneticButton>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <FaGithub size={17} />
                View Source Code
                <ArrowUpRight size={15} />
              </a>

            </MagneticButton>

            <MagneticButton>

              <Link
                href={`/projects/${project.id}`}
                className="btn-secondary"
              >
                <ArrowLeft size={15} />
                Interactive Demo
              </Link>

            </MagneticButton>

          </div>

        </ScrollReveal>

        <div className="my-14 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <div className="grid gap-12 lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-16">

          {/* Sidebar Navigation */}

          <aside className="hidden lg:block">

            <nav
              aria-label="Project contents"
              className="sticky top-32"
            >

              <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                On This Page
              </p>

              <div className="space-y-1 border-l border-white/10 pl-4">

                {sections.map((section) => (

                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block py-3 text-xs text-zinc-500 transition-colors hover:text-white"
                  >
                    {section.label}
                  </a>

                ))}

              </div>

            </nav>

          </aside>

          {/* Main Content */}

          <div className="min-w-0 space-y-20">

            <section id="overview">

              <DetailHeading
                number="01"
                title="Project Overview."
                color={project.color}
              />

              <ScrollReveal>

                <SpotlightCard
                  accent={project.accent}
                  tilt={false}
                  className="p-6 md:p-8"
                >

                  <BookOpen
                    size={27}
                    strokeWidth={1.5}
                    style={{ color: project.color }}
                  />

                  <p className="mt-5 text-[15px] leading-[1.95] text-zinc-400">
                    {project.overview}
                  </p>

                </SpotlightCard>

              </ScrollReveal>

            </section>

            {/* Key Features */}

            <section id="features">

              <DetailHeading
                number="02"
                title="Key Features."
                color={project.color}
              />

              <div className="grid gap-4 md:grid-cols-2">

                {project.features.map((feature, index) => (

                  <ScrollReveal
                    key={feature.title}
                    delay={(index % 2) * 0.08}
                  >

                    <SpotlightCard
                      accent={project.accent}
                      className="h-full p-6"
                    >

                      <div className="flex items-center justify-between">

                        <CheckCircle
                          size={22}
                          strokeWidth={1.5}
                          style={{ color: project.color }}
                        />

                        <span className="font-mono text-[10px] text-zinc-600">
                          0{index + 1}
                        </span>

                      </div>

                      <h3 className="mt-5 text-sm font-semibold text-zinc-100">
                        {feature.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-zinc-400">
                        {feature.description}
                      </p>

                    </SpotlightCard>

                  </ScrollReveal>

                ))}

              </div>

            </section>

            {/* How It Works */}

            <section id="working">

              <DetailHeading
                number="03"
                title="How It Works."
                color={project.color}
              />

              <div className="relative space-y-4">

                <div className="pointer-events-none absolute bottom-8 left-[23px] top-8 w-px bg-white/10" />

                {project.architecture.map((step, index) => (

                  <ScrollReveal
                    key={step.title}
                    delay={index * 0.06}
                  >

                    <div className="relative flex items-start gap-5">

                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border bg-[#0d0d12] font-mono text-xs"
                        style={{
                          color: project.color,
                          borderColor: `${project.color}35`,
                        }}
                      >
                        0{index + 1}
                      </div>

                      <SpotlightCard
                        accent={project.accent}
                        tilt={false}
                        className="flex-1 p-5"
                      >

                        <h3 className="text-sm font-semibold text-zinc-100">
                          {step.title}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-zinc-400">
                          {step.description}
                        </p>

                      </SpotlightCard>

                    </div>

                  </ScrollReveal>

                ))}

              </div>

            </section>

            {/* Architecture */}

            <section id="architecture">

              <DetailHeading
                number="04"
                title="System Architecture."
                color={project.color}
              />

              <ScrollReveal>

                <div className="mb-5 flex items-center gap-3 text-sm text-zinc-400">

                  <Workflow
                    size={18}
                    style={{ color: project.color }}
                  />

                  Select the diagram nodes to explore the system flow.

                </div>

                <ArchitectureDiagram project={project} />

              </ScrollReveal>

            </section>

            {/* Technical Stack */}

            <section id="technology">

              <DetailHeading
                number="05"
                title="Technical Stack."
                color={project.color}
              />

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

                {project.technologies.map((technology, index) => (

                  <ScrollReveal
                    key={technology}
                    delay={(index % 3) * 0.06}
                  >

                    <SpotlightCard
                      accent={project.accent}
                      className="flex h-full items-center gap-3 p-4"
                    >

                      <Layers
                        size={18}
                        className="shrink-0"
                        style={{ color: project.color }}
                      />

                      <span className="text-xs text-zinc-300">
                        {technology}
                      </span>

                    </SpotlightCard>

                  </ScrollReveal>

                ))}

              </div>

            </section>

          </div>

        </div>

        {/* Next Project */}

        <ScrollReveal className="mt-24">

          <Link
            href={`/projects/${next.id}`}
            className="group block"
          >

            <SpotlightCard
              accent={next.accent}
              tilt={false}
              className="p-7 md:p-10"
            >

              <div className="flex items-center justify-between gap-5">

                <div>

                  <p
                    className="font-mono text-[10px] uppercase tracking-[0.2em]"
                    style={{ color: next.color }}
                  >
                    Next Project / {next.number}
                  </p>

                  <h2 className="display-font mt-4 text-3xl text-zinc-100 md:text-5xl">
                    {next.title}
                  </h2>

                </div>

                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-transform duration-300 group-hover:scale-110"
                  style={{
                    borderColor: `${next.color}40`,
                    color: next.color,
                  }}
                >
                  <ArrowRight size={23} />
                </div>

              </div>

            </SpotlightCard>

          </Link>

        </ScrollReveal>

      </div>

    </main>
  );
}
