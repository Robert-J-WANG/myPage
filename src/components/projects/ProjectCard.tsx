import { Code2, ExternalLink, Eye } from "lucide-react";
import { Link } from "react-router";

import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

const externalLinkClass =
  "inline-flex h-11 items-center gap-2 text-sm font-bold text-accent transition-colors hover:text-eyebrow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="mx-auto">
      <Link
        to={`/projects/${project.slug}`}
        aria-label={`View ${project.title} details`}
        className="group grid aspect-[4/3] w-full max-w-[480px] grid-rows-[2fr_1fr] overflow-hidden rounded-t-xl border border-border-strong bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:h-[390px] sm:w-[520px] sm:max-w-none min-[68rem]:h-[360px] min-[68rem]:w-[480px]"
      >
        <div className="relative min-h-0 overflow-hidden border-b border-border-strong bg-page">
          <img
            src={project.image}
            alt={`${project.title} interface preview`}
            className="size-full object-cover transition-[filter,opacity] duration-500 group-hover:blur group-hover:opacity-20 group-focus-visible:blur group-focus-visible:opacity-20"
            loading="lazy"
            decoding="async"
          />

          <div className="absolute top-0 z-20 flex size-full items-center justify-center rounded bg-surface transition-transform duration-500 -left-full group-hover:translate-x-full group-focus-visible:translate-x-full">
            <span className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-accent bg-control px-4 text-sm font-bold text-accent">
              <Eye aria-hidden="true" className="size-4" />
              View details
            </span>
          </div>
        </div>

        <div className="flex min-h-0 flex-col justify-center px-5 py-4">
          <h3 className="text-base font-bold text-content">{project.title}</h3>
          <p className="mt-2 min-h-12 line-clamp-2 text-sm leading-6 text-content">
            {project.summary}
          </p>
        </div>
      </Link>

      <div className="flex gap-6 border border-t-0 border-border-strong bg-surface px-5 py-1">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className={externalLinkClass}
        >
          {project.details ? "Live site" : "Live demo"}
          <ExternalLink aria-hidden="true" className="size-4" />
        </a>

        {project.repositoryUrl && (
          <a
            href={project.repositoryUrl}
            target="_blank"
            rel="noreferrer"
            className={externalLinkClass}
          >
            <Code2 aria-hidden="true" className="size-4" />
            GitHub
          </a>
        )}
      </div>
    </article>
  );
}
