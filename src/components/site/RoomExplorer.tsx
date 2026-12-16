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

/** Five rooms of House of Therapists — each a distinct entrance; one is highlighted when selected. */
export function RoomExplorer() {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div
        role="tablist"
        aria-label="Rooms of the House"
        className="grid grid-cols-5 items-end gap-2 sm:gap-5"
      >
        {circles.map((r, i) => (
          <button
            key={r.id}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className="group flex flex-col items-center gap-3 text-left"
          >
            <span
              className={cn(
                "relative block w-full overflow-hidden transition-all duration-700 grain",
                i === active
                  ? "h-44 sm:h-72"
                  : "h-28 sm:h-52 opacity-70 group-hover:opacity-100 group-hover:h-32 sm:group-hover:h-60",
              )}
              style={{
                background: r.tone,
                clipPath: r.shape === "round" ? undefined : clip[r.shape],
                borderRadius: r.shape === "round" ? "999px" : undefined,
              }}
            >
              <span
                className="absolute inset-x-[22%] bottom-0 top-[30%] transition-all duration-700 group-hover:top-[24%]"
                style={{
                  background: "color-mix(in oklab, var(--ink) 30%, transparent)",
                  clipPath: r.shape === "round" ? "inset(0 round 999px 999px 0 0)" : clip[r.shape],
                }}
              />
              <span
                aria-hidden
                className="absolute left-1/2 top-[62%] h-16 w-10 -translate-x-1/2 rounded-full blur-2xl transition-opacity duration-700"
                style={{ background: "var(--butter)", opacity: i === active ? 0.9 : 0 }}
              />
            </span>
            <span
              className={cn(
                "hidden text-center text-xs sm:block",
                i === active ? "font-semibold" : "opacity-60",
              )}
            >
              {r.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
