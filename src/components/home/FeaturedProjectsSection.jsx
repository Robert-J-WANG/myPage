import { MoveRight } from "lucide-react";
import { Link } from "react-router";

import ProjectCard from "@/components/projects/ProjectCard";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import { featuredProjects } from "@/data/projects";

export default function FeaturedProjectsSection() {
  return (
    <section
      id="projects"
      className="w-full max-w-6xl scroll-mt-16 px-6 pt-6 pb-12 sm:px-8 sm:pt-8 sm:pb-16"
    >
      <header className="max-w-4xl">
        <SectionEyebrow>Featured projects</SectionEyebrow>
        <h2 className="mt-3 text-subheading font-bold text-content">
          Selected projects built around practical products and clear user
          experiences.
        </h2>
        <p className="mt-2 text-sm leading-6 text-content">
          A selection of full-stack and frontend projects spanning responsive
          interfaces, application workflows, and modern delivery.
        </p>
      </header>

      <div className="mt-6 grid grid-cols-1 gap-6 min-[68rem]:grid-cols-[repeat(2,480px)] min-[68rem]:justify-center min-[68rem]:gap-10">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <div className="mt-10 flex items-center justify-end gap-4">
        <span
          aria-hidden="true"
          className="h-px max-w-2xl flex-1 bg-gradient-to-l from-eyebrow/60 to-transparent"
        />
        <Link
          to="/projects"
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 px-2 text-sm font-bold uppercase tracking-[0.18em] text-accent transition-colors hover:text-eyebrow"
        >
          View more projects
          <MoveRight aria-hidden="true" className="size-6" />
        </Link>
      </div>
    </section>
  );
}
