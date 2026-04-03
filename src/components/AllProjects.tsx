"use client";

import { Project } from "@/lib/types";
import ProjectCard from "./ProjectCard";
import ScrollReveal from "./ScrollReveal";

interface AllProjectsProps {
  projects: Project[];
}

export default function AllProjects({ projects }: AllProjectsProps) {
  return (
    <section id="projects" className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-secondary text-xs tracking-[0.35em] uppercase font-medium">
              Portfolio
            </span>
            <h2
              className="heading-lg text-dark mt-3"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              All <span className="text-secondary">Projects</span>
            </h2>
            <p className="text-dark/40 mt-4 max-w-2xl mx-auto font-light">
              Explore our complete collection of residential masterpieces, each
              designed to offer an extraordinary lifestyle.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {projects.map((project, i) => (
            <ProjectCard key={project._id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
