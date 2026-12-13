import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { AlertTriangle, ArrowLeft, Check } from "lucide-react";
import { getProject } from "@/data/projects";
import { StatusBadge } from "@/components/site/StatusBadge";
import { canonicalLink, meta } from "@/components/site/PageIntro";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? meta(`${loaderData.project.name} — Sewanu and Manuel Project Hub`, loaderData.project.tagline, `/projects/${loaderData.project.slug}`)
      : [{ title: "Project not found" }, { name: "robots", content: "noindex" }],\n    links: loaderData ? canonicalLink(`/projects/${loaderData.project.slug}`) : [],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <h1 className="font-serif text-4xl">Project not found</h1>
      <Link to="/projects" className="mt-6 inline-block text-primary hover:underline">← Back to projects</Link>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <h1 className="font-serif text-4xl">This project didn't load</h1>
      <Link to="/projects" className="mt-6 inline-block text-primary hover:underline">← Back to projects</Link>
    </div>
  ),
  component: ProjectDetail,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-border py-8 md:grid-cols-[200px_1fr] md:gap-10">
      <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{title}</h2>
      <div className="text-base leading-relaxed">{children}</div>
    </section>
  );
}

function ProjectDetail() {
  const { project: p } = Route.useLoaderData();
  return (
    <article className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft aria-hidden="true" className="size-4" /> All projects
      </Link>
      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge project={p} />
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{p.category}</span>
        </div>
        <h1 className="mt-4 font-serif text-5xl tracking-tight sm:text-6xl">{p.name}</h1>
        <p className="mt-4 max-w-2xl text-xl text-muted-foreground">{p.tagline}</p>
      </header>

      <figure className="mt-10 overflow-hidden rounded-2xl border border-border bg-muted shadow-soft">
        <img src={p.image} alt={p.imageAlt} loading="eager" decoding="async" className="aspect-[16/7] w-full object-cover" />
        <figcaption className="border-t border-border bg-surface px-4 py-3 text-xs text-muted-foreground">{p.imageAlt}</figcaption>
      </figure>

      {p.notes && p.notes.length > 0 && (
        <aside aria-label="Project notes" className="mt-10 flex gap-3 rounded-lg border border-status-concept/30 bg-muted p-4 text-sm">
          <AlertTriangle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-status-concept" />
          <ul className="space-y-1">{p.notes.map((n) => <li key={n}>{n}</li>)}</ul>
        </aside>
      )}

      <div className="mt-10">
        <Section title="Overview"><p>{p.overview}</p></Section>
        <Section title="Problem"><p>{p.problem}</p></Section>
        <Section title="Solution"><p>{p.solution}</p></Section>
        <Section title="Key capabilities">
          <ul className="grid gap-2 sm:grid-cols-2">
            {p.capabilities.map((c) => (
              <li key={c} className="flex gap-2"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />{c}</li>
            ))}
          </ul>
        </Section>
        <Section title="Technology">
          <ul className="flex flex-wrap gap-2">
            {p.stack.map((t) => <li key={t} className="rounded-md border border-border bg-surface px-3 py-1 font-mono text-sm">{t}</li>)}
          </ul>
        </Section>
        <Section title="Status"><StatusBadge project={p} /></Section>
        <Section title="Links">
          <ul className="flex flex-wrap gap-3">
            {p.links.map((l) =>
              l.href ? (
                <li key={l.label}><a href={l.href} target="_blank" rel="noreferrer" className="text-primary hover:underline">{l.label} ↗</a></li>
              ) : (
                <li key={l.label} className="rounded-md border border-dashed border-border px-3 py-1.5 text-sm text-muted-foreground">
                  {l.label} <span className="font-mono text-xs">— not yet available</span>
                </li>
              ),
            )}
          </ul>
        </Section>
      </div>
    </article>
  );
}