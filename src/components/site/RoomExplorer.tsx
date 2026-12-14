import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { circles, type Circle } from "@/lib/content";
import { cn } from "@/lib/utils";

const clip: Record<Circle["shape"], string> = {
  arch: "inset(0 round 999px 999px 0 0)",
  slab: "inset(0)",
  round: "circle(50% at 50% 50%)",
  pointed: "polygon(50% 0, 100% 22%, 100% 100%, 0 100%, 0 22%)",
  tall: "inset(0 round 18px 18px 0 0)",
};

/** Five rooms of House of Therapists — each a distinct entrance; selecting one opens its room. */
export function RoomExplorer() {
  const [active, setActive] = useState(0);
  const c = circles[active] ?? circles[0]!;
  return (
    <div>
      <div role="tablist" aria-label="Rooms of the House" className="grid grid-cols-5 items-end gap-2 sm:gap-5">
        {circles.map((r, i) => (
          <button
            key={r.id}
            role="tab"
            aria-selected={i === active}
            aria-controls="room-panel"
            onClick={() => setActive(i)}
            className="group flex flex-col items-center gap-3 text-left"
          >
            <span
              className={cn("relative block w-full overflow-hidden transition-all duration-700 grain", i === active ? "h-44 sm:h-72" : "h-28 sm:h-52 opacity-70 group-hover:opacity-100 group-hover:h-32 sm:group-hover:h-60")}
              style={{ background: r.tone, clipPath: r.shape === "round" ? undefined : clip[r.shape], borderRadius: r.shape === "round" ? "999px" : undefined }}
            >
              <span className="absolute inset-x-[22%] bottom-0 top-[30%] transition-all duration-700 group-hover:top-[24%]" style={{ background: "color-mix(in oklab, var(--ink) 30%, transparent)", clipPath: r.shape === "round" ? "inset(0 round 999px 999px 0 0)" : clip[r.shape] }} />
              <span aria-hidden className="absolute left-1/2 top-[62%] h-16 w-10 -translate-x-1/2 rounded-full blur-2xl transition-opacity duration-700" style={{ background: "var(--butter)", opacity: i === active ? 0.9 : 0 }} />
            </span>
            <span className={cn("hidden text-center text-xs sm:block", i === active ? "font-semibold" : "opacity-60")}>{r.name}</span>
          </button>
        ))}
      </div>
      <div id="room-panel" role="tabpanel" key={c.id} className="relative mt-10 overflow-hidden p-7 sm:p-12 grain" style={{ background: c.tone, color: c.ink, animation: "rise .7s both cubic-bezier(.7,0,.2,1)" }}>
        <p className="eyebrow opacity-70">Room {String(active + 1).padStart(2, "0")} / 05</p>
        <h3 className="mt-4 font-display text-5xl sm:text-7xl">{c.name}</h3>
        <dl className="mt-10 grid gap-8 md:grid-cols-3">
          <div><dt className="eyebrow opacity-60">What it offers</dt><dd className="mt-3 text-lg">{c.offers}</dd></div>
          <div><dt className="eyebrow opacity-60">Who it's for</dt><dd className="mt-3 text-lg">{c.forWho}</dd></div>
          <div><dt className="eyebrow opacity-60">How to take part</dt><dd className="mt-3 text-lg">{c.join}</dd></div>
        </dl>
        <Link to="/beta-access" className="mt-10 inline-block rounded-full bg-ink px-6 py-3 text-sm font-semibold text-linen">Join House of Therapists</Link>
      </div>
    </div>
  );
}
