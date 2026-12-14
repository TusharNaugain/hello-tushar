import { createFileRoute, Link } from "@tanstack/react-router";
import { images } from "@/lib/images";
import { PageHero } from "@/components/site/PageHero";
import { Prose } from "@/components/site/Section";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/clinical-supervision")({
  head: () => pageHead("Clinical Supervision", "Individual and group clinical supervision opportunities for therapists, where available, through Auradeck."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Door 03 · Growth" lines={["Clinical", "Supervision."]} intro="A reflective space to think about your work, held by experienced supervisors." image={images.clinicalSupervision} position="center" tone="var(--clay)" />
      <Prose title="Individual supervision">
        <p>One-to-one supervision focused on your cases, your development and the particular demands of your practice.</p>
      </Prose>
      <Prose title="Group supervision" tone="bg-butter text-ink">
        <p>Small groups that learn from each other's work, guided by a supervisor. Formats and availability will vary; we'll share what's open as it becomes available.</p>
      </Prose>
      <Prose title="Register your interest" tone="bg-ink text-linen">
        <p>Supervision opportunities are offered where available. Tell us what you're looking for and we'll be in touch as places open.</p>
        <Link to="/beta-access" className="inline-block rounded-full bg-butter px-7 py-3.5 text-sm font-semibold text-ink">Register interest</Link>
      </Prose>
    </>
  );
}
