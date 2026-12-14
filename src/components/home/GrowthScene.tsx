import { Link } from "@tanstack/react-router";
import { images } from "@/lib/images";
import { useScrollProgress } from "@/lib/motion";
import { MaskedLines } from "@/components/site/Reveal";

const items = [
  {
    n: "Clinical supervision",
    image: images.clinicalSupervision,
    d: "Individual and group supervision opportunities, where available.",
    to: "/clinical-supervision",
  },
  {
    n: "Cross-cultural learning",
    image: images.crossCulturalLearning,
    d: "Professional exchange across contexts, traditions and cultures.",
    to: undefined,
  },
] as const;

export function GrowthScene() {
  const { ref, progress } = useScrollProgress<HTMLElement>();
  return (
    <section ref={ref} className="relative h-[220vh] text-ink" aria-labelledby="grow">
      <div
        className="sticky top-0 h-[100svh] overflow-hidden grain"
        style={{
          background: `linear-gradient(180deg, color-mix(in oklab, var(--dusty) ${60 - progress * 50}%, var(--linen)) 0%, var(--butter) 75%, color-mix(in oklab, var(--butter) 70%, var(--clay)) 100%)`,
        }}
      >
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 flex h-full items-end justify-center gap-[1.5vw] px-[6vw]"
        >
          {Array.from({ length: 9 }, (_, i) => {
            const h = 8 + i * 7 * Math.min(1, progress * 1.6);
            return (
              <span
                key={i}
                className="block flex-1 bg-linen/40 backdrop-blur-sm transition-[height] duration-300"
                style={{
                  height: `${h}%`,
                  borderTop: "1px solid color-mix(in oklab, var(--linen) 80%, transparent)",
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
            opacity: 0.6 + progress * 0.4,
            transform: `translate(-50%, ${(1 - progress) * 20}vh)`,
          }}
        />
        <div className="relative mx-auto flex h-full max-w-[1600px] flex-col justify-between px-5 pb-12 pt-28 sm:px-10">
          <div>
            <MaskedLines
              lines={["Room to grow."]}
              className="font-display text-[clamp(3.4rem,10vw,10rem)]"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {items.map((it, i) => {
              const card = {
                className: "group border-t border-ink/30 bg-linen/30 p-5 backdrop-blur-md transition hover:bg-linen/60",
                style: {
                  transform: `translateY(${Math.max(0, 60 - progress * 140 + i * 20)}px)`,
                  opacity: Math.min(1, progress * 2.4 - i * 0.2),
                },
              };
              const body = (
                <>
                  <img
                    src={it.image}
                    alt=""
                    loading="lazy"
                    className="float-right ml-3 size-16 object-cover md:float-none md:-mx-5 md:-mt-5 md:mb-4 md:ml-[-1.25rem] md:h-[18svh] md:w-[calc(100%+2.5rem)] md:max-w-none"
                  />
                  <p className="font-display text-3xl">{it.n}</p>
                  <p className="mt-2 text-sm text-ink/70">{it.d}</p>
                  {it.to && (
                    <span className="mt-4 inline-block text-xs transition group-hover:translate-x-1">
                      Learn more →
                    </span>
                  )}
                </>
              );
              return it.to ? (
                <Link key={it.n} to={it.to} {...card}>
                  {body}
                </Link>
              ) : (
                <div key={it.n} {...card}>
                  {body}
                </div>
              );
            })}
          </div>
          <p className="text-xs tracking-wide text-ink/60">
            On the horizon: <span className="italic">Auradeck Campus</span> — something we're
            quietly considering for the future.
          </p>
        </div>
      </div>
    </section>
  );
}
