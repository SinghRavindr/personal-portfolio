import type { Metadata } from "next";
import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";
import {
  ArrowLeft,
  Download,
  ExternalLink,
  FileText,
} from "lucide-react";

import { profile } from "@/data/profile";
import ResumeViewer from "@/components/ui/ResumeViewer";
import ScrollReveal from "@/components/effects/ScrollReveal";

export const metadata: Metadata = {
  title: "Resume | Ravindra Singh",
  description:
    "Explore Ravindra Singh's education, technical skills, projects and achievements.",
};

export default function ResumePage() {
  const resumeExists = existsSync(
    path.join(
      process.cwd(),
      "public",
      "documents",
      "resume.pdf"
    )
  );

  return (
    <main className="container-custom pb-24 pt-32 md:pt-40">
      <ScrollReveal>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-violet-400"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <div className="mx-auto mb-12 mt-12 max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/5 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-400">
            <FileText size={14} />
            Curriculum Vitae
          </span>

          <h1 className="display-font mt-6 text-5xl md:text-7xl">
            My{" "}
            <span className="italic text-violet-400">
              Resume.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-zinc-400 md:text-base">
            A comprehensive overview of my education,
            technical expertise, development projects
            and achievements.
          </p>

          {resumeExists && (
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={profile.resume}
                download="Ravindra_Singh_Resume.pdf"
                className="btn-primary inline-flex items-center gap-2"
              >
                <Download size={17} />
                Download PDF
              </a>

              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-2"
              >
                <ExternalLink size={17} />
                Open PDF
              </a>
            </div>
          )}
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.2}>
        <div className="mx-auto max-w-5xl">
          {resumeExists ? (
            <ResumeViewer file={profile.resume} />
          ) : (
            <div className="glass-panel rounded-3xl p-16 text-center">
              <FileText
                size={40}
                className="mx-auto mb-5 text-violet-400"
              />

              <h2 className="text-xl">
                Resume currently unavailable
              </h2>

              <p className="mt-3 text-sm text-zinc-400">
                Please check back later.
              </p>
            </div>
          )}
        </div>
      </ScrollReveal>

      <p className="mt-8 text-center font-mono text-[10px] uppercase tracking-widest text-zinc-600">
        Ravindra Singh · Curriculum Vitae
      </p>
    </main>
  );
}