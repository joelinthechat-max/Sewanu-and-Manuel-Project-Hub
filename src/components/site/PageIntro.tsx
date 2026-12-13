import type { ReactNode } from "react";

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-16 sm:px-8 sm:pt-20">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight tracking-tight sm:text-5xl">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-lg text-muted-foreground">{children}</div>}
      </div>
    </section>
  );
}

export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <span className="rounded border border-dashed border-primary/40 bg-accent px-1.5 py-0.5 font-mono text-xs text-accent-foreground">
      [Placeholder: {children}]
    </span>
  );
}

const siteUrl = (import.meta.env.VITE_SITE_URL || "https://sewanuxmanuel.whatiwant.com").replace(/\/+$/, "");

export const meta = (title: string, description: string, path = "/") => {
  const canonicalUrl = new URL(path, siteUrl).toString();

  return [
    { title },
    { name: "description", content: description },
    { name: "robots", content: "index, follow, max-image-preview:large" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: canonicalUrl },
    { name: "twitter:card", content: "summary" },
  ];
};

export const canonicalLink = (path = "/") => [
  { rel: "canonical", href: new URL(path, siteUrl).toString() },
];
