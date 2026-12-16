import { MaskedLines, Reveal } from "@/components/site/Reveal";

export function HouseScene() {
  return (
    <section className="relative overflow-hidden bg-linen text-ink" aria-labelledby="house">
      <div className="page-width py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <p className="eyebrow mb-6 text-forest">Door 02 · Connection · House of Therapists</p>
            <MaskedLines
              lines={["A place", "to belong."]}
              className="font-display text-[clamp(3.2rem,9vw,9rem)]"
            />
            <p className="mt-8 max-w-md text-lg text-ink/75">
              Practice can be solitary. The House is a professional community built around
              referrals, peer learning and the simple relief of being among people who understand
              the work. Choose a room to enter.
            </p>
          </div>
          <Reveal className="relative">
            <img
              src="/images/house-courtyard.webp"
              alt="A sunlit courtyard with a long communal table"
              loading="lazy"
              className="aspect-[4/5] w-full max-w-lg object-cover object-center lg:ml-auto"
              style={{ clipPath: "inset(0 round 999px 999px 0 0)" }}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
