import { Link } from "@tanstack/react-router";
import { useScrollProgress } from "@/lib/motion";
import { MaskedLines } from "@/components/site/Reveal";

const items = [
  {
    n: "Clinical supervision",
    d: "Individual and group supervision opportunities, where available.",
    hash: "supervision",
  },
  {
    n: "Workshops & training",
    d: "Practical, clinically grounded learning throughout your career.",
    hash: "workshops",
  },
  {
    n: "Cross-cultural learning",
    d: "Professional exchange across contexts, traditions and cultures.",
    hash: "cross-cultural",
  },
] as const;

const BAR_COLORS = [
  "var(--brand-sage)",
  "var(--brand-dusty-blue)",
  "var(--brand-lilac)",
  "var(--brand-rose)",
  "var(--brand-butter)",
  "var(--brand-apricot)",
  "var(--brand-sage)",
  "var(--brand-lilac)",
  "var(--brand-butter)",
];

/* The "trade line": a rising chart line that follows the tops of the bars, drawn as you scroll. */
const BAR_COUNT = 9;
const BAR_GAP = 1.5; // vw, same as the gap-[1.5vw] on the bars
const BAR_PAD = 6; // vw, same as px-[6vw]
const BAR_W = (100 - BAR_PAD * 2 - BAR_GAP * (BAR_COUNT - 1)) / BAR_COUNT;
const WOBBLE = [0, 2.5, -1.5, 3, -2, 2, -1, 2.5, 0]; // small dips, so it reads like a real chart and not a ruler line
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export function GrowthScene() {
  const { ref, progress } = useScrollProgress<HTMLElement>();
  const grown = Math.min(1, progress * 1.6);
  const pts = Array.from({ length: BAR_COUNT }, (_, i) => ({
    x: BAR_PAD + i * (BAR_W + BAR_GAP) + BAR_W / 2,
    y: 100 - (8 + i * 7 * grown) - 4 - WOBBLE[i]!, // a little above each bar top
  }));
  const first = pts[0]!;
  const last = pts[BAR_COUNT - 1]!;
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ");
  const area = `${line} L${last.x.toFixed(2)} 100 L${first.x.toFixed(2)} 100 Z`;
  const draw = clamp01((progress - 0.05) / 0.6);
  const revealX = first.x + (last.x - first.x) * draw;
  const tipY = (() => {
    for (let i = 0; i < BAR_COUNT - 1; i++) {
      const a = pts[i]!;
      const b = pts[i + 1]!;
      if (revealX >= a.x && revealX <= b.x) return a.y + (b.y - a.y) * ((revealX - a.x) / (b.x - a.x));
    }
    return last.y;
  })();
  return (
    <section ref={ref} className="relative h-[220vh] text-ink" aria-labelledby="grow">
      <div
        className="sticky top-0 h-[100svh] overflow-hidden"
        style={{
          // Starts and ends on the page colour, so there is no line where the next section begins.
          background: `linear-gradient(180deg, var(--linen) 0%, color-mix(in oklab, var(--grow, var(--sage)) 45%, var(--linen)) 55%, var(--linen) 100%)`,
        }}
      >
        <div
          aria-hidden
          className="growth-bars absolute inset-x-0 bottom-0 flex h-full items-end justify-center gap-[1.5vw] px-[6vw]"
        >
          {Array.from({ length: 9 }, (_, i) => {
            // Each bar has its full height and grows with a GPU transform (scaleY), not by changing its height.
            const full = 8 + i * 7;
            const h = 8 + i * 7 * grown;
            return (
              <span
                key={i}
                className="block flex-1 will-change-transform"
                style={{
                  height: `${full}%`,
                  transform: `scaleY(${(h / full).toFixed(4)})`,
                  transformOrigin: "50% 100%",
                  background: `linear-gradient(180deg, color-mix(in oklab, ${BAR_COLORS[i % BAR_COLORS.length]} 88%, transparent) 0%, color-mix(in oklab, ${BAR_COLORS[i % BAR_COLORS.length]} 35%, transparent) 100%)`,
                  borderTop: "2px solid color-mix(in oklab, var(--brand-cream) 70%, transparent)",
                  borderRadius: "10px 10px 0 0",
                }}
              />
            );
          })}
        </div>
        <div aria-hidden className="growth-trend">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="gt-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--brand-butter)" stopOpacity="0.28" />
                <stop offset="100%" stopColor="var(--brand-butter)" stopOpacity="0" />
              </linearGradient>
              <clipPath id="gt-clip">
                <rect x="0" y="0" width={revealX.toFixed(2)} height="100" />
              </clipPath>
            </defs>
            {[25, 50, 75].map((y) => (
              <line key={y} x1="0" x2="100" y1={y} y2={y} strokeDasharray="3 7" vectorEffect="non-scaling-stroke" />
            ))}
            <g clipPath="url(#gt-clip)">
              <path d={area} fill="url(#gt-area)" />
              <path d={line} className="gt-line" vectorEffect="non-scaling-stroke" />
            </g>
          </svg>
          {pts.map((p, i) => (
            <span
              key={i}
              className="growth-dot"
              style={{ left: `${p.x}%`, top: `${p.y}%`, opacity: revealX >= p.x - 0.2 ? 1 : 0 }}
            />
          ))}
          <span
            className="growth-tip"
            style={{ left: `${revealX}%`, top: `${tipY}%`, opacity: draw > 0.01 ? 1 : 0 }}
          />
          <span className="growth-chip" style={{ left: `${last.x}%`, top: `${last.y}%`, opacity: draw > 0.97 ? 1 : 0 }}>
            Your growth ↗
          </span>
        </div>
        <div
          aria-hidden
          className="absolute left-1/2 top-[12%] h-[40vmin] w-[40vmin] -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background: "var(--butter)",
            opacity: 0.45 + progress * 0.25,
            transform: `translate(-50%, ${(1 - progress) * 20}vh)`,
          }}
        />
        <div className="relative mx-auto flex h-full max-w-[1600px] flex-col justify-between px-5 pb-6 pt-24 sm:px-10 sm:pb-12 sm:pt-28">
          <div>
            <p className="eyebrow mb-3 sm:mb-6">Door 03 · Growth · Professional Development</p>
            <MaskedLines
              lines={["Room to grow."]}
              className="font-display text-[clamp(2.8rem,10vw,10rem)]"
            />
          </div>
          <div className="grid gap-2 sm:gap-4 md:grid-cols-3">
            {items.map((it, i) => (
              <Link
                key={it.n}
                to="/clinical-supervision"
                {...(it.hash ? { hash: it.hash } : {})}
                className="group border-t border-ink/25 bg-[color:var(--brand-cream)]/[.1] p-3 sm:p-5 transition-colors hover:bg-[color:var(--brand-cream)]/[.16]"
                style={{
                  transform: `translateY(${Math.max(0, 60 - progress * 140 + i * 20)}px)`,
                  opacity: Math.min(1, progress * 2.4 - i * 0.2),
                }}
              >
                <p className="font-display text-2xl sm:text-3xl">{it.n}</p>
                <p className="mt-1 text-sm leading-snug text-ink/70 sm:mt-2">{it.d}</p>
                <span className="mt-2 inline-block text-xs sm:mt-4 transition group-hover:translate-x-1">
                  Learn more →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
