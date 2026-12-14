import type { ReactNode } from "react";
import { MaskedLines, Reveal } from "./Reveal";

export function PageHero({ eyebrow, lines, intro, image, position = "center", tone = "var(--ink)", children }: { eyebrow: string; lines: string[]; intro: string; image?: string; position?: string; tone?: string; children?: ReactNode }) {
  return (
    <section className="relative flex min-h-[88svh] items-end overflow-hidden text-linen grain" style={{ background: tone }}>
      {image && <img src={image} alt="" fetchPriority="high" className="animate-drift absolute inset-0 h-full w-full object-cover opacity-80 lg:left-auto lg:w-1/2 lg:[mask-image:linear-gradient(to_right,transparent,black_35%)]" style={{ objectPosition: position }} />}
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/40 to-transparent" />
      <div className="relative mx-auto w-full max-w-[1600px] px-5 pb-20 pt-40 sm:px-10">
        <p className="eyebrow text-butter">{eyebrow}</p>
        <MaskedLines as="h1" lines={lines} className="mt-6 font-display text-[clamp(3.2rem,9vw,9rem)]" />
        <Reveal delay={400} className="mt-8 max-w-xl text-lg text-linen/80">{intro}</Reveal>
        {children}
      </div>
    </section>
  );
}
