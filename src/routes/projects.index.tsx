import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { z } from "zod";
import { categories, filterProjects, projects } from "@/data/projects";
import { ProjectCard } from "@/components/site/ProjectCard";
import { canonicalLink, meta, PageIntro } from "@/components/site/PageIntro";

const searchSchema = z.object({
  q: z.string().optional().catch(undefined),
  category: z.string().optional().catch(undefined),
});

export const Route = createFileRoute("/projects/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: meta("Projects — Sewanu and Manuel Project Hub", "Browse and filter technology projects across education, productivity, communication, AI and hardware."),\n    links: canonicalLink("/projects"),
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const { q = "", category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const active = (categories as readonly string[]).includes(category ?? "") ? category : undefined;
  const results = filterProjects(projects, q, active);
  const chip = (on: boolean) =>
    `rounded-full border px-3.5 py-1.5 text-sm transition ${on ? "border-foreground bg-foreground text-background" : "border-border bg-surface text-muted-foreground hover:border-foreground/40 hover:text-foreground"}`;

  return (
    <>
      <PageIntro eyebrow="Portfolio" title="Projects">
        Everything we're building or exploring. Status labels show where each project stands today.
      </PageIntro>
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-5">
          <label className="relative block max-w-md">
            <span className="sr-only">Search projects</span>
            <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={q}
              placeholder="Search by name, feature or technology"
              onChange={(e) => navigate({ to: ".", search: (prev) => ({ ...prev, q: e.target.value || undefined }), replace: true })}
              className="h-11 w-full rounded-md border border-input bg-surface pl-10 pr-3 text-sm shadow-soft placeholder:text-muted-foreground"
            />
          </label>
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            <button type="button" aria-pressed={!active} className={chip(!active)} onClick={() => navigate({ to: ".", search: (prev) => ({ ...prev, category: undefined }) })}>All</button>
            {categories.map((c) => (
              <button key={c} type="button" aria-pressed={active === c} className={chip(active === c)} onClick={() => navigate({ to: ".", search: (prev) => ({ ...prev, category: c }) })}>{c}</button>
            ))}
          </div>
        </div>
        <p className="mt-8 font-mono text-xs uppercase tracking-widest text-muted-foreground" aria-live="polite">
          {results.length} {results.length === 1 ? "project" : "projects"}
        </p>
        {results.length ? (
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>
        ) : (
          <div className="mt-4 rounded-xl border border-dashed border-border p-12 text-center text-muted-foreground">
            No projects match your search.{" "}
            <button type="button" className="font-medium text-primary hover:underline" onClick={() => navigate({ to: ".", search: {} })}>Clear filters</button>
          </div>
        )}
      </section>
    </>
  );
}