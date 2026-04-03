import { MetadataRoute } from "next";
import { client, projectsQuery } from "@/lib/sanity";
import { Project } from "@/lib/types";
import { demoProjects } from "@/lib/demo-data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  let projects: Project[] = [];
  try {
    projects = await client.fetch<Project[]>(projectsQuery);
    if (!projects.length) projects = demoProjects;
  } catch {
    projects = demoProjects;
  }

  const projectUrls = projects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug.current}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    ...projectUrls,
  ];
}
