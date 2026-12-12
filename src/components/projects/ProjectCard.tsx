
import { existsSync } from "node:fs";
import path from "node:path";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ArrowRight,
  Code2,
  CloudSun,
  GraduationCap,
  ChartNoAxesColumn,
} from "lucide-react";

import { FaGithub, FaPython, FaReact, FaJsSquare } from "react-icons/fa";

import {
  SiVite,
  SiNextdotjs,
  SiFirebase,
  SiPandas,
  SiStreamlit,
  SiNumpy,
  SiScikitlearn,
  SiGooglechrome,
} from "react-icons/si";

import type { IconType } from "react-icons";
import type { Project } from "@/data/projects";

import SpotlightCard from "@/components/effects/SpotlightCard";
import MagneticButton from "@/components/effects/MagneticButton";

const coverIcons = {
  "ai-leetcode-debugger": Code2,
  weatheriq: CloudSun,
  lecturegoal: GraduationCap,
  calcify: ChartNoAxesColumn,
};

const descriptions: Record<string, string> = {
  "ai-leetcode-debugger":
    "Context-aware AI debugging, hints and optimization directly inside LeetCode.",

  weatheriq:
    "Weather intelligence, air quality monitoring and predictive analytics.",

  lecturegoal:
    "AI-powered learning resources, generated from educational lectures.",

  calcify:
    "Explore mathematics and algorithms through interactive visualizations.",
};

const technologyIcons: Record<
  string,
  { icon: IconType; color: string }
> = {
  React: { icon: FaReact, color: "#61dafb" },
  Python: { icon: FaPython, color: "#ffd343" },
  JavaScript: { icon: FaJsSquare, color: "#f7df1e" },
  Vite: { icon: SiVite, color: "#a78bfa" },
  "Next.js": { icon: SiNextdotjs, color: "#ffffff" },
  Firebase: { icon: SiFirebase, color: "#ffca28" },
  Pandas: { icon: SiPandas, color: "#a78bfa" },
  Streamlit: { icon: SiStreamlit, color: "#ff4b4b" },
  NumPy: { icon: SiNumpy, color: "#60a5fa" },
  "Scikit-learn": { icon: SiScikitlearn, color: "#f59e0b" },
  "Chrome APIs": { icon: SiGooglechrome, color: "#4ade80" },
};

const featuredTech: Record<string, string[]> = {
  "ai-leetcode-debugger": [
    "React", "Vite", "Groq API", "Chrome APIs",
  ],

  weatheriq: [
    "Python", "Streamlit", "Pandas", "Scikit-learn",
  ],

  lecturegoal: [
    "JavaScript", "AI Integration", "REST APIs",
  ],

  calcify: [
    "Next.js", "React", "Firebase",
  ],
};

export default function ProjectCard({
  project,
}: {
  project: Project;
}) {
  const imagePath = `/images/projects/${project.id}.png`;

  const hasCover = existsSync(
    path.join(
      process.cwd(),
      "public",
      "images",
      "projects",
      `${project.id}.png`
    )
  );

  const CoverIcon =
    coverIcons[
      project.id as keyof typeof coverIcons
    ] ?? Code2;

  return (
    <SpotlightCard
      accent={project.accent}
      tilt={false}
      className="group flex h-full flex-col"
    >
      {/* Project Cover */}

      <Link
        href={`/projects/${project.id}`}
        aria-label={`Explore ${project.title}`}
        className="relative block aspect-[16/10] overflow-hidden border-b border-white/[0.07] bg-[#09090d]"
      >
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at center, ${project.color}18, transparent 75%)`,
          }}
        />

        {hasCover ? (
          <Image
            src={imagePath}
            alt={`${project.title} portfolio demonstration`}
            fill
            sizes="(max-width: 768px) 100vw, 640px"
            className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center">

            <CoverIcon
              size={72}
              strokeWidth={1}
              style={{ color: project.color }}
              className="transition-transform duration-500 group-hover:scale-110"
            />

            <span
              className="mt-5 font-mono text-[10px] uppercase tracking-[0.25em]"
              style={{ color: project.color }}
            >
              {project.title}
            </span>

          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white opacity-0 backdrop-blur-lg transition-all duration-300 group-hover:opacity-100 group-focus-within:opacity-100">

          <ArrowUpRight size={19} />

        </div>

        <div className="absolute bottom-3 left-4 rounded-md border border-white/10 bg-black/60 px-2.5 py-1.5 font-mono text-[9px] tracking-wider text-zinc-300 backdrop-blur-md">
          PROJECT PREVIEW
        </div>

      </Link>

      {/* Project Information */}

      <div className="flex flex-1 flex-col p-6 md:p-7">

        <span
          className="font-mono text-[10px] uppercase tracking-[0.18em]"
          style={{ color: project.color }}
        >
          Featured Project / {project.number}
        </span>

        <Link
          href={`/projects/${project.id}`}
          className="mt-3 block"
        >

          <h3 className="text-xl font-semibold tracking-tight text-zinc-100 transition-colors hover:text-white md:text-2xl">
            {project.title}
          </h3>

        </Link>

        <p className="mt-3 min-h-[48px] text-sm leading-6 text-zinc-400">
          {descriptions[project.id] ?? project.description}
        </p>

        {/* Technology Badges */}

        <div className="mt-5 flex flex-wrap gap-2">

          {(featuredTech[project.id] ?? project.technologies)
            .map((tech) => {
              const item = technologyIcons[tech];
              const Icon = item?.icon;

              return (
                <span
                  key={tech}
                  className="flex items-center gap-1.5 rounded-md border border-white/[0.07] bg-[#09090d] px-2.5 py-2 text-[10px] font-medium text-zinc-400 transition-all hover:-translate-y-0.5 hover:border-white/20 hover:text-white"
                >

                  {Icon ? (
                    <Icon
                      size={13}
                      style={{ color: item.color }}
                    />
                  ) : (
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: project.color }}
                    />
                  )}

                  {tech}

                </span>
              );
            })}

        </div>

        {/* Project Buttons */}

        <div className="mt-auto pt-7">

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-5">

            <MagneticButton strength={0.12}>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.025] px-4 py-2.5 text-xs text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
              >
                <FaGithub size={16} />
                GitHub
              </a>

            </MagneticButton>

            <MagneticButton strength={0.12}>

              <Link
                href={`/projects/${project.id}`}
                className="flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-medium transition-colors hover:bg-white/[0.06]"
                style={{
                  color: project.color,
                  borderColor: `${project.color}30`,
                  backgroundColor: `${project.color}08`,
                }}
              >
                View Project
                <ArrowRight size={15} />
              </Link>

            </MagneticButton>

          </div>

        </div>

      </div>

    </SpotlightCard>
  );
}
