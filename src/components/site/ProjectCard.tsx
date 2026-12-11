import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { StatusBadge } from "./StatusBadge";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-soft transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
      <div className="relative aspect-[16/9] overflow-hidden bg-muted">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
        <span className="absolute bottom-3 left-4 rounded-full border border-white/25 bg-black/35 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-sm">
          {project.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <StatusBadge project={project} />
        <h3 className="mt-3 text-xl font-semibold tracking-tight">
          <Link to="/projects/$slug" params={{ slug: project.slug }} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none group-has-[:focus-visible]:underline">
            {project.name}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{project.tagline}</p>
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
          <ul className="flex min-w-0 flex-wrap gap-1.5" aria-label="Technology">
            {project.stack.slice(0, 3).map((t) => (
              <li key={t} className="rounded-full bg-muted px-2.5 py-1 font-mono text-[10px] text-muted-foreground">{t}</li>
            ))}
          </ul>
          <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
        </div>
      </div>
    </article>
  );
}