
"use client";

import { useEffect, useRef, useState } from "react";

import {
  Play,
  RotateCcw,
  BarChart3,
  FunctionSquare,
  Shuffle,
} from "lucide-react";

import { motion } from "motion/react";

const initialValues = [62, 29, 88, 18, 74, 42, 53, 95];

type Mode = "Sorting" | "Functions";

export default function CalcifyDemo() {
  const [mode, setMode] = useState<Mode>("Sorting");

  const [values, setValues] =
    useState<number[]>(initialValues);

  const [active, setActive] = useState<number[]>([]);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);

  const [functionType, setFunctionType] =
    useState("sin");

  const [frequency, setFrequency] = useState(1);

  const runId = useRef(0);

  useEffect(() => {
  return () => {
    // Invalidate ongoing sorting animations on unmount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    runId.current++;
  };
}, []);

  const reset = () => {
    runId.current++;
    setValues([...initialValues]);
    setActive([]);
    setRunning(false);
    setCompleted(false);
  };

  const shuffle = () => {
    runId.current++;

    setValues(
      Array.from(
        { length: 8 },
        () => Math.floor(Math.random() * 75) + 20
      )
    );

    setRunning(false);
    setCompleted(false);
    setActive([]);
  };

  const sort = async () => {
    if (running) return;

    const currentRun = ++runId.current;
    const array = [...values];

    setRunning(true);
    setCompleted(false);

    for (let i = 0; i < array.length - 1; i++) {
      let swapped = false;

      for (
        let j = 0;
        j < array.length - i - 1;
        j++
      ) {
        if (currentRun !== runId.current) return;

        setActive([j, j + 1]);

        await new Promise((resolve) =>
          window.setTimeout(resolve, 170)
        );

        if (currentRun !== runId.current) return;

        if (array[j] > array[j + 1]) {
          [array[j], array[j + 1]] = [
            array[j + 1],
            array[j],
          ];

          setValues([...array]);

          swapped = true;
        }
      }

      if (!swapped) break;
    }

    if (currentRun !== runId.current) return;

    setActive([]);
    setRunning(false);
    setCompleted(true);
  };

  const graphPoints = Array.from(
    { length: 161 },
    (_, index) => {
      const x = (index / 160) * Math.PI * 4;
      const y =
        functionType === "sin"
          ? Math.sin(x * frequency)
          : Math.cos(x * frequency);

      return `${index === 0 ? "M" : "L"} ${
        15 + index * 1.7
      } ${78 - y * 49}`;
    }
  ).join(" ");

  return (
    <div className="flex h-full flex-col rounded-xl border border-emerald-400/15 bg-[#09140e] p-4">

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-2">
          <FunctionSquare
            size={17}
            className="text-emerald-300"
          />
          <span className="font-mono text-[10px] text-emerald-200">
            CALCIFY LAB
          </span>
        </div>

        <span className="text-[9px] text-zinc-500">
          Interactive demo
        </span>

      </div>

      <div className="mt-4 grid grid-cols-2 gap-1 rounded-lg border border-white/[0.07] bg-black/20 p-1">

        {(["Sorting", "Functions"] as const).map(
          (item) => (
            <button
              key={item}
              type="button"
              aria-pressed={mode === item}
              onClick={() => setMode(item)}
              className={`flex items-center justify-center gap-2 rounded-md py-2.5 text-[10px] transition-all ${
                mode === item
                  ? "bg-emerald-400/15 text-emerald-200"
                  : "text-zinc-500 hover:text-white"
              }`}
            >
              {item === "Sorting" ? (
                <BarChart3 size={13} />
              ) : (
                <FunctionSquare size={13} />
              )}

              {item}
            </button>
          )
        )}

      </div>

      {mode === "Sorting" ? (
        <div className="mt-4 flex flex-1 flex-col">

          <div className="flex items-center justify-between gap-2">

            <span className="text-xs font-medium text-zinc-200">
              Bubble Sort
            </span>

            <span className="font-mono text-[9px] text-emerald-400">
              {completed
                ? "SORTED"
                : running
                  ? "PROCESSING"
                  : "READY"}
            </span>

          </div>

          <div className="relative mt-4 flex h-[160px] items-end justify-center gap-2 rounded-lg border border-white/[0.06] bg-black/20 px-3 pb-6 pt-4">

            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:100%_30px]" />

            {values.map((value, index) => (
              <div
                key={index}
                className="relative flex h-full flex-1 flex-col justify-end"
              >
                <motion.div
                  animate={{
                    height: `${value}%`,
                    backgroundColor: active.includes(index)
                      ? "#fbbf24"
                      : completed
                        ? "#86efac"
                        : "#25814b",
                  }}
                  transition={{ duration: 0.16 }}
                  className="relative min-h-3 rounded-t-md"
                >
                  <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 font-mono text-[9px] text-zinc-500">
                    {value}
                  </span>
                </motion.div>
              </div>
            ))}

          </div>

          <div className="mt-4 flex flex-wrap gap-2">

            <button
              type="button"
              onClick={sort}
              disabled={running}
              className="flex flex-1 items-center justify-center gap-2 rounded-md border border-emerald-400/20 bg-emerald-400/15 px-3 py-2.5 text-[10px] text-emerald-200 transition-colors hover:bg-emerald-400/25 disabled:opacity-50"
            >
              <Play size={12} />
              {running ? "Sorting..." : "Run Sort"}
            </button>

            <button
              type="button"
              onClick={shuffle}
              aria-label="Shuffle array"
              className="rounded-md border border-white/[0.08] px-3 text-zinc-400 hover:text-white"
            >
              <Shuffle size={14} />
            </button>

            <button
              type="button"
              onClick={reset}
              aria-label="Reset sorting"
              className="rounded-md border border-white/[0.08] px-3 text-zinc-400 hover:text-white"
            >
              <RotateCcw size={14} />
            </button>

          </div>

          <p className="mt-3 font-mono text-[9px] text-zinc-600">
            Time: O(n²) · Auxiliary space: O(1)
          </p>

        </div>
      ) : (
        <div className="mt-4 flex flex-1 flex-col">

          <div className="flex items-center justify-between">

            <span className="text-xs font-medium text-zinc-200">
              Function Grapher
            </span>

            <select
              aria-label="Mathematical function"
              value={functionType}
              onChange={(event) =>
                setFunctionType(event.target.value)
              }
              className="rounded-md border border-white/10 bg-[#102019] px-2 py-1.5 font-mono text-[10px] text-emerald-200"
            >
              <option value="sin">sin(x)</option>
              <option value="cos">cos(x)</option>
            </select>

          </div>

          <svg
            viewBox="0 0 302 156"
            className="mt-3 w-full rounded-lg border border-white/[0.06] bg-black/20"
            role="img"
            aria-label={`Graph of ${functionType} with frequency ${frequency}`}
          >

            {Array.from({ length: 13 }, (_, index) => (
              <line
                key={`v${index}`}
                x1={index * 25}
                x2={index * 25}
                y1="0"
                y2="156"
                stroke="#20382a"
                strokeWidth=".5"
              />
            ))}

            {Array.from({ length: 7 }, (_, index) => (
              <line
                key={`h${index}`}
                x1="0"
                x2="302"
                y1={index * 26}
                y2={index * 26}
                stroke="#20382a"
                strokeWidth=".5"
              />
            ))}

            <line
              x1="15"
              x2="287"
              y1="78"
              y2="78"
              stroke="#52685b"
            />

            <line
              x1="15"
              x2="15"
              y1="10"
              y2="146"
              stroke="#52685b"
            />

            <motion.path
              animate={{ d: graphPoints }}
              transition={{ duration: 0.2 }}
              fill="none"
              stroke="#86efac"
              strokeWidth="2"
              strokeLinecap="round"
            />

          </svg>

          <label className="mt-4 text-[11px] text-zinc-400">
            Frequency: {frequency.toFixed(1)}

            <input
              type="range"
              min="0.5"
              max="3"
              step="0.5"
              value={frequency}
              onChange={(event) =>
                setFrequency(Number(event.target.value))
              }
              className="mt-3 w-full accent-emerald-400"
            />
          </label>

          <p className="mt-2 font-mono text-[10px] text-emerald-300">
            y = {functionType}({frequency.toFixed(1)}x)
          </p>

        </div>
      )}

    </div>
  );
}
