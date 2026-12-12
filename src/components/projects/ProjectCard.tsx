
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

import {
  FaGithub,
  FaPython,
  FaReact,
  FaJsSquare,
  FaChrome,
} from "react-icons/fa";

import {
  SiVite,
  SiNextdotjs,
  SiFirebase,
  SiPandas,
  SiStreamlit,
  SiScikitlearn,
} from "react-icons/si";

import type { IconType } from "react-icons";
import type { Project } from "@/data/projects";

import ProjectHoverCard from "@/components/effects/ProjectHoverCard";
import MagneticButton from "@/components/effects/MagneticButton";

const coverIcons = {
  "ai-leetcode-debugger": Code2,
  weatheriq: CloudSun,
  lecturegoal: GraduationCap,
  calcify: ChartNoAxesColumn,
};

const presentation: Record<
  string,
  {
    title: string;
    accent: string;
    description: string;
    technologies: string[];
  }
> = {
  "ai-leetcode-debugger": {
    title: "AI LeetCode",
    accent: "Debugger",
    description:
      "Context-aware AI debugging, intelligent hints and code optimization directly inside LeetCode.",
    technologies: [
      "React",
      "Vite",
      "Groq API",
      "Chrome APIs",
    ],
  },

  weatheriq: {
    title: "Weather",
    accent: "IQ",
    description:
      "Weather intelligence, air quality monitoring and predictive analytics in one application.",
    technologies: [
      "Python",
      "Streamlit",
      "Pandas",
      "Scikit-learn",
    ],
  },

  lecturegoal: {
    title: "Lecture",
    accent: "Goal",
    description:
      "Transform educational lectures into structured notes, flashcards and interactive quizzes.",
    technologies: [
      "JavaScript",
      "AI Integration",
      "REST APIs",
    ],
  },

  calcify: {
    title: "",
    accent: "Calcify",
    description:
      "Explore mathematical concepts and algorithms through interactive visualizations.",
    technologies: [
      "Next.js",
      "React",
      "Firebase",
    ],
  },
};

const technologyIcons: Record<
  string,
  {
    icon: IconType;
    color: string;
  }
> = {
  React: {
    icon: FaReact,
    color: "#61dafb",
  },

  Python: {
    icon: FaPython,
    color: "#ffd343",
  },

  JavaScript: {
    icon: FaJsSquare,
    color: "#f7df1e",
  },

  Vite: {
    icon: SiVite,
    color: "#a78bfa",
  },

  "Next.js": {
    icon: SiNextdotjs,
    color: "#ffffff",
  },

  Firebase: {
    icon: SiFirebase,
    color: "#ffca28",
  },

  Pandas: {
    icon: SiPandas,
    color: "#a78bfa",
  },

  Streamlit: {
    icon: SiStreamlit,
    color: "#ff4b4b",
  },

  "Scikit-learn": {
    icon: SiScikitlearn,
    color: "#f59e0b",
  },

  "Chrome APIs": {
    icon: FaChrome,
    color: "#4ade80",
  },
};

export default function ProjectCard({
  project,
}: {
  project: Project;
}) {
  const imageDirectory = path.join(
    process.cwd(),
    "public",
    "images",
    "projects"
  );

  const webpExists = existsSync(
    path.join(
      imageDirectory,
      `${project.id}.webp`
    )
  );

  const pngExists = existsSync(
    path.join(
      imageDirectory,
      `${project.id}.png`
    )
  );

  const extension = webpExists
    ? "webp"
    : "png";

  const hasCover = webpExists || pngExists;

  const imagePath =
    `/images/projects/${project.id}.${extension}`;

  const CoverIcon =
    coverIcons[
      project.id as keyof typeof coverIcons
    ] ?? Code2;

  const info = presentation[project.id] ?? {
    title: project.title,
    accent: "",
    description: project.description,
    technologies: project.technologies,
  };

  const joinTitle =
    project.id === "ai-leetcode-debugger"
      ? " "
      : "";

  return (
    <ProjectHoverCard
      color={project.color}
      className="flex h-full flex-col"
    >
      {/* Cover image */}

      <Link
        href={`/projects/${project.id}`}
        aria-label={`Explore ${project.title}`}
        draggable={false}
        className="project-cover-layer"
      >

        <div
          className="project-cover-image"
          style={{
            background: `radial-gradient(ellipse at center, ${project.color}18, #09090e 80%)`,
          }}
        >

          {hasCover ? (

            <Image
              src={imagePath}
              alt={`${project.title} portfolio demo preview`}
              fill
              unoptimized
              draggable={false}
              sizes="(max-width: 640px) 85vw, 480px"
              className="project-cover-art"
            />

          ) : (

            <div className="absolute inset-0 flex flex-col items-center justify-center">

              <CoverIcon
                size={65}
                strokeWidth={1}
                style={{ color: project.color }}
              />

              <span className="mt-5 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                {project.title}
              </span>

            </div>

          )}

          <div className="project-cover-overlay" />

          <div className="project-cover-open">
            <ArrowUpRight size={20} />
          </div>

        </div>

      </Link>

      {/* Project information */}

      <div className="project-info-layer flex flex-1 flex-col">

        <div className="flex items-center gap-2.5">

          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{
              backgroundColor: project.color,
              boxShadow: `0 0 10px ${project.color}`,
            }}
          />

          <span
            className="font-mono text-[10px] uppercase tracking-[0.18em]"
            style={{ color: project.color }}
          >
            Featured Project / {project.number}
          </span>

        </div>

        <Link
          href={`/projects/${project.id}`}
          draggable={false}
          className="block"
        >

          <h3 className="project-card-title">

            {info.title}

            {joinTitle}

            <span
              className="italic"
              style={{ color: project.color }}
            >
              {info.accent}.
            </span>

          </h3>

        </Link>

        <p className="project-card-description">
          {info.description}
        </p>

        {/* Technology badges */}

        <div className="mt-5 flex flex-wrap gap-2">

          {info.technologies.map((technology) => {
            const item =
              technologyIcons[technology];

            const Icon = item?.icon;

            return (
              <span
                key={technology}
                className="project-tech-badge"
              >

                {Icon ? (

                  <Icon
                    size={14}
                    style={{ color: item.color }}
                  />

                ) : (

                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      backgroundColor: project.color,
                    }}
                  />

                )}

                {technology}

              </span>
            );
          })}

        </div>

        {/* Project buttons */}

        <div className="mt-auto pt-6">

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-5">

            <MagneticButton strength={0.18}>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                draggable={false}
                className="project-action-button"
              >
                <FaGithub size={16} />
                GitHub
              </a>

            </MagneticButton>

            <MagneticButton strength={0.18}>

              <Link
                href={`/projects/${project.id}`}
                draggable={false}
                className="project-action-button project-action-primary"
                style={{ color: project.color }}
              >

                View Project

                <ArrowRight size={15} />

              </Link>

            </MagneticButton>

          </div>

        </div>

      </div>

    </ProjectHoverCard>
  );
}
