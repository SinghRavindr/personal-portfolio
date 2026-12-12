"use client";

import Link from "next/link";

import {
  ArrowUpRight,
  ArrowUp,
  Mail,
  Code2,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import { profile } from "@/data/profile";

const links = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="container-custom">
        <div className="flex flex-col justify-between gap-10 py-12 md:flex-row md:items-center">
          <div>
            <Link
              href="/"
              className="display-font text-3xl"
            >
              Ravindra{" "}
              <span className="italic text-violet-400">
                Singh.
              </span>
            </Link>

            <p className="mt-3 text-sm text-zinc-500">
              Software Developer · Problem Solver
            </p>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="footer-social"
              >
                <FaGithub size={18} />
              </a>

              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="footer-social"
                >
                  <FaLinkedin size={17} />
                </a>
              )}

              <a
                href="https://codolio.com/profile/ravin"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Codolio"
                title="Codolio"
                className="footer-social"
              >
                <Code2 size={18} />
              </a>

              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="footer-social"
              >
                <Mail size={17} />
              </a>
            </div>
          </div>

          <div>
            <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              Quick Navigation
            </p>

            <nav className="flex max-w-sm flex-wrap gap-x-7 gap-y-4">
              {links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="group inline-flex items-center gap-1 text-sm text-zinc-400 transition-colors hover:text-violet-400"
                >
                  {link.label}

                  <ArrowUpRight
                    size={12}
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </Link>
              ))}
            </nav>
          </div>

          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia(
                  "(prefers-reduced-motion: reduce)"
                ).matches
                  ? "instant"
                  : "smooth",
              })
            }
            className="footer-top-button"
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp size={22} />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] py-6">
          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} Ravindra Singh.
            Designed &amp; developed by me.
          </p>

          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-violet-400/70">
            Build. Learn. Solve.
          </p>
        </div>
      </div>
    </footer>
  );
}