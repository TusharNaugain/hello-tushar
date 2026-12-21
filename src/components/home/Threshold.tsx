import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight } from "lucide-react";
import { images } from "@/lib/images";

const rise = (delay: number) => ({ animation: `rise 1.2s ${delay}s both cubic-bezier(.7,0,.2,1)` });

export function Threshold() {
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-wine text-linen grain lg:h-[100svh] lg:min-h-[600px]" aria-labelledby="hero-title">
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col justify-center px-5 pb-10 pt-28 sm:px-10 lg:h-full lg:px-[6vw] lg:pb-12">
        <p className="eyebrow text-butter" style={rise(0.1)}>A world built around therapists</p>
        <h1 id="hero-title" className="mt-7 font-display text-[clamp(3.2rem,6.2vw,7rem)] [&_.line-mask>span]:whitespace-nowrap">
          <span className="line-mask"><span style={rise(0.25)}>For the work</span></span>
          <span className="line-mask"><span className="italic text-butter" style={rise(0.4)}>behind the work.</span></span>
        </h1>
        <p className="mt-8 max-w-[34rem] text-base leading-relaxed text-linen/85 sm:text-lg lg:max-w-[36%]" style={rise(0.6)}>
          Auradeck gives therapists a simple workspace for running a practice, colleagues to lean on and room to keep learning.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm font-semibold sm:text-base" style={rise(0.75)}>
          <Link to="/practice-management" className="inline-flex items-center gap-4 rounded-full bg-linen px-8 py-4 text-ink transition hover:bg-butter">
            Explore Practice Management <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <a href="#three-doors" className="inline-flex items-center gap-3 py-2 transition hover:text-butter">
            Take a look around <ArrowDown aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>

      <div className="relative mt-auto h-[42svh] min-h-[260px] lg:absolute lg:bottom-0 lg:right-0 lg:top-[10%] lg:h-auto lg:w-[60%]">
        <img
          src={images.homeArches}
          alt="A cane chair and side table beside two tall arches opening onto a calm sea"
          fetchPriority="high"
          className="h-full w-full object-cover object-[30%_bottom] [mask-image:linear-gradient(to_bottom,transparent,black_18%)] lg:[mask-composite:intersect] lg:[mask-image:linear-gradient(to_right,transparent,black_20%),linear-gradient(to_bottom,transparent,black_14%)]"
        />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-ink/60 to-transparent" />
    </section>
  );
}
