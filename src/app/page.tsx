import { client, featuredProjectsQuery, projectsQuery } from "@/lib/sanity";
import { Project } from "@/lib/types";
import { demoProjects } from "@/lib/demo-data";
import HeroSection from "@/components/HeroSection";
import ProjectSlider from "@/components/ProjectSlider";
import HighlightSection from "@/components/HighlightSection";
import BenefitsSection from "@/components/BenefitsSection";
import AllProjects from "@/components/AllProjects";
import EnquiryForm from "@/components/EnquiryForm";

async function getProjects(): Promise<{
  featured: Project[];
  all: Project[];
}> {
  try {
    const [featured, all] = await Promise.all([
      client.fetch<Project[]>(featuredProjectsQuery),
      client.fetch<Project[]>(projectsQuery),
    ]);
    if (all.length > 0) {
      return { featured: featured.length > 0 ? featured : all.slice(0, 6), all };
    }
    return { featured: demoProjects.slice(0, 4), all: demoProjects };
  } catch {
    // Fallback to demo data if Sanity is not configured
    return { featured: demoProjects.slice(0, 4), all: demoProjects };
  }
}

export default async function HomePage() {
  const { featured, all } = await getProjects();

  return (
    <>
      <HeroSection />
      <ProjectSlider projects={featured} />
      <HighlightSection />
      <BenefitsSection />
      <AllProjects projects={all} />
      <EnquiryForm />
    </>
  );
}
