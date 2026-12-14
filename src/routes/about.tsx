import { createFileRoute } from "@tanstack/react-router";
import { images } from "@/lib/images";
import { PageHero } from "@/components/site/PageHero";
import { Prose } from "@/components/site/Section";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Auradeck", "Auradeck is building technology-enabled infrastructure that supports therapists throughout their professional journeys."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="About" lines={["Built around", "the whole of it."]} intro="Auradeck is a technology-led ecosystem building the infrastructure that supports therapists throughout their professional journeys." image={images.homepageHero} position="center 66%" />
      <Prose title="Why we exist"><p>Therapists give their full attention to others. The work around the work — administration, isolation, the search for supervision and learning — too often falls to them alone.</p><p>Auradeck brings technology, connection and growth together so that a therapist's professional life has a home.</p></Prose>
      <Prose title="Technology. Connection. Growth." tone="bg-mulberry text-linen"><p><b>Practice Management</b> for the operational side of practice. <b>House of Therapists</b> for community and referrals. <b>Professional Development</b> for supervision and training.</p></Prose>
    </>
  );
}
