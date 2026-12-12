
import {
  ArrowUpRight,
  GraduationCap,
  MapPin,
  CalendarDays,
  Code2,
  BrainCircuit,
  Monitor,
  BookOpen,
} from "lucide-react";

import Link from "next/link";

import { profile } from "@/data/profile";

import SpotlightCard from "@/components/effects/SpotlightCard";
import ScrollReveal from "@/components/effects/ScrollReveal";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/effects/MagneticButton";

const interests = [
  {
    title: "Software Development",
    description:
      "Building practical and scalable applications.",
    icon: Monitor,
    color: "#a78bfa",
    accent: "167, 139, 250",
  },
  {
    title: "Artificial Intelligence",
    description:
      "Exploring intelligent and data-driven systems.",
    icon: BrainCircuit,
    color: "#5eead4",
    accent: "94, 234, 212",
  },
  {
    title: "Problem Solving",
    description:
      "Strengthening algorithmic and analytical thinking.",
    icon: Code2,
    color: "#60a5fa",
    accent: "96, 165, 250",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="container-custom section-padding"
    >
      <SectionHeading
        number="01"
        label="Get to know me"
        title="Behind the"
        accent="Screen."
        description="A little about who I am, what I do and what drives my curiosity."
      />

      <div className="grid items-stretch gap-6 lg:grid-cols-[1.15fr_0.85fr]">

        {/* Biography */}

        <ScrollReveal direction="right">

          <SpotlightCard
            tilt={false}
            className="flex h-full flex-col justify-between p-7 md:p-9"
          >

            <div>

              <div className="mb-7 flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/15 bg-violet-500/[0.08]">
                  <BookOpen
                    size={20}
                    className="text-violet-300"
                  />
                </div>

                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  My introduction
                </span>

              </div>

              <h3 className="display-font mb-6 text-3xl text-zinc-100">
                A curious mind.
                <br />
                <span className="italic text-violet-400">
                  A builder at heart.
                </span>
              </h3>

              <div className="space-y-5">

                {profile.about.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-sm leading-[1.9] text-zinc-400 md:text-[15px]"
                  >
                    {paragraph}
                  </p>
                ))}

              </div>

            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-6">

              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <MapPin
                  size={15}
                  className="text-violet-400"
                />
                {profile.location}
              </div>

              <MagneticButton>
                <Link
                  href="/resume"
                  className="group flex items-center gap-2 text-xs font-medium text-violet-300 transition-colors hover:text-violet-100"
                >
                  View Resume
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </MagneticButton>

            </div>

          </SpotlightCard>

        </ScrollReveal>

        {/* Education */}

        <ScrollReveal direction="left" delay={0.12}>

          <SpotlightCard
            accent="96, 165, 250"
            className="h-full p-7 md:p-9"
          >

            <div className="mb-7 flex items-center justify-between">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-400/[0.07]">
                <GraduationCap
                  size={25}
                  strokeWidth={1.5}
                  className="text-blue-300"
                />
              </div>

              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                Education
              </span>

            </div>

            <h3 className="text-xl font-semibold leading-8 tracking-tight text-zinc-100">
              {profile.university}
            </h3>

            <p className="mt-3 text-sm leading-6 text-zinc-400">
              {profile.degree}
            </p>

            <div className="mt-5 flex items-center gap-2.5 text-sm text-violet-300">

              <CalendarDays size={15} />

              <span className="font-mono text-xs">
                {profile.duration}
              </span>

            </div>

            <div className="mt-7 h-px bg-white/[0.07]" />

            <div className="mt-7 grid grid-cols-2 gap-4">

              <div>

                <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  Academic CGPA
                </span>

                <p className="display-font mt-3 text-5xl tracking-tight text-violet-300">

                  {profile.cgpa}

                  <span className="ml-1 font-sans text-sm text-zinc-600">
                    / 10
                  </span>

                </p>

              </div>

              <div className="border-l border-white/[0.07] pl-5">

                <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  Current Year
                </span>

                <p className="display-font mt-3 text-5xl tracking-tight text-zinc-200">
                  3rd
                </p>

              </div>

            </div>

            <div className="mt-8 rounded-lg border border-white/[0.06] bg-black/20 px-4 py-3">

              <div className="flex items-center justify-between gap-2">

                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span className="text-xs text-zinc-400">
                    Pursuing undergraduate degree
                  </span>
                </div>

                <span className="font-mono text-[10px] text-emerald-300/80">
                  Active
                </span>

              </div>

            </div>

          </SpotlightCard>

        </ScrollReveal>

      </div>

      {/* Interest Cards */}

      <div className="mt-6 grid gap-6 md:grid-cols-3">

        {interests.map((interest, index) => {
          const Icon = interest.icon;

          return (
            <ScrollReveal
              key={interest.title}
              delay={index * 0.1}
            >

              <SpotlightCard
                accent={interest.accent}
                className="group h-full p-6"
              >

                <div className="flex items-center justify-between">

                  <Icon
                    size={27}
                    strokeWidth={1.5}
                    style={{ color: interest.color }}
                    className="transition-transform duration-300 group-hover:scale-110"
                  />

                  <span className="font-mono text-[10px] text-zinc-600">
                    0{index + 1}
                  </span>

                </div>

                <h3 className="mt-6 text-sm font-semibold text-zinc-200 md:text-base">
                  {interest.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-zinc-500">
                  {interest.description}
                </p>

              </SpotlightCard>

            </ScrollReveal>
          );
        })}

      </div>

    </section>
  );
}
