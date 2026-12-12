
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { motion } from "motion/react";
import useSafeReducedMotion from "@/hooks/useSafeReducedMotion";

import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  MapPin,
  Terminal,
  UserRound,
} from "lucide-react";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

import { profile } from "@/data/profile";

import SpotlightCard from "@/components/effects/SpotlightCard";
import MagneticButton from "@/components/effects/MagneticButton";
import ScrollReveal from "@/components/effects/ScrollReveal";

function RotatingRole() {
  const reducedMotion = useSafeReducedMotion();

  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;

    const current = profile.roles[roleIndex];

    let delay = deleting ? 35 : 75;

    if (!deleting && text === current) {
      delay = 1800;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setRoleIndex(
          (previous) =>
            (previous + 1) % profile.roles.length
        );
      } else {
        setText(
          current.slice(
            0,
            text.length + (deleting ? -1 : 1)
          )
        );
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, roleIndex, reducedMotion]);

  return (
    <div className="flex min-h-8 items-center gap-2 font-mono text-[clamp(0.75rem,1.4vw,0.95rem)]">
      <span className="text-zinc-600">
        role.current()
      </span>

      <span className="text-zinc-500">→</span>

      <span className="text-violet-300">
        {`"${reducedMotion ? profile.roles[0] : text}"`}
      </span>

      {!reducedMotion && (
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
          }}
          className="h-4 w-[2px] bg-violet-400"
        />
      )}
    </div>
  );
}

export default function Hero({
  hasPhoto = false,
}: {
  hasPhoto?: boolean;
}) {
  const reducedMotion = useSafeReducedMotion();

  const socials = [
    {
      name: "GitHub",
      url: profile.github,
      icon: FaGithub,
    },
    {
      name: "LinkedIn",
      url: profile.linkedin,
      icon: FaLinkedinIn,
    },
    {
      name: "LeetCode",
      url: profile.leetcode,
      icon: SiLeetcode,
    },
    {
      name: "Email",
      url: `mailto:${profile.email}`,
      icon: Mail,
    },
  ].filter((item) => item.url);

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-[700px] max-w-[1400px] bg-[radial-gradient(ellipse_at_75%_35%,rgba(124,58,237,0.09),transparent_65%)]" />

      <div className="container-custom flex min-h-[100svh] flex-col justify-center pb-12 pt-36 lg:pb-8 lg:pt-28">

        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 xl:gap-24">

          {/* Left Side */}

          <div className="relative">

            <ScrollReveal>
              {profile.available && (
                <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/15 bg-emerald-400/[0.035] px-3.5 py-2">

                  <span className="relative flex h-2 w-2">
                    <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400/60" />
                    <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
                  </span>

                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-300/85">
                    Open to opportunities
                  </span>

                </div>
              )}
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <div className="mb-4 flex items-center gap-3">

                <span className="h-px w-8 bg-violet-400/60" />

                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-violet-400">
                  Hello, World. I&apos;m
                </p>

              </div>
            </ScrollReveal>

            <div className="display-font text-[clamp(3.7rem,7.5vw,7.8rem)] leading-[0.94] tracking-[-0.055em]">

              <div className="overflow-hidden pb-2">
                <motion.h1
                  initial={
                    reducedMotion
                      ? false
                      : { y: "105%", opacity: 0 }
                  }
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.85,
                    delay: 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-zinc-100"
                >
                  {profile.firstName}
                </motion.h1>
              </div>

              <div className="overflow-hidden pb-3">
                <motion.div
                  initial={
                    reducedMotion
                      ? false
                      : { y: "105%", opacity: 0 }
                  }
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.85,
                    delay: 0.24,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-gradient italic"
                >
                  {profile.lastName}.
                </motion.div>
              </div>

            </div>

            <ScrollReveal delay={0.2}>
              <div className="mt-5">
                <RotatingRole />
              </div>

              <p className="mt-5 max-w-[530px] text-[15px] leading-[1.9] text-zinc-400 md:text-base">
                {profile.introduction}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">

                <MagneticButton>
                  <a
                    href="#projects"
                    className="btn-primary group"
                  >
                    Explore Projects

                    <ArrowUpRight
                      size={17}
                      className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </MagneticButton>

                <MagneticButton>
                  <a
                    href={`mailto:${profile.email}`}
                    className="btn-secondary"
                  >
                    Contact Me
                    <Mail size={16} />
                  </a>
                </MagneticButton>

              </div>

              <div className="mt-8 flex items-center gap-4">

                <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-600">
                  Find me
                </span>

                <span className="h-px w-7 bg-white/10" />

                {socials.map((social) => {
                  const Icon = social.icon;

                  return (
                    <MagneticButton
                      key={social.name}
                      strength={0.2}
                    >
                      <a
                        href={social.url}
                        target={
                          social.url.startsWith("mailto:")
                            ? undefined
                            : "_blank"
                        }
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        title={social.name}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.025] text-zinc-400 transition-all duration-300 hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-violet-200"
                      >
                        <Icon size={18} />
                      </a>
                    </MagneticButton>
                  );
                })}

              </div>
            </ScrollReveal>

          </div>

          {/* Right Side — Portrait */}

          <ScrollReveal
            direction="left"
            delay={0.25}
            className="relative mx-auto w-full max-w-[435px]"
          >
            <div className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-violet-600/[0.07] blur-[90px]" />

            <div className="pointer-events-none absolute -left-4 -top-4 h-16 w-16 rounded-tl-xl border-l border-t border-violet-400/40" />

            <div className="pointer-events-none absolute -bottom-4 -right-4 h-16 w-16 rounded-br-xl border-b border-r border-violet-400/40" />

            <SpotlightCard className="relative shadow-[0_25px_100px_rgba(0,0,0,0.5)]">

              {/* Window Header */}

              <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#101014] px-4 py-3.5">

                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#ff605c]" />
                  <span className="h-2 w-2 rounded-full bg-[#ffbd44]" />
                  <span className="h-2 w-2 rounded-full bg-[#00ca4e]" />
                </div>

                <div className="flex items-center gap-2 font-mono text-[10px] text-zinc-500">
                  <Terminal size={12} />
                  developer.profile
                </div>

                <span className="font-mono text-[9px] text-violet-400/60">
                  RS
                </span>

              </div>

              {/* Photograph */}

              <div className="group relative m-3 aspect-[4/4.6] overflow-hidden rounded-xl border border-white/[0.07] bg-[#121019]">

                {hasPhoto ? (
                  <Image
                    src={profile.photo}
                    alt={profile.fullName}
                    fill
                    priority
                    sizes="(max-width: 768px) 90vw, 430px"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.14),transparent_75%)]">

                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:35px_35px]" />

                    <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-violet-400/25 bg-violet-500/10">
                      <UserRound
                        size={48}
                        strokeWidth={1}
                        className="text-violet-300/70"
                      />
                    </div>

                    <span className="relative mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Profile photograph
                    </span>

                  </div>
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080b] via-transparent to-transparent opacity-85" />

                <div className="pointer-events-none absolute inset-4">

                  <span className="absolute left-0 top-0 h-6 w-6 border-l border-t border-white/40" />
                  <span className="absolute right-0 top-0 h-6 w-6 border-r border-t border-white/40" />
                  <span className="absolute bottom-0 left-0 h-6 w-6 border-b border-l border-white/40" />
                  <span className="absolute bottom-0 right-0 h-6 w-6 border-b border-r border-white/40" />

                </div>

                <div className="absolute bottom-8 left-8 right-8">
                  <p className="display-font text-3xl text-white">
                    {profile.fullName}
                  </p>

                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-violet-300">
                    Developer · Problem Solver
                  </p>
                </div>

              </div>

              <div className="flex items-center justify-between px-5 pb-5 pt-2">

                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <MapPin
                    size={13}
                    className="text-violet-400"
                  />
                  {profile.location}
                </div>

                <span className="font-mono text-[10px] text-zinc-500">
                  NSUT / 2028
                </span>

              </div>

            </SpotlightCard>

            {/* Floating Label */}

            <motion.div
              animate={
                reducedMotion
                  ? undefined
                  : { y: [0, -7, 0] }
              }
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-6 -left-3 rounded-xl border border-violet-400/20 bg-[#131019]/95 px-4 py-3 shadow-2xl backdrop-blur-xl sm:-left-8"
            >
              <div className="flex items-center gap-3">

                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/10">
                  <Terminal
                    size={18}
                    className="text-violet-300"
                  />
                </div>

                <div>
                  <p className="font-mono text-[11px] text-violet-300">
                    {"<Developer />"}
                  </p>

                  <p className="mt-1 text-[10px] text-zinc-500">
                    Always building.
                  </p>
                </div>

              </div>
            </motion.div>

          </ScrollReveal>

        </div>

        {/* Bottom Hero Bar */}

        <ScrollReveal delay={0.35} className="mt-20 lg:mt-16">

          <div className="flex items-center justify-between border-t border-white/[0.06] pt-6">

            <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600 sm:block">
              Based in New Delhi, India
            </span>

            <a
              href="#about"
              className="group mx-auto flex items-center gap-2 text-zinc-500 transition-colors hover:text-violet-300"
            >
              <ArrowDown
                size={15}
                className="animate-bounce text-violet-400"
              />

              <span className="font-mono text-[10px] uppercase tracking-[0.15em]">
                Scroll to explore
              </span>
            </a>

            <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600 sm:block">
              01 / Introduction
            </span>

          </div>

        </ScrollReveal>

      </div>
    </section>
  );
}
