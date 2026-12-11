import type { Category } from "@/data/projects";

/** Abstract, CSS-only visual used instead of screenshots. */
const patterns: Record<Category, string> = {
  Education: "[background-image:repeating-linear-gradient(0deg,var(--color-border)_0_1px,transparent_1px_14px)]",
  Productivity: "[background-image:radial-gradient(var(--color-border)_1.5px,transparent_1.5px)] [background-size:14px_14px]",
  Communication: "[background-image:repeating-linear-gradient(45deg,var(--color-border)_0_1px,transparent_1px_12px)]",
  "AI & Infrastructure": "grid-paper [background-size:18px_18px]",
  "Hardware & Experiments": "[background-image:repeating-linear-gradient(90deg,var(--color-border)_0_1px,transparent_1px_10px)]",
};

export function ProjectMark({ name, category, size = "md" }: { name: string; category: Category; size?: "md" | "lg" }) {
  const initials = name.replace(/[^A-Za-z0-9 ]/g, "").split(" ").filter(Boolean).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div aria-hidden="true" className={`relative overflow-hidden rounded-lg border border-border bg-muted ${patterns[category]} ${size === "lg" ? "aspect-[16/7]" : "aspect-[16/9]"}`}>
      <div className="absolute -right-6 -bottom-8 size-32 rounded-full bg-accent" />
      <div className="absolute right-10 bottom-6 size-10 rounded-md border border-primary/30 bg-surface" />
      <span className={`absolute left-5 top-4 font-serif text-foreground/90 ${size === "lg" ? "text-7xl" : "text-5xl"}`}>{initials}</span>
      <span className="absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{category}</span>
    </div>
  );
}