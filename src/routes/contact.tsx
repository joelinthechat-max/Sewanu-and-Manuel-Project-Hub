import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { site } from "@/data/site";
import { meta, PageIntro } from "@/components/site/PageIntro";
import { buttonVariants } from "@/components/ui/button";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: meta("Contact — Sewanu and Manuel Project Hub", "Get in touch with Sewanu and Manuel about their technology projects.") }),
  component: Contact,
});

function Contact() {
  const email = site.contactEmail;
  return (
    <>
      <PageIntro eyebrow="Contact" title="Let's talk about what you're building.">
        Questions about a project, feedback, or an idea for collaboration are all welcome.
      </PageIntro>
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="max-w-xl rounded-xl border border-border bg-surface p-8 shadow-soft">
          <Mail aria-hidden="true" className="size-6 text-primary" />
          {email ? (
            <>
              <h2 className="mt-4 text-xl font-semibold">Email us</h2>
              <p className="mt-2 text-muted-foreground">{email}</p>
              <a href={`mailto:${email}`} className={`mt-6 ${buttonVariants()}`}>Send an email</a>
            </>
          ) : (
            <>
              <h2 className="mt-4 text-xl font-semibold">Contact details coming soon</h2>
              <p className="mt-2 text-muted-foreground">A contact address hasn't been published yet. Please check back soon.</p>
              <button type="button" disabled className={`mt-6 ${buttonVariants({ variant: "outline" })}`} aria-disabled="true">
                Email address not yet available
              </button>
            </>
          )}
        </div>
        <Link to="/projects" className="mt-10 inline-block font-medium text-primary hover:underline">Browse projects →</Link>
      </section>
    </>
  );
}