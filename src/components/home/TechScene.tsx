import { Link } from "@tanstack/react-router";
import { ProductDemo } from "@/components/site/ProductDemo";
import { MaskedLines, Reveal } from "@/components/site/Reveal";

export function TechScene() {
  return (
    <section
      className="relative overflow-hidden text-linen grain"
      style={{
        background:
          "radial-gradient(80% 60% at 80% 0%, color-mix(in oklab, var(--mulberry) 90%, white) 0%, var(--mulberry) 30%, var(--mulberry-deep) 65%, var(--ink) 100%)",
      }}
      aria-labelledby="tech"
    >
      <div
        aria-hidden
        className="absolute -right-40 top-20 h-[600px] w-[340px] rotate-12 rounded-t-full border border-linen/20 bg-linen/5 backdrop-blur-sm"
      />
      <div className="relative mx-auto max-w-[1600px] px-5 py-28 sm:px-10 sm:py-40">
        <MaskedLines
          lines={["Technology that", "makes room for people."]}
          className="max-w-5xl font-display text-[clamp(2.8rem,7vw,7rem)]"
        />
        <div className="mt-10 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <Reveal className="max-w-xl text-lg text-linen/75">
            Clients, scheduling, private notes, intake, invoicing and reminders — in a workspace
            designed around the rhythm of a therapy practice. Try it below; nothing you do here is
            saved.
          </Reveal>
          <Link
            to="/practice-management"
            className="text-sm underline decoration-butter underline-offset-8"
          >
            Explore Practice Management →
          </Link>
        </div>
        <Reveal className="mt-16">
          <ProductDemo />
        </Reveal>
      </div>
    </section>
  );
}
