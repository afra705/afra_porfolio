import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import ProjectDetailsView from "@/components/ProjectDetailsView";
import { findProject, projects } from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams(): Array<{ slug: string }> {
  return projects.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);

  if (!project) {
    return { title: "Project not found — Afra Anjum" };
  }

  return {
    title: `${project.name} — Afra Anjum`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = findProject(slug);

  if (!project) notFound();
  if (project.id !== slug) redirect(`/projects/${project.id}`);

  return <ProjectDetailsView project={project} />;
}
