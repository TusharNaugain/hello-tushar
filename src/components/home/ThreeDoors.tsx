import { images } from "@/lib/images";
import { Doorway } from "@/components/site/Doorway";
import { MaskedLines, Reveal } from "@/components/site/Reveal";

export function ThreeDoors() {
  return (
    <section
      id="three-doors"
      className="door-field relative isolate overflow-hidden text-linen grain"
      style={{
        background:
          "radial-gradient(75% 65% at 50% 45%, color-mix(in oklab, var(--mulberry) 48%, transparent), transparent 72%), linear-gradient(180deg, var(--ink), var(--mulberry-deep) 54%, var(--ink))",
      }}
    >
      <div className="relative mx-auto max-w-[1600px] px-5 py-24 sm:px-10 sm:py-32 lg:py-40">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] md:items-end">
          <div>
            <p className="eyebrow mb-6 text-butter/80">Auradeck · Three pathways</p>
            <MaskedLines
              lines={["Three doors.", "One world."]}
              className="font-sans text-[clamp(3.2rem,7vw,7.5rem)] font-medium leading-[0.9] tracking-[-0.065em]"
            />
          </div>
          <Reveal className="max-w-lg pb-1 text-base leading-relaxed text-linen/70 sm:text-lg">
            More than practice software. Enter a connected professional world built for the work,
            the people, and everything still ahead.
            <span className="mt-6 flex items-center gap-3 eyebrow text-linen/45">
              <span className="h-px w-8 bg-butter/70" />
              Three entry points · One ecosystem
            </span>
          </Reveal>
        </div>
        <div className="mt-14 grid items-stretch gap-6 sm:mt-20 md:grid-cols-3">
          <Reveal className="h-full">
            <Doorway
              to="/practice-management"
              image={images.technology}
              shape="slab"
              label="Practice Management"
              tone="color-mix(in oklab, var(--mulberry) 80%, var(--linen))"
              leaf="linear-gradient(145deg, color-mix(in oklab, var(--mulberry) 36%, transparent), color-mix(in oklab, var(--mulberry-deep) 68%, transparent))"
            />
          </Reveal>
          <Reveal delay={120} className="h-full">
            <Doorway
              to="/house-of-therapists"
              image={images.connection}
              shape="arch"
              label="House of Therapists"
              tone="var(--sage)"
              leaf="linear-gradient(145deg, color-mix(in oklab, var(--sage) 34%, transparent), color-mix(in oklab, var(--forest) 66%, transparent))"
            />
          </Reveal>
          <Reveal delay={240} className="h-full">
            <Doorway
              to="/clinical-supervision"
              image={images.growth}
              shape="stepped"
              label="Professional Development"
              tone="var(--butter)"
              leaf="linear-gradient(145deg, color-mix(in oklab, var(--butter) 34%, transparent), color-mix(in oklab, var(--clay) 62%, transparent))"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
