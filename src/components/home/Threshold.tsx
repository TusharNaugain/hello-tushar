import { Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { images } from "@/lib/images";

export function Threshold() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0, sy = 0;
    const onMove = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
    };
    const loop = () => {
      cx += (tx - cx) * 0.05;
      cy += (ty - cy) * 0.05;
      sy = window.scrollY;
      el.style.setProperty("--mx", cx.toFixed(4));
      el.style.setProperty("--my", cy.toFixed(4));
      el.style.setProperty("--sy", String(Math.min(sy, 1200)));
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const layer = (depth: number, scroll: number) => ({
    transform: `translate3d(calc(var(--mx,0) * ${depth}px), calc(var(--my,0) * ${depth * 0.6}px + var(--sy,0) * ${scroll}px), 0)`,
  });

  return (
    <section ref={root} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-mulberry-deep text-linen grain" aria-labelledby="hero-title">
      <div className="absolute -inset-[6%]" style={layer(-30, 0.35)}>
        <img src={images.homepageHero} alt="An empty chair and small table on top of a grassy hill under a wide blue sky" fetchPriority="high" className="h-full w-full object-cover object-[center_62%] md:object-[center_66%]" />
      </div>
      {/* atmospheric haze */}
      <div className="animate-drift pointer-events-none absolute inset-0 opacity-70 mix-blend-soft-light" style={{ background: "radial-gradient(60% 40% at 30% 60%, var(--butter), transparent 70%), radial-gradient(50% 50% at 80% 20%, var(--mulberry), transparent 70%)" }} />
      <div className="pointer-events-none absolute inset-0" style={{ ...layer(50, 0.1), background: "radial-gradient(30% 25% at calc(50% + var(--mx,0) * 40%) calc(55% + var(--my,0) * 30%), color-mix(in oklab, var(--butter) 35%, transparent), transparent 70%)" }} />
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/20 to-ink/50" />

      <div className="relative mx-auto flex h-full max-w-[1600px] flex-col justify-end px-5 pb-10 pt-28 sm:px-10 sm:pb-14">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]" style={layer(12, -0.15)}>
          <h1 id="hero-title" className="font-display text-[clamp(3.6rem,9.5vw,10rem)] [&_.line-mask>span]:whitespace-nowrap">
            <span className="line-mask"><span style={{ animation: "rise 1.4s .3s both cubic-bezier(.7,0,.2,1)" }}>For the work</span></span>
            <span className="line-mask"><span className="italic text-butter" style={{ animation: "rise 1.4s .45s both cubic-bezier(.7,0,.2,1)" }}>behind the work.</span></span>
          </h1>
          <div style={{ animation: "rise 1.2s .8s both cubic-bezier(.7,0,.2,1)" }}>
            <p className="max-w-md text-base leading-relaxed text-linen/85 sm:text-lg">
              A professional world built around therapists. The technology to manage your practice, the people to grow alongside, and the possibilities to go further.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#three-doors" className="rounded-full bg-linen px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-butter">Explore Auradeck</a>
              <Link to="/beta-access" className="glass rounded-full px-7 py-3.5 text-sm font-semibold text-linen transition hover:bg-linen/20">Request beta access</Link>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute bottom-6 left-1/2 hidden h-12 w-px -translate-x-1/2 overflow-hidden bg-linen/20 md:block">
        <span className="animate-breathe block h-1/2 w-full bg-linen" />
      </div>
    </section>
  );
}
