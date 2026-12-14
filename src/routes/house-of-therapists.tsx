import { createFileRoute } from "@tanstack/react-router";
import { images } from "@/lib/images";
import { PageHero } from "@/components/site/PageHero";
import { RoomExplorer } from "@/components/site/RoomExplorer";
import { BetaForm } from "@/components/site/BetaForm";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/house-of-therapists")({
  head: () => pageHead("House of Therapists", "A professional community for therapists built around referrals, peer learning and belonging — five rooms, one house."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Door 02 · Connection" lines={["House of", "Therapists."]} intro="A professional community designed around meaningful relationships, referrals, peer learning and belonging." image={images.houseOfTherapists} position="center 70%" tone="var(--forest)" />
      <section className="bg-linen text-ink">
        <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-10">
          <h2 className="font-display text-5xl sm:text-7xl">Five rooms.</h2>
          <p className="mt-4 max-w-xl text-lg text-ink/70">Each circle has its own atmosphere and purpose. Step into any of them.</p>
          <div className="mt-14"><RoomExplorer /></div>
        </div>
      </section>
      <section id="join" className="bg-sage text-ink grain relative">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-24 sm:px-10 lg:grid-cols-2">
          <h2 className="font-display text-6xl sm:text-8xl">Join the House.</h2>
          <BetaForm kind="community" />
        </div>
      </section>
    </>
  );
}
