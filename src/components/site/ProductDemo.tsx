export function ProductDemo() {
  return (
    <figure className="overflow-hidden rounded-[6px] border border-linen/15 bg-ink/70 text-linen shadow-[0_60px_120px_-40px_rgba(0,0,0,.6)]">
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-b border-linen/10 px-5 py-3">
        <span className="text-xs text-linen/70">Auradeck · Practice workspace</span>
        <span className="rounded-full border border-butter/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-butter">
          Screenshot preview · nothing is saved
        </span>
      </figcaption>
      <img
        src="/images/practice-workspace-dashboard.png"
        alt="Auradeck practice dashboard preview showing clients, sessions, invoices, and reminders."
        loading="lazy"
        decoding="async"
        className="block h-auto w-full"
      />
    </figure>
  );
}
