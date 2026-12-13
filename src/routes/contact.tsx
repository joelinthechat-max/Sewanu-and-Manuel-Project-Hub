import { createFileRoute, Link } from "@tanstack/react-router";
import { site } from "@/data/site";
import { canonicalLink, meta, PageIntro } from "@/components/site/PageIntro";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: meta("Contact — Sewanu and Manuel Project Hub", "Get in touch with Sewanu and Manuel about their technology projects."), links: canonicalLink("/contact") }),
  component: Contact,
});

function GmailMark() {
  return (
    <svg viewBox="0 0 48 36" role="img" aria-label="Gmail" className="h-10 w-12" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 34V7.5C4 4.46 7.5 2.8 9.83 4.75L24 16.5 38.17 4.75C40.5 2.8 44 4.46 44 7.5V34h-8V13.2L24 23.1 12 13.2V34H4Z" fill="#EA4335"/>
      <path d="M4 8.1c0-3.1 3.55-4.8 5.94-2.83L12 7v27H4V8.1Z" fill="#4285F4"/>
      <path d="M36 7l2.06-1.73C40.45 3.3 44 5 44 8.1V34h-8V7Z" fill="#34A853"/>
      <path d="M4 8.1c0-3.1 3.55-4.8 5.94-2.83L24 16.5l14.06-11.23C40.45 3.3 44 5 44 8.1v1.1L24 25 4 9.2v-1.1Z" fill="#C5221F"/>
    </svg>
  );
}

function Contact() {
  const email = site.contactEmail;
  return (
    <>
      <PageIntro eyebrow="Contact" title="Let's talk about what you're building.">
        Questions about a project, feedback, or an idea for collaboration are all welcome.
      </PageIntro>
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="max-w-xl rounded-2xl border border-border bg-surface p-8 shadow-soft">
          <div className="flex size-16 items-center justify-center rounded-2xl bg-muted">
            <GmailMark />
          </div>
          {email ? (
            <>
              <h2 className="mt-5 text-xl font-semibold">Email us</h2>
              <p className="mt-2 text-muted-foreground">Use Gmail to send us a message. We'd be glad to hear from you.</p>
              <a
                href={`mailto:${email}`}
                aria-label="Send an email using Gmail"
                title="Send an email"
                className="mt-6 inline-flex size-14 items-center justify-center rounded-xl border border-border bg-background transition hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <GmailMark />
              </a>
              <p className="mt-3 text-xs text-muted-foreground">Select the Gmail icon to compose an email.</p>
            </>
          ) : (
            <>
              <h2 className="mt-5 text-xl font-semibold">Contact details coming soon</h2>
              <p className="mt-2 text-muted-foreground">A contact address hasn't been published yet. Please check back soon.</p>
            </>
          )}
        </div>
        <Link to="/projects" className="mt-10 inline-block font-medium text-primary hover:underline">Browse projects →</Link>
      </section>
    </>
  );
}