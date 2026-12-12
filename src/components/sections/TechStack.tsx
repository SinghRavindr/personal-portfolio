
import {
  Code2,
  Monitor,
  Server,
  BrainCircuit,
  ChartNoAxesColumn,
  Wrench,
  Cpu,
  Layers,
  ArrowUpRight,
} from "lucide-react";

import {
  FaPython,
  FaJsSquare,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaNpm,
  FaCode,
  FaDatabase,
} from "react-icons/fa";

import {
  SiCplusplus,
  SiNextdotjs,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiPandas,
  SiNumpy,
  SiJson,
} from "react-icons/si";

import type { IconType } from "react-icons";

import {
  skillCategories,
  type Skill,
} from "@/data/skills";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/effects/ScrollReveal";
import SpotlightCard from "@/components/effects/SpotlightCard";

const technologyIcons: Record<string, IconType> = {
  cplusplus: SiCplusplus,
  python: FaPython,
  javascript: FaJsSquare,
  html5: FaHtml5,
  css3: FaCss3Alt,
  react: FaReact,
  nextdotjs: SiNextdotjs,
  tailwindcss: SiTailwindcss,
  nodedotjs: FaNodeJs,
  express: SiExpress,
  mongodb: SiMongodb,
  firebase: SiFirebase,
  pandas: SiPandas,
  numpy: SiNumpy,
  json: SiJson,
  git: FaGitAlt,
  github: FaGithub,
  npm: FaNpm,
  visualstudiocode: FaCode,
};

const categoryIcons = {
  languages: Code2,
  frontend: Monitor,
  backend: Server,
  ai: BrainCircuit,
  data: ChartNoAxesColumn,
  tools: Wrench,
  fundamentals: Cpu,
};

function hexToRgb(hex: string) {
  const value = hex.replace("#", "");

  return [
    parseInt(value.slice(0, 2), 16),
    parseInt(value.slice(2, 4), 16),
    parseInt(value.slice(4, 6), 16),
  ].join(", ");
}

function SkillBadge({ skill }: { skill: Skill }) {
  const Icon = skill.icon
    ? technologyIcons[skill.icon]
    : skill.name === "SQL"
      ? FaDatabase
      : undefined;

  const color = skill.color ?? "#a78bfa";

  return (
    <div
      className="group/badge relative flex cursor-default items-center gap-2 rounded-lg border border-white/[0.07] bg-[#09090d]/80 px-3 py-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06] hover:shadow-lg"
      title={skill.name}
    >

      {Icon ? (
        <Icon
          size={17}
          style={{ color }}
          className="shrink-0 transition-transform duration-300 group-hover/badge:scale-110"
        />
      ) : (
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full"
          style={{
            backgroundColor: color,
            boxShadow: `0 0 8px ${color}50`,
          }}
        />
      )}

      <span className="text-[11px] font-medium text-zinc-400 transition-colors group-hover/badge:text-zinc-100 sm:text-xs">
        {skill.name}
      </span>

    </div>
  );
}

export default function TechStack() {
  const totalSkills = skillCategories.reduce(
    (total, category) =>
      total + category.skills.length,
    0
  );

  return (
    <section
      id="skills"
      className="relative"
    >

      <div className="pointer-events-none absolute inset-x-0 top-20 -z-10 h-[800px] bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.045),transparent_70%)]" />

      <div className="container-custom section-padding">

        <div className="flex flex-wrap items-start justify-between gap-5">

          <SectionHeading
            number="02"
            label="My technical toolkit"
            title="Tools of the"
            accent="Trade."
            description="Languages, frameworks and technologies behind the applications I build and the problems I solve."
          />

          <ScrollReveal delay={0.1}>
            <div className="hidden items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3 lg:flex">

              <Layers
                size={19}
                className="text-violet-300"
              />

              <div>
                <p className="font-mono text-xs text-zinc-300">
                  {totalSkills} technologies & concepts
                </p>

                <p className="mt-1 text-[10px] text-zinc-600">
                  {skillCategories.length} skill categories
                </p>
              </div>

            </div>
          </ScrollReveal>

        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

          {skillCategories.map((category, index) => {
            const CategoryIcon =
              categoryIcons[
                category.id as keyof typeof categoryIcons
              ] ?? Layers;

            const isFundamentals =
              category.id === "fundamentals";

            return (
              <ScrollReveal
                key={category.id}
                delay={(index % 3) * 0.1}
                className={
                  isFundamentals
                    ? "md:col-span-2 xl:col-span-3"
                    : ""
                }
              >

                <SpotlightCard
                  accent={hexToRgb(category.accent)}
                  className={`group h-full ${
                    isFundamentals
                      ? "p-6 md:p-8"
                      : "p-6"
                  }`}
                  tilt={!isFundamentals}
                >

                  <div className="flex items-start justify-between">

                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105"
                      style={{
                        color: category.accent,
                        borderColor: `${category.accent}25`,
                        backgroundColor: `${category.accent}0d`,
                      }}
                    >
                      <CategoryIcon
                        size={22}
                        strokeWidth={1.7}
                      />
                    </div>

                    <span className="flex items-center gap-2 font-mono text-[10px] text-zinc-600">

                      {String(index + 1).padStart(2, "0")}

                      <ArrowUpRight
                        size={13}
                        className="transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-300"
                      />

                    </span>

                  </div>

                  <h3 className="mt-5 text-base font-semibold tracking-tight text-zinc-100">
                    {category.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-zinc-500">
                    {category.description}
                  </p>

                  <div className="my-5 h-px bg-white/[0.06]" />

                  <div className="flex flex-wrap gap-2">

                    {category.skills.map((skill) => (
                      <SkillBadge
                        key={skill.name}
                        skill={skill}
                      />
                    ))}

                  </div>

                </SpotlightCard>

              </ScrollReveal>
            );
          })}

        </div>

        <ScrollReveal delay={0.15}>

          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-6">

            <div className="flex items-center gap-2.5">

              <span className="relative flex h-2 w-2">

                <span className="absolute h-full w-full animate-ping rounded-full bg-violet-400/50" />

                <span className="relative h-2 w-2 rounded-full bg-violet-400" />

              </span>

              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                Toolkit continuously evolving
              </span>

            </div>

            <span className="font-mono text-[10px] tracking-widest text-zinc-600">
              Learn. Build. Iterate.
            </span>

          </div>

        </ScrollReveal>

      </div>

    </section>
  );
}
