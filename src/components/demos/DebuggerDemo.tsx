
"use client";

import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
} from "motion/react";

import useSafeReducedMotion from "@/hooks/useSafeReducedMotion";

import {
  Sparkles,
  Terminal,
  Lightbulb,
  Bug,
  Zap,
  Check,
} from "lucide-react";

const actions = [
  { name: "Hint", icon: Lightbulb },
  { name: "Debug", icon: Bug },
  { name: "Optimize", icon: Zap },
] as const;

type Action = (typeof actions)[number]["name"];

const responses: Record<Action, string> = {
  Hint:
    "Instead of checking every pair, think about storing previously visited elements and searching for the required complement.",

  Debug:
    "Your nested loop checks the possible pairs. Ensure that both selected indices are distinct and that a valid result is returned.",

  Optimize:
    "Use an unordered_map to find complements in constant average time. This reduces the overall time complexity from O(n²) to O(n).",
};

const codeLines = [
  [
    { text: "vector<int>", color: "#c4b5fd" },
    { text: " twoSum(nums, target) {", color: "#d4d4d8" },
  ],
  [
    { text: "  for ", color: "#f0abfc" },
    { text: "(int i = 0; i < n; i++)", color: "#d4d4d8" },
  ],
  [
    { text: "    for ", color: "#f0abfc" },
    { text: "(int j = i+1; j < n; j++)", color: "#d4d4d8" },
  ],
  [
    { text: "      if ", color: "#f0abfc" },
    { text: "(nums[i]+nums[j]==target)", color: "#d4d4d8" },
  ],
  [
    { text: "        return ", color: "#a78bfa" },
    { text: "{i, j};", color: "#86efac" },
  ],
  [
    { text: "}", color: "#d4d4d8" },
  ],
];

export default function DebuggerDemo() {
  const [action, setAction] =
    useState<Action>("Optimize");

  const [displayText, setDisplayText] = useState("");

  const reducedMotion = useSafeReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    let index = 0;

    const timer = window.setInterval(() => {
      index += 3;

      setDisplayText(
        responses[action].slice(0, index)
      );

      if (index >= responses[action].length) {
        window.clearInterval(timer);
      }
    }, 22);

    return () => window.clearInterval(timer);
  }, [action, reducedMotion]);

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-violet-400/15 bg-[#0b0911]">

      <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">

        <div className="flex items-center gap-2">
          <Terminal size={14} className="text-violet-400" />
          <span className="font-mono text-[10px] text-zinc-400">
            two-sum.cpp
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span className="font-mono text-[9px] text-emerald-400">
            Context ready
          </span>
        </div>

      </div>

      <div className="overflow-x-auto p-4 font-mono text-[10px] leading-[1.85] sm:text-[11px]">

        {codeLines.map((line, index) => (
          <div
            key={index}
            className="flex min-w-max whitespace-pre"
          >
            <span className="mr-4 w-3 select-none text-zinc-600">
              {index + 1}
            </span>

            {line.map((part, i) => (
              <span
                key={i}
                style={{ color: part.color }}
              >
                {part.text}
              </span>
            ))}
          </div>
        ))}

        <div className="mt-2 flex items-center gap-2 text-amber-400/80">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          Time complexity: O(n²)
        </div>

      </div>

      <div className="flex-1 border-t border-violet-400/10 bg-violet-500/[0.035] p-4">

        <div className="mb-3 flex items-center gap-2">
          <Sparkles
            size={14}
            className="text-violet-300"
          />

          <span className="text-xs font-medium text-violet-200">
            AI Assistant
          </span>
        </div>

        <div className="mb-3 flex flex-wrap gap-2">

          {actions.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                type="button"
                aria-pressed={action === item.name}
                onClick={() => {
                  if (action !== item.name) {
                    setDisplayText("");
                    setAction(item.name);
                  }
                }}
                className={`flex items-center gap-1.5 rounded-md border px-3 py-2 text-[10px] transition-all ${
                  action === item.name
                    ? "border-violet-400/35 bg-violet-500/20 text-violet-200"
                    : "border-white/[0.07] bg-white/[0.025] text-zinc-500 hover:text-zinc-200"
                }`}
              >
                <Icon size={12} />
                {item.name}
              </button>
            );
          })}

        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={action}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-[92px] rounded-lg border border-violet-400/10 bg-[#15101e] p-3"
          >

            <p className="text-[11px] leading-[1.8] text-violet-100/80">
              {reducedMotion
                ? responses[action]
                : displayText}
            </p>

          </motion.div>
        </AnimatePresence>

        <div className="mt-3 flex items-center gap-1.5 text-[9px] text-zinc-600">
          <Check size={11} />
          Simulated AI response
        </div>

      </div>

    </div>
  );
}
