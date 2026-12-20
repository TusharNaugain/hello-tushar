import { Link } from "@tanstack/react-router";
import { useScrollProgress } from "@/lib/motion";
import { MaskedLines } from "@/components/site/Reveal";

const items = [
  {
    n: "Clinical supervision",
    d: "Individual and group supervision opportunities, where available.",
    hash: undefined,
  },
  {
    n: "Workshops & training",
    d: "Practical, clinically grounded learning throughout your career.",
    hash: "workshops",
  },
  {
    n: "Cross-cultural learning",
    d: "Professional exchange across contexts, traditions and cultures.",
    hash: "workshops",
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

export function GrowthScene() {
  const { ref, progress } = useScrollProgress<HTMLElement>();
  return (
    <section ref={ref} className="relative h-[220vh] text-ink" aria-labelledby="grow">
      <div
        className="sticky top-0 h-[100svh] overflow-hidden grain"
        style={{
          background: `linear-gradient(180deg, var(--linen) 0%, color-mix(in oklab, var(--grow, var(--sage)) ${35 + progress * 45}%, var(--linen)) 70%, var(--grow, var(--sage)) 100%)`,
        }}
      >
        <div
          aria-hidden
          className="growth-bars absolute inset-x-0 bottom-0 flex h-full items-end justify-center gap-[1.5vw] px-[6vw]"
        >
          {Array.from({ length: 9 }, (_, i) => {
            const h = 8 + i * 7 * Math.min(1, progress * 1.6);
            return (
              <span
                key={i}
                className="block flex-1 transition-[height] duration-300"
                style={{
                  height: `${h}%`,
                  background: `linear-gradient(180deg, color-mix(in oklab, ${BAR_COLORS[i % BAR_COLORS.length]} 88%, transparent) 0%, color-mix(in oklab, ${BAR_COLORS[i % BAR_COLORS.length]} 35%, transparent) 100%)`,
                  borderTop: "2px solid color-mix(in oklab, var(--brand-cream) 70%, transparent)",
                  borderRadius: "10px 10px 0 0",
                }}
              />
            );
          })}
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
                className="group border-t border-ink/25 bg-[color:var(--brand-cream)]/[.07] p-3 backdrop-blur-md sm:p-5 transition hover:bg-[color:var(--brand-cream)]/[.14]"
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
