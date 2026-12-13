import { createFileRoute, Link } from "@tanstack/react-router";
import { canonicalLink, meta, PageIntro, Placeholder } from "@/components/site/PageIntro";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: meta("About — Sewanu and Manuel Project Hub", "About the collaboration between Sewanu and Manuel."), links: canonicalLink("/about") }),
  component: About,
});

const people = [{ name: "Sewanu", initial: "S" }, { name: "Manuel", initial: "M" }];

function About() {
  return (
    <>
      <PageIntro eyebrow="About" title="Two people, one shared workshop for ideas.">
        Sewanu and Manuel collaborate on technology projects, building, testing and documenting them in the open.
      </PageIntro>
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">The team</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {people.map((p) => (
            <article key={p.name} className="rounded-xl border border-border bg-surface p-6 shadow-soft">
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className="grid size-14 place-items-center rounded-lg bg-accent font-serif text-2xl text-accent-foreground">{p.initial}</span>
                <h3 className="text-xl font-semibold">{p.name}</h3>
              </div>
              <p className="mt-5 text-sm text-muted-foreground"><Placeholder>short introduction for {p.name}</Placeholder></p>
              <p className="mt-3 text-sm text-muted-foreground"><Placeholder>areas of focus within the team</Placeholder></p>
            </article>
          ))}
        </div>
      </section>
      <section className="border-t border-border bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-3">
          {[
            ["How we work", "We pick practical problems, build working versions, and refine them over time."],
            ["How we share", "Projects are shown here while they are still being built, with honest status labels."],
            ["What's next", "This page will grow as projects mature. Real links and details will be added once confirmed."],
          ].map(([t, b]) => (
            <div key={t}>
              <h2 className="font-semibold">{t}</h2>
              <p className="mt-2 text-muted-foreground">{b}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <Link to="/projects" className="font-medium text-primary hover:underline">See what we're building →</Link>
      </section>
    </>
  );
}