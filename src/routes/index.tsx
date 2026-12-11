import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { ProjectCard } from "@/components/site/ProjectCard";
import { meta } from "@/components/site/PageIntro";
import { buttonVariants } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({ meta: meta(site.name, site.description) }),
  component: Index,
});

function Index() {
  const featured = projects.filter((p) => p.featured);
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="grid-paper absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top_right,black_10%,transparent_65%)]" />
        <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-20 sm:px-8 sm:pb-28 sm:pt-28">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Technology project team · {projects.length} active projects</p>
          <h1 className="mt-6 max-w-4xl font-serif text-5xl leading-[1.05] tracking-tight sm:text-7xl">
            Sewanu and Manuel <span className="text-muted-foreground">Project Hub</span>
          </h1>
          <p className="mt-6 max-w-xl text-xl text-muted-foreground">{site.tagline}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/projects" className={buttonVariants({ size: "lg" })}>
              Explore our projects <ArrowRight aria-hidden="true" />
            </Link>
            <Link to="/about" className={buttonVariants({ size: "lg", variant: "outline" })}>Meet the team</Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="featured" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">01 — Selected work</p>
            <h2 id="featured" className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">Featured projects</h2>
          </div>
          <Link to="/projects" className="text-sm font-medium text-primary hover:underline">View all projects →</Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {featured.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </section>

      <section aria-labelledby="focus" className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">02 — Focus areas</p>
          <h2 id="focus" className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">Where we work</h2>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
            {site.focusAreas.map((f, i) => (
              <li key={f.title} className="bg-surface p-6">
                <span className="font-mono text-xs text-primary">0{i + 1}</span>
                <Link to="/projects" search={{ category: f.title }} className="mt-4 block font-semibold hover:text-primary">{f.title}</Link>
                <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="about" className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">03 — About</p>
          <h2 id="about" className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">A two-person collaboration</h2>
        </div>
        <div className="space-y-4 text-lg text-muted-foreground">
          <p>Sewanu and Manuel work together on technology projects, from mobile apps and education platforms to AI infrastructure and hardware experiments.</p>
          <p>Every project here is shared openly while it is being built, with its current status stated plainly.</p>
          <Link to="/about" className="inline-block text-base font-medium text-primary hover:underline">More about the team →</Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        <div className="rounded-2xl bg-foreground px-8 py-14 text-background sm:px-14">
          <h2 className="max-w-2xl font-serif text-3xl tracking-tight sm:text-4xl">Interested in a project, or want to collaborate?</h2>
          <p className="mt-4 max-w-xl text-background/70">We're happy to hear from people interested in what we're building.</p>
          <Link to="/contact" className={`mt-8 ${buttonVariants({ size: "lg", variant: "secondary" })}`}>Get in touch</Link>
        </div>
      </section>
    </>
  );
}