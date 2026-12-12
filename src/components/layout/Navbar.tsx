"use client";
import { FaGithub as Github } from "react-icons/fa";



import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  ArrowUpRight,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
} from "motion/react";

const navigation = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Problem Solver", id: "problem-solver" },
  { name: "Achievements", id: "achievements" },
  { name: "Contact", id: "contact" },
];

const projectLinks = [
  {
    name: "AI LeetCode Debugger",
    slug: "ai-leetcode-debugger",
    color: "#a78bfa",
  },
  {
    name: "WeatherIQ",
    slug: "weatheriq",
    color: "#5eead4",
  },
  {
    name: "LectureGoal",
    slug: "lecturegoal",
    color: "#f0abfc",
  },
  {
    name: "Calcify",
    slug: "calcify",
    color: "#86efac",
  },
];

export default function Navbar() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      if (!isHome) return;

      let currentSection = "home";

      for (const item of navigation) {
        const section = document.getElementById(item.id);

        if (
          section &&
          section.getBoundingClientRect().top <= 150
        ) {
          currentSection = item.id;
        }
      }

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isHome]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setProjectsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <div className="container-custom pt-4">
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          aria-label="Main navigation"
          className={`relative flex h-[70px] items-center justify-between rounded-2xl border px-4 transition-all duration-500 lg:px-6 ${
            scrolled || mobileOpen
              ? "border-white/10 bg-[#0c0c12]/95 shadow-2xl backdrop-blur-2xl"
              : "border-white/[0.06] bg-[#0c0c12]/60 backdrop-blur-xl"
          }`}
        >
          <Link
            href="/#home"
            onClick={() => setMobileOpen(false)}
            className="group flex shrink-0 items-center gap-3"
          >
            <span className="display-font text-[30px] font-bold tracking-tighter text-white">
              RS<span className="text-violet-400">.</span>
            </span>

            <span className="hidden h-7 w-px bg-white/10 2xl:block" />

            <span className="hidden text-[10px] uppercase leading-4 tracking-[0.16em] text-zinc-500 2xl:block">
              Ravindra
              <br />
              Singh
            </span>
          </Link>

          <div className="hidden items-center gap-5 xl:flex">
            {navigation.map((item) => {
              const isActive =
                isHome && activeSection === item.id;

              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => {
                    if (item.id === "projects") {
                      setProjectsOpen(true);
                    }
                  }}
                  onMouseLeave={() => {
                    if (item.id === "projects") {
                      setProjectsOpen(false);
                    }
                  }}
                >
                  <div className="flex items-center gap-1">
                    <Link
                      href={`/#${item.id}`}
                      onClick={() => setProjectsOpen(false)}
                      className={`relative py-3 text-[12px] font-medium transition-colors duration-200 hover:text-violet-300 ${
                        isActive
                          ? "text-violet-300"
                          : "text-zinc-400"
                      }`}
                    >
                      {item.name}

                      {isActive && (
                        <motion.span
                          layoutId="active-nav"
                          className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-violet-400"
                        />
                      )}
                    </Link>

                    {item.id === "projects" && (
                      <button
                        type="button"
                        aria-label="Show project pages"
                        aria-expanded={projectsOpen}
                        onClick={() =>
                          setProjectsOpen(!projectsOpen)
                        }
                        className="text-zinc-500 hover:text-violet-300"
                      >
                        <ChevronDown
                          size={13}
                          className={`transition-transform ${
                            projectsOpen
                              ? "rotate-180"
                              : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {item.id === "projects" && (
                    <AnimatePresence>
                      {projectsOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          className="absolute left-1/2 top-full w-64 -translate-x-1/2 pt-4"
                        >
                          <div className="rounded-xl border border-white/10 bg-[#111117] p-2 shadow-2xl">
                            <p className="px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                              Featured projects
                            </p>

                            {projectLinks.map((project) => (
                              <Link
                                key={project.slug}
                                href={`/projects/${project.slug}`}
                                onClick={() =>
                                  setProjectsOpen(false)
                                }
                                className="flex items-center gap-3 rounded-lg px-3 py-3 text-xs text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
                              >
                                <span
                                  className="h-1.5 w-1.5 rounded-full"
                                  style={{
                                    background: project.color,
                                  }}
                                />

                                <span className="flex-1">
                                  {project.name}
                                </span>

                                <ArrowUpRight
                                  size={12}
                                  className="text-zinc-500"
                                />
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/SinghRavindr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="hidden text-zinc-400 transition-colors hover:text-white sm:block"
            >
              <Github size={19} />
            </a>

            <Link
              href="/resume"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 rounded-lg border border-violet-500/30 bg-violet-500/10 px-4 py-2.5 text-xs font-medium text-violet-200 transition-all hover:border-violet-400/70 hover:bg-violet-500/20"
            >
              Resume
              <ArrowUpRight size={13} />
            </Link>

            <button
              type="button"
              aria-label={
                mobileOpen
                  ? "Close navigation"
                  : "Open navigation"
              }
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-lg border border-white/10 p-2 text-zinc-300 xl:hidden"
            >
              {mobileOpen ? (
                <X size={20} />
              ) : (
                <Menu size={20} />
              )}
            </button>
          </div>
        </motion.nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-2 max-h-[75vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#101015]/95 p-4 shadow-2xl backdrop-blur-2xl xl:hidden"
            >
              {navigation.map((item, index) => (
                <Link
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-4 rounded-lg px-4 py-3 text-sm text-zinc-300 hover:bg-violet-500/10 hover:text-violet-300"
                >
                  <span className="font-mono text-[10px] text-violet-400">
                    0{index + 1}
                  </span>

                  {item.name}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

