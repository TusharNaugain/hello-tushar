import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Prose({ title, children, tone = "bg-linen text-ink" }: { title: string; children: ReactNode; tone?: string }) {
  return (
    <section className={tone}>
      <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-24 sm:px-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <Reveal><h2 className="font-display text-5xl sm:text-6xl">{title}</h2></Reveal>
        <Reveal delay={150} className="space-y-5 text-lg leading-relaxed opacity-85">{children}</Reveal>
      </div>
    </section>
  );
}
