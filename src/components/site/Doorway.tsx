import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePortal } from "./Portal";

export type DoorShape = "slab" | "arch" | "stepped";

const shapes: Record<DoorShape, string> = {
  slab: "polygon(0 3%, 3% 0, 97% 0, 100% 3%, 100% 97%, 97% 100%, 3% 100%, 0 97%)",
  arch: "inset(0 round 999px 999px 20px 20px)",
  stepped:
    "polygon(0 20%, 17% 20%, 17% 10%, 35% 10%, 35% 0, 65% 0, 65% 10%, 83% 10%, 83% 20%, 100% 20%, 100% 97%, 97% 100%, 3% 100%, 0 97%)",
};

/** A luminous portal. Hover/focus opens its glass leaves; activating it steps into its world. */
export function Doorway({
  to,
  image,
  shape,
  label,
  tone,
  leaf,
  className,
}: {
  to: string;
  image: string;
  shape: DoorShape;
  label: string;
  tone: string;
  leaf: string;
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const enter = usePortal();
  return (
    <a
      ref={ref}
      href={to}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        const r = ref.current?.querySelector("[data-aperture]")?.getBoundingClientRect();
        if (r) enter({ to, image, tone, rect: r });
      }}
      className={cn(
        "door group relative mx-auto block h-full w-full max-w-[25rem] outline-hidden",
        className,
      )}
      aria-label={`Enter ${label}`}
    >
      <div
        aria-hidden
        className="door-halo pointer-events-none absolute inset-x-[8%] top-[12%] aspect-square rounded-full blur-3xl"
        style={{
          background: `radial-gradient(circle, color-mix(in oklab, ${tone} 38%, transparent), transparent 70%)`,
        }}
      />
      <div
        className="door-portal relative aspect-[4/5] overflow-hidden p-[3px]"
        style={{
          clipPath: shapes[shape],
          background: `linear-gradient(145deg, color-mix(in oklab, ${tone} 88%, var(--linen)), color-mix(in oklab, ${tone} 24%, var(--ink)) 48%, color-mix(in oklab, ${tone} 70%, var(--ink)))`,
        }}
      >
        <div
          data-aperture
          className="door-aperture relative h-full w-full overflow-hidden"
          style={{ clipPath: shapes[shape] }}
        >
          <img
            src={image}
            alt=""
            loading="lazy"
            decoding="async"
            className="door-world absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-b from-ink/30 via-transparent to-ink/80" />
          <div className="door-scan pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-linen/70 shadow-[0_0_16px_var(--linen)]" />
          <div className="absolute inset-0 flex" style={{ transformStyle: "preserve-3d" }}>
            <div
              className="door-leaf left grain relative h-full w-1/2 border-r border-linen/20"
              style={{ background: leaf }}
            >
              <span className="door-handle absolute right-3 top-1/2 h-10 w-[2px] -translate-y-1/2 rounded-full bg-linen/75 sm:right-4" />
            </div>
            <div
              className="door-leaf right grain relative h-full w-1/2 border-l border-linen/20"
              style={{ background: leaf }}
            >
              <span className="door-handle absolute left-3 top-1/2 h-10 w-[2px] -translate-y-1/2 rounded-full bg-linen/75 sm:left-4" />
            </div>
          </div>
          <div className="absolute inset-x-5 bottom-5 z-20 sm:inset-x-7 sm:bottom-7">
            <div className="flex items-end justify-between gap-3">
              <p className="max-w-[16ch] font-sans text-2xl font-medium leading-tight tracking-[-0.04em] text-linen sm:text-3xl">
                {label}
              </p>
              <span className="door-enter mb-0.5 grid size-11 shrink-0 place-items-center rounded-full border border-linen/30 bg-linen/10 text-linen backdrop-blur-md">
                <ArrowUpRight aria-hidden="true" className="size-5" />
              </span>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-linen/65">
              <span className="h-px w-6 bg-butter/75" />
              Step through
            </div>
          </div>
        </div>
      </div>
    </a>
  );
}
