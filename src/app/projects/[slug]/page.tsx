
import type { Metadata } from "next";

import { notFound } from "next/navigation";

import {
  projects,
  getProject,
} from "@/data/projects";

import ProjectDetails from "@/components/projects/ProjectDetails";

interface ProjectPageProps {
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
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;

  const project = getProject(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,

    description: project.description,

    openGraph: {
      title: `${project.title} | Ravindra Singh`,
      description: project.description,
      type: "article",
    },
  };
}

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetails project={project} />;
}
