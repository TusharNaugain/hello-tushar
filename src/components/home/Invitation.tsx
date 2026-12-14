import { Link } from "@tanstack/react-router";
import { images } from "@/lib/images";
import { useScrollProgress } from "@/lib/motion";

export function Invitation() {
  const { ref, progress } = useScrollProgress<HTMLElement>();
  const p = Math.min(1, progress * 1.4);
  const x = 36 - p * 36; // % inset sides
  const y = 18 - p * 18;
  return (
    <section ref={ref} className="relative h-[220vh] bg-ink text-linen" aria-labelledby="invite">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0" style={{ clipPath: `inset(${y}% ${x}% 0% ${x}% round ${(1 - p) * 400}px ${(1 - p) * 400}px 0 0)` }}>
          <img src={images.closingInvitation} alt="A person in white running across windswept grass under a deep blue sky" loading="lazy" className="h-full w-full object-cover object-[center_45%]" style={{ transform: `scale(${1.25 - p * 0.25})` }} />
          <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/10 to-transparent" />
        </div>
        <div className="relative mx-auto flex h-full max-w-[1600px] flex-col items-center justify-end px-5 pb-16 text-center sm:px-10" style={{ opacity: Math.max(0, (progress - 0.45) * 3) }}>
          <h2 id="invite" className="font-display text-[clamp(2.6rem,7vw,7rem)]">
            There is more to your work.
            <br />
            <span className="italic text-butter">There should be more for you, too.</span>
          </h2>
          <p className="mt-6 text-lg">Welcome to Auradeck.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/beta-access" className="rounded-full bg-linen px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-butter">Request beta access</Link>
            <Link to="/house-of-therapists" className="glass rounded-full px-7 py-3.5 text-sm font-semibold">Join House of Therapists</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
