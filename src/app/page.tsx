
import { existsSync } from "node:fs";
import path from "node:path";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import TechStack from "@/components/sections/TechStack";
import Projects from "@/components/sections/Projects";

export default function Home() {
  const hasPhoto = existsSync(
    path.join(
      process.cwd(),
      "public",
      "images",
      "profile.jpg"
    )
  );

  return (
    <main>

      <Hero hasPhoto={hasPhoto} />

      <About />

      <TechStack />

      <Projects />

      <footer className="container-custom border-t border-white/[0.06] py-10">

        <div className="flex flex-wrap items-center justify-between gap-4">

          <p className="text-xs text-zinc-500">
            Designed &amp; developed by Ravindra Singh.
          </p>

          <p className="font-mono text-[10px] uppercase tracking-widest text-violet-400/70">
            Build. Learn. Solve.
          </p>

        </div>

      </footer>

    </main>
  );
}
