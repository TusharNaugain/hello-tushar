import { MaskedLines, Reveal } from "@/components/site/Reveal";

export function HouseScene() {
  return (
    <section className="relative overflow-hidden bg-linen text-ink" aria-labelledby="house">
      <div className="mx-auto max-w-[1600px] px-5 py-28 sm:px-10 sm:py-40">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <p className="eyebrow mb-6 text-forest">Door 02 · Connection · House of Therapists</p>
            <MaskedLines
              lines={["A place", "to belong."]}
              className="font-display text-[clamp(3.2rem,9vw,9rem)]"
            />
          </div>
          <Reveal className="relative">
            <img
              src="/images/house-courtyard.webp"
              alt="A sunlit courtyard with a long communal table"
              loading="lazy"
              className="aspect-[4/5] w-full max-w-sm object-cover object-center lg:ml-auto"
              style={{ clipPath: "inset(0 round 999px 999px 0 0)" }}
            />
            <p className="mt-6 max-w-sm text-lg text-ink/75 lg:ml-auto">
              Practice can be solitary. The House is a professional community built around
              referrals, peer learning and the simple relief of being among people who understand
              the work. Choose a room to enter.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
