
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  projects,
  getProject,
} from "@/data/projects";

import ProjectCaseStudy from "@/components/projects/ProjectCaseStudy";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  return {
    title: project
      ? `${project.title} — Technical Overview`
      : "Project Not Found",

    description: project?.overview,
  };
}

export default async function ProjectDetailsPage({
  params,
}: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return <ProjectCaseStudy project={project} />;
}
