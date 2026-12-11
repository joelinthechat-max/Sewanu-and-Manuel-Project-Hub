export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`relative inline-grid size-8 shrink-0 grid-cols-2 gap-0.5 rounded-md bg-foreground p-1.5 ${className}`}>
      <span className="rounded-[2px] bg-primary" />
      <span />
      <span />
      <span className="rounded-[2px] bg-surface" />
    </span>
  );
}