
"use client";

import { useId, useState } from "react";

import {
  CloudSun,
  Wind,
  Droplets,
  MapPin,
  Activity,
} from "lucide-react";

import { motion } from "motion/react";

const cities = {
  Delhi: {
    temperature: 24,
    humidity: 48,
    wind: 12,
    aqi: 156,
    forecast: [22, 24, 23, 27, 25, 29, 26],
    prediction: [22, 23, 25, 24, 27, 28, 29],
  },

  London: {
    temperature: 12,
    humidity: 75,
    wind: 18,
    aqi: 34,
    forecast: [10, 12, 11, 14, 13, 15, 12],
    prediction: [10, 11, 12, 13, 12, 14, 15],
  },

  Tokyo: {
    temperature: 19,
    humidity: 62,
    wind: 9,
    aqi: 42,
    forecast: [17, 20, 19, 22, 20, 23, 21],
    prediction: [17, 18, 19, 21, 22, 21, 23],
  },
};

type City = keyof typeof cities;

export default function WeatherDemo() {
  const [city, setCity] = useState<City>("Delhi");

  const [mode, setMode] = useState<
    "Forecast" | "ML Prediction"
  >("Forecast");

  const gradientId = useId();

  const data = cities[city];

  const values =
    mode === "Forecast"
      ? data.forecast
      : data.prediction;

  const minimum = Math.min(...values) - 2;
  const maximum = Math.max(...values) + 2;

  const points = values.map((value, index) => ({
    x: 26 + index * 42,
    y:
      100 -
      ((value - minimum) / (maximum - minimum)) *
        78,
  }));

  const line = points
    .map(
      (point, index) =>
        `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
    )
    .join(" ");

  const area = `${line} L 278 108 L 26 108 Z`;

  return (
    <div className="flex h-full flex-col rounded-xl border border-teal-400/15 bg-[#081315] p-4">

      <div className="flex items-center justify-between gap-2">

        <div className="flex items-center gap-2">
          <CloudSun
            size={17}
            className="text-teal-300"
          />

          <span className="font-mono text-[10px] text-teal-200">
            WEATHERIQ
          </span>
        </div>

        <span className="flex items-center gap-1 text-[9px] text-zinc-500">
          <Activity size={11} />
          Sample data
        </span>

      </div>

      <div className="mt-4 flex items-center justify-between gap-3">

        <div className="flex items-center gap-1.5">
          <MapPin
            size={13}
            className="text-teal-400"
          />

          <select
            aria-label="Select sample city"
            value={city}
            onChange={(event) =>
              setCity(event.target.value as City)
            }
            className="rounded-md border border-teal-400/15 bg-[#0f2023] px-2 py-1.5 text-xs text-teal-100 outline-none"
          >
            {Object.keys(cities).map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </div>

        <CloudSun
          size={40}
          strokeWidth={1.3}
          className="text-amber-300"
        />

      </div>

      <motion.div
        key={city}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-1"
      >
        <div className="text-5xl font-light tracking-tight text-zinc-100">
          {data.temperature}
          <span className="text-2xl text-teal-300">
            °C
          </span>
        </div>

        <p className="mt-2 text-[10px] text-zinc-500">
          Partly cloudy
        </p>
      </motion.div>

      <div className="mt-4 grid grid-cols-3 gap-2">

        <div className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-2.5">
          <Droplets
            size={13}
            className="mb-2 text-blue-300"
          />
          <div className="text-sm text-zinc-200">
            {data.humidity}%
          </div>
          <div className="mt-1 text-[9px] text-zinc-500">
            Humidity
          </div>
        </div>

        <div className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-2.5">
          <Wind
            size={13}
            className="mb-2 text-teal-300"
          />
          <div className="text-sm text-zinc-200">
            {data.wind} km/h
          </div>
          <div className="mt-1 text-[9px] text-zinc-500">
            Wind
          </div>
        </div>

        <div className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-2.5">
          <Activity
            size={13}
            className={`mb-2 ${
              data.aqi > 150
                ? "text-orange-300"
                : "text-emerald-300"
            }`}
          />
          <div className="text-sm text-zinc-200">
            {data.aqi}
          </div>
          <div className="mt-1 text-[9px] text-zinc-500">
            US AQI
          </div>
        </div>

      </div>

      <div className="mt-4 flex gap-2">

        {(["Forecast", "ML Prediction"] as const).map(
          (item) => (
            <button
              key={item}
              type="button"
              aria-pressed={mode === item}
              onClick={() => setMode(item)}
              className={`rounded-md border px-3 py-2 text-[10px] transition-all ${
                mode === item
                  ? "border-teal-400/30 bg-teal-400/15 text-teal-200"
                  : "border-white/[0.06] text-zinc-500 hover:text-zinc-200"
              }`}
            >
              {item}
            </button>
          )
        )}

      </div>

      <div className="mt-3 flex-1">

        <svg
          viewBox="0 0 302 134"
          className="w-full"
          role="img"
          aria-label={`${city} illustrative ${mode} chart`}
        >

          <defs>
            <linearGradient
              id={gradientId}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor="#5eead4"
                stopOpacity=".25"
              />
              <stop
                offset="100%"
                stopColor="#5eead4"
                stopOpacity="0"
              />
            </linearGradient>
          </defs>

          {[20, 48, 76, 104].map((y) => (
            <line
              key={y}
              x1="20"
              x2="285"
              y1={y}
              y2={y}
              stroke="#244044"
              strokeDasharray="3 4"
            />
          ))}

          <motion.path
            animate={{ d: area }}
            transition={{ duration: 0.45 }}
            fill={`url(#${gradientId})`}
          />

          <motion.path
            animate={{ d: line }}
            transition={{ duration: 0.45 }}
            fill="none"
            stroke="#5eead4"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {points.map((point, index) => (
            <g key={index}>
              <motion.circle
                animate={{
                  cx: point.x,
                  cy: point.y,
                }}
                r="3"
                fill="#5eead4"
                stroke="#081315"
                strokeWidth="1.5"
              />

              <text
                x={point.x}
                y={point.y - 8}
                textAnchor="middle"
                fill="#a7c7c7"
                fontSize="8"
              >
                {values[index]}°
              </text>

              <text
                x={point.x}
                y="126"
                textAnchor="middle"
                fill="#64748b"
                fontSize="8"
              >
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index]}
              </text>
            </g>
          ))}

        </svg>

      </div>

    </div>
  );
}
