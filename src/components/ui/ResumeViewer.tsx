"use client";

import dynamic from "next/dynamic";
import { LoaderCircle } from "lucide-react";

const ResumeDocument = dynamic(
  () => import("./ResumeDocument"),
  {
    ssr: false,
    loading: () => (
      <div className="glass-panel flex min-h-96 items-center justify-center gap-3 rounded-3xl text-zinc-400">
        <LoaderCircle
          size={22}
          className="animate-spin text-violet-400"
        />
        Initializing PDF viewer...
      </div>
    ),
  }
);

export default function ResumeViewer({
  file,
}: {
  file: string;
}) {
  return <ResumeDocument file={file} />;
}