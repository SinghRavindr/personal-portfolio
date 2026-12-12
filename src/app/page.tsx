import type { Metadata } from "next";

import { existsSync } from "node:fs";
import path from "node:path";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import TechStack from "@/components/sections/TechStack";
import Projects from "@/components/sections/Projects";
import ProblemSolver from "@/components/sections/ProblemSolver";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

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

      <ProblemSolver />

      <Achievements />

      <Contact />

      <Footer />
    </main>
  );
}