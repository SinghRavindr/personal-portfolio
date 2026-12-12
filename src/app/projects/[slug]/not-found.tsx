
import Link from "next/link";

import {
  ArrowLeft,
  FolderSearch,
} from "lucide-react";

export default function ProjectNotFound() {
  return (
    <main className="container-custom flex min-h-screen flex-col items-center justify-center pb-20 pt-32 text-center">

      <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-400/[0.07]">

        <FolderSearch
          size={35}
          strokeWidth={1.3}
          className="text-violet-300"
        />

      </div>

      <p className="mt-8 font-mono text-xs tracking-[0.25em] text-violet-400">
        ERROR / 404
      </p>

      <h1 className="display-font mt-5 text-5xl text-zinc-100 md:text-7xl">
        Project not{" "}
        <span className="italic text-violet-400">
          found.
        </span>
      </h1>

      <p className="mt-5 max-w-md text-sm leading-7 text-zinc-400">
        The project you are looking for does not exist
        or may have been moved.
      </p>

      <Link
        href="/#projects"
        className="btn-primary mt-8"
      >
        <ArrowLeft size={16} />
        Back to Projects
      </Link>

    </main>
  );
}
