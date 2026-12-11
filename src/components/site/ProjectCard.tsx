import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectMark } from "./ProjectMark";
import { StatusBadge } from "./StatusBadge";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex flex-col rounded-xl border border-border bg-surface p-4 shadow-soft transition hover:-translate-y-0.5 hover:border-primary/40">
      <ProjectMark name={project.name} category={project.category} />
      <div className="mt-5 flex flex-1 flex-col px-1 pb-1">
        <StatusBadge project={project} />
        <h3 className="mt-3 text-lg font-semibold tracking-tight">
          <Link to="/projects/$slug" params={{ slug: project.slug }} className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none group-has-[:focus-visible]:underline">
            {project.name}
          </Link>
        </h3>
        <p className="mt-1.5 flex-1 text-sm text-muted-foreground">{project.tagline}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <ul className="flex min-w-0 flex-wrap gap-1.5" aria-label="Technology">
            {project.stack.slice(0, 3).map((t) => (
              <li key={t} className="rounded bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground">{t}</li>
            ))}
          </ul>
          <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground transition group-hover:text-primary" />
        </div>
      </div>
    </article>
  );
}