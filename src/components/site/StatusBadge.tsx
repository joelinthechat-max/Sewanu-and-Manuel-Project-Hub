import type { Project } from "@/data/projects";

const tone: Record<Project["status"], string> = {
  "In development": "text-status-dev",
  Experimental: "text-status-exp",
  Concept: "text-status-concept",
  Exploring: "text-status-explore",
};

export function StatusBadge({ project }: { project: Pick<Project, "status" | "statusNote"> }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border border-current/25 bg-surface px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider ${tone[project.status]}`}>
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {project.status}
      {project.statusNote && <span className="text-muted-foreground">· {project.statusNote}</span>}
    </span>
  );
}