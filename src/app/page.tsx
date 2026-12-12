import { FaGithub as Github } from "react-icons/fa";

import {
  ArrowUpRight,
  ArrowDown,
  Code2,
  CloudSun,
  GraduationCap,
  ChartNoAxesColumn,
  Mail,
} from "lucide-react";

import SpotlightCard from "@/components/effects/SpotlightCard";
import ScrollReveal from "@/components/effects/ScrollReveal";
import MagneticButton from "@/components/effects/MagneticButton";
import SectionHeading from "@/components/ui/SectionHeading";

const projects = [
  {
    number: "01",
    title: "AI LeetCode Debugger",
    description:
      "Context-aware AI debugging and coding assistance.",
    icon: Code2,
    accent: "167, 139, 250",
    color: "#a78bfa",
    technologies: ["React", "Vite", "Groq AI"],
  },
  {
    number: "02",
    title: "WeatherIQ",
    description:
      "Weather intelligence and predictive analytics.",
    icon: CloudSun,
    accent: "94, 234, 212",
    color: "#5eead4",
    technologies: ["Python", "Pandas", "REST APIs"],
  },
  {
    number: "03",
    title: "LectureGoal",
    description:
      "An intelligent AI-powered learning workspace.",
    icon: GraduationCap,
    accent: "240, 171, 252",
    color: "#f0abfc",
    technologies: ["AI Integration", "Web Development"],
  },
  {
    number: "04",
    title: "Calcify",
    description:
      "Interactive mathematical and algorithmic exploration.",
    icon: ChartNoAxesColumn,
    accent: "134, 239, 172",
    color: "#86efac",
    technologies: ["Next.js", "Firebase"],
  },
];

export default function Home() {
  return (
    <main>
      <section
        id="home"
        className="container-custom flex min-h-screen flex-col justify-center pb-20 pt-36"
      >
        <ScrollReveal>
          <div className="mb-8 flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
            </span>

            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
              Open to opportunities
            </span>
          </div>

          <p className="mb-5 font-mono text-xs tracking-[0.25em] text-violet-400">
            HELLO, WORLD. I&apos;M
          </p>

          <h1 className="display-font text-[clamp(4rem,10vw,9rem)] leading-[0.9] tracking-[-0.055em]">
            Ravindra
            <br />
            <span className="text-gradient italic">
              Singh.
            </span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <h2 className="mt-8 text-xl font-medium text-zinc-200 md:text-2xl">
            Developer &amp; Problem Solver
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400 md:text-base">
            Computer Science undergraduate at NSUT.
            Building intelligent applications, exploring
            technology and solving complex problems
            through code.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <MagneticButton>
              <a href="#projects" className="btn-primary">
                Explore Projects
                <ArrowUpRight size={16} />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="mailto:ravindrasingh230822@gmail.com"
                className="btn-secondary"
              >
                Contact Me
                <Mail size={16} />
              </a>
            </MagneticButton>
          </div>

          <div className="mt-8 flex items-center gap-5">
            <a
              href="https://github.com/SinghRavindr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-zinc-400 transition-colors hover:text-violet-300"
            >
              <Github size={21} />
            </a>

            <a
              href="https://leetcode.com/u/Ravindra_Singh22/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="text-zinc-400 transition-colors hover:text-violet-300"
            >
              <Code2 size={22} />
            </a>

            <a
              href="mailto:ravindrasingh230822@gmail.com"
              aria-label="Email"
              className="text-zinc-400 transition-colors hover:text-violet-300"
            >
              <Mail size={21} />
            </a>
          </div>
        </ScrollReveal>

        <div className="mt-16 flex items-center gap-3 text-zinc-500">
          <ArrowDown
            size={16}
            className="animate-bounce text-violet-400"
          />

          <span className="font-mono text-[10px] uppercase tracking-widest">
            Scroll to explore
          </span>
        </div>
      </section>

      <section
        id="projects"
        className="container-custom section-padding"
      >
        <SectionHeading
          number="03"
          label="Selected Work"
          title="Things I've"
          accent="Built."
          description="A collection of projects exploring software development, artificial intelligence and data-driven solutions."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <ScrollReveal
                key={project.title}
                delay={index * 0.08}
              >
                <SpotlightCard
                  accent={project.accent}
                  className="h-full p-7 md:p-9"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-xl border"
                      style={{
                        color: project.color,
                        borderColor: `${project.color}30`,
                        background: `${project.color}0d`,
                      }}
                    >
                      <Icon size={27} />
                    </div>

                    <span className="font-mono text-xs text-zinc-500">
                      / {project.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-semibold text-zinc-100">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-zinc-400">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.07] bg-white/[0.025] px-3 py-1.5 font-mono text-[10px] text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      <footer className="container-custom border-t border-white/[0.06] py-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-zinc-500">
            Designed &amp; developed by Ravindra Singh.
          </p>

          <p className="font-mono text-[10px] uppercase tracking-widest text-violet-400/70">
            Build. Learn. Solve.
          </p>
        </div>
      </footer>
    </main>
  );
}

