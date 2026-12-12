
"use client";

import { useState } from "react";

import {
  motion,
  AnimatePresence,
} from "motion/react";

import {
  Database,
  Code2,
  Cpu,
  Monitor,
  Layers,
  ArrowDown,
  ArrowRight,
  Info,
} from "lucide-react";

import type { Project } from "@/data/projects";

const icons = [
  Database,
  Code2,
  Cpu,
  Layers,
  Monitor,
];

export default function ArchitectureDiagram({
  project,
}: {
  project: Project;
}) {
  const [selected, setSelected] = useState(0);

  return (
    <div
      className="rounded-2xl border p-5 md:p-8"
      style={{
        borderColor: `${project.color}20`,
        background:
          `radial-gradient(ellipse at center, ${project.color}08, transparent 75%), #0c0c11`,
      }}
    >

      <div className="mb-6 flex items-center justify-between gap-3">

        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: project.color }}
          />

          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
            System flow
          </span>
        </div>

        <span className="hidden text-[10px] text-zinc-600 sm:block">
          Select a node to explore
        </span>

      </div>

      <div className="flex flex-col items-center gap-3 lg:flex-row lg:gap-2">

        {project.architecture.map((node, index) => {
          const Icon = icons[index % icons.length];

          return (
            <div
              key={node.title}
              className="flex w-full flex-1 flex-col items-center gap-3 lg:flex-row lg:gap-2"
            >

              <motion.button
                type="button"
                aria-pressed={selected === index}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelected(index)}
                className="flex min-h-[120px] w-full flex-col items-center justify-center rounded-xl border p-3 text-center transition-colors"
                style={{
                  borderColor:
                    selected === index
                      ? `${project.color}80`
                      : `${project.color}20`,

                  background:
                    selected === index
                      ? `${project.color}13`
                      : `${project.color}04`,

                  boxShadow:
                    selected === index
                      ? `0 0 25px ${project.color}10`
                      : "none",
                }}
              >

                <span
                  className="mb-3 font-mono text-[9px]"
                  style={{ color: project.color }}
                >
                  0{index + 1}
                </span>

                <Icon
                  size={24}
                  strokeWidth={1.5}
                  style={{ color: project.color }}
                />

                <span className="mt-3 text-xs font-medium leading-5 text-zinc-200">
                  {node.title}
                </span>

              </motion.button>

              {index !==
                project.architecture.length - 1 && (
                <>

                  <ArrowRight
                    size={16}
                    style={{ color: project.color }}
                    className="hidden shrink-0 opacity-50 lg:block"
                  />

                  <ArrowDown
                    size={16}
                    style={{ color: project.color }}
                    className="shrink-0 opacity-50 lg:hidden"
                  />

                </>
              )}

            </div>
          );
        })}

      </div>

      <div className="mt-6 min-h-[82px] rounded-xl border border-white/[0.07] bg-black/20 p-4">

        <AnimatePresence mode="wait">

          <motion.div
            key={selected}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="flex items-start gap-3"
          >

            <Info
              size={17}
              style={{ color: project.color }}
              className="mt-0.5 shrink-0"
            />

            <div>

              <h4 className="text-sm font-medium text-zinc-200">
                {project.architecture[selected].title}
              </h4>

              <p className="mt-2 text-sm leading-6 text-zinc-400">
                {project.architecture[selected].description}
              </p>

            </div>

          </motion.div>

        </AnimatePresence>

      </div>

      <p className="mt-5 font-mono text-[9px] text-zinc-600">
        Conceptual architecture · Select each stage to explore
      </p>

    </div>
  );
}
