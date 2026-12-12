
"use client";

import { useState } from "react";

import {
  PlayCircle,
  BookOpen,
  Layers,
  ClipboardList,
  RotateCcw,
  CheckCircle,
  Sparkles,
  ChevronRight,
} from "lucide-react";

import { motion, AnimatePresence } from "motion/react";

const tabs = [
  { title: "Notes", icon: BookOpen },
  { title: "Flashcards", icon: Layers },
  { title: "Quiz", icon: ClipboardList },
] as const;

type Tab = (typeof tabs)[number]["title"];

const flashcards = [
  {
    question: "What is binary search?",
    answer:
      "An algorithm that repeatedly halves a sorted search space.",
  },
  {
    question: "What is its time complexity?",
    answer: "O(log n)",
  },
  {
    question: "What is its primary requirement?",
    answer: "The search space must be sorted.",
  },
];

const options = [
  "O(n)",
  "O(log n)",
  "O(n²)",
];

export default function LectureDemo() {
  const [tab, setTab] = useState<Tab>("Notes");
  const [flipped, setFlipped] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);

  const [selected, setSelected] =
    useState<number | null>(null);

  return (
    <div className="flex h-full flex-col rounded-xl border border-fuchsia-400/15 bg-[#140c16] p-4">

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-2">
          <Sparkles
            size={16}
            className="text-fuchsia-300"
          />
          <span className="font-mono text-[10px] text-fuchsia-200">
            LECTUREGOAL
          </span>
        </div>

        <span className="text-[9px] text-zinc-500">
          Sample lesson
        </span>

      </div>

      <div className="mt-4 flex items-center gap-3 rounded-xl border border-fuchsia-400/10 bg-[#201223] p-4">

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-fuchsia-400/10">
          <PlayCircle
            size={27}
            strokeWidth={1.5}
            className="text-fuchsia-300"
          />
        </div>

        <div>
          <h4 className="text-xs font-medium text-zinc-100">
            Introduction to Binary Search
          </h4>

          <p className="mt-1 text-[10px] text-zinc-500">
            Algorithms · Sample lecture
          </p>

          <div className="mt-2 flex items-center gap-1 text-[9px] text-emerald-300">
            <CheckCircle size={11} />
            Study materials generated
          </div>
        </div>

      </div>

      <div className="mt-4 grid grid-cols-3 gap-1 rounded-lg border border-white/[0.06] bg-black/20 p-1">

        {tabs.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.title}
              type="button"
              aria-pressed={tab === item.title}
              onClick={() => setTab(item.title)}
              className={`flex items-center justify-center gap-1.5 rounded-md py-2.5 text-[10px] transition-all ${
                tab === item.title
                  ? "bg-fuchsia-400/15 text-fuchsia-200"
                  : "text-zinc-500 hover:text-zinc-200"
              }`}
            >
              <Icon size={12} />
              {item.title}
            </button>
          );
        })}

      </div>

      <AnimatePresence mode="wait">

        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.2 }}
          className="mt-3 min-h-[176px] flex-1 rounded-xl border border-fuchsia-400/10 bg-[#1a101d] p-4"
        >

          {tab === "Notes" && (
            <div>

              <p className="font-mono text-[10px] uppercase tracking-widest text-fuchsia-300">
                Generated notes
              </p>

              <h4 className="mt-3 text-sm font-medium text-zinc-200">
                Binary Search
              </h4>

              <p className="mt-2 text-[11px] leading-6 text-zinc-400">
                An efficient searching algorithm that repeatedly
                divides a sorted search space into two halves.
              </p>

              <div className="mt-3 space-y-2">
                {[
                  "Compare the target with the middle element.",
                  "Discard the unnecessary half.",
                  "Repeat until the target is found.",
                ].map((text) => (
                  <div
                    key={text}
                    className="flex gap-2 text-[10px] text-zinc-400"
                  >
                    <span className="text-fuchsia-300">
                      •
                    </span>
                    {text}
                  </div>
                ))}
              </div>

            </div>
          )}

          {tab === "Flashcards" && (
            <div>

              <div className="flex items-center justify-between">

                <span className="font-mono text-[10px] text-fuchsia-300">
                  CARD {cardIndex + 1} / {flashcards.length}
                </span>

                <button
                  type="button"
                  aria-label="Next flashcard"
                  onClick={() => {
                    setFlipped(false);

                    setCardIndex(
                      (index) =>
                        (index + 1) % flashcards.length
                    );
                  }}
                  className="rounded-md bg-white/5 p-1.5 text-zinc-400 hover:text-white"
                >
                  <ChevronRight size={15} />
                </button>

              </div>

              <button
                type="button"
                onClick={() =>
                  setFlipped((value) => !value)
                }
                className="mt-3 flex min-h-[110px] w-full flex-col items-center justify-center rounded-lg border border-fuchsia-400/15 bg-fuchsia-400/[0.05] p-4 text-center"
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`${cardIndex}-${flipped}`}
                    initial={{ opacity: 0, rotateX: -20 }}
                    animate={{ opacity: 1, rotateX: 0 }}
                    exit={{ opacity: 0, rotateX: 20 }}
                    className="text-xs leading-6 text-fuchsia-100"
                  >
                    {flipped
                      ? flashcards[cardIndex].answer
                      : flashcards[cardIndex].question}
                  </motion.span>
                </AnimatePresence>

                <span className="mt-3 flex items-center gap-1 text-[9px] text-fuchsia-300/60">
                  <RotateCcw size={10} />
                  Click to flip
                </span>
              </button>

            </div>
          )}

          {tab === "Quiz" && (
            <div>

              <p className="font-mono text-[10px] text-fuchsia-300">
                PRACTICE QUESTION
              </p>

              <p className="mt-3 text-xs leading-5 text-zinc-200">
                What is the time complexity of binary search?
              </p>

              <div className="mt-3 space-y-2">

                {options.map((option, index) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelected(index)}
                    className={`w-full rounded-md border px-3 py-2 text-left text-[11px] transition-all ${
                      selected === index
                        ? index === 1
                          ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                          : "border-red-400/30 bg-red-400/10 text-red-300"
                        : "border-white/[0.07] text-zinc-400 hover:border-fuchsia-400/30"
                    }`}
                  >
                    {String.fromCharCode(65 + index)}. {option}
                  </button>
                ))}

              </div>

              {selected !== null && (
                <p
                  className={`mt-2 text-[10px] ${
                    selected === 1
                      ? "text-emerald-300"
                      : "text-red-300"
                  }`}
                >
                  {selected === 1
                    ? "Correct! The search space halves each time."
                    : "Try again. Consider how the search space changes."}
                </p>
              )}

            </div>
          )}

        </motion.div>

      </AnimatePresence>

    </div>
  );
}
