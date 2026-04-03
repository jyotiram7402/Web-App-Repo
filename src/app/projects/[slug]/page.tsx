import { Metadata } from "next";
import { notFound } from "next/navigation";
import { client, projectBySlugQuery, projectsQuery } from "@/lib/sanity";
import { Project } from "@/lib/types";
import { demoProjects } from "@/lib/demo-data";
import ProjectDetailClient from "./ProjectDetailClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getProject(slug: string): Promise<Project | null> {
  try {
    const project = await client.fetch<Project>(projectBySlugQuery, { slug });
    if (project) return project;
    return demoProjects.find((p) => p.slug.current === slug) || null;
  } catch {
    return demoProjects.find((p) => p.slug.current === slug) || null;
  }
}

export async function generateStaticParams() {
  try {
    const projects = await client.fetch<Project[]>(projectsQuery);
    if (projects.length > 0) {
      return projects.map((p) => ({ slug: p.slug.current }));
    }
  } catch {
    // fallback
  }
  return demoProjects.map((p) => ({ slug: p.slug.current }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} | Prestige Estates`,
    description: project.description?.slice(0, 160),
    openGraph: {
      title: `${project.title} | Prestige Estates`,
      description: project.description?.slice(0, 160),
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  return <ProjectDetailClient project={project} />;
}
