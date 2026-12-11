import { Link } from "@tanstack/react-router";
import { site } from "@/data/site";
import { LogoMark } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <LogoMark />
            <span className="font-semibold tracking-tight">{site.name}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">{site.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/projects" className="hover:text-primary">Projects</Link></li>
            <li><Link to="/about" className="hover:text-primary">About</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Note</h2>
          <p className="mt-4 text-sm text-muted-foreground">All projects are in development, experimental or exploratory unless stated otherwise.</p>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-muted-foreground sm:px-8">© {new Date().getFullYear()} Sewanu and Manuel.</p>
      </div>
    </footer>
  );
}