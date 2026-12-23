import { createFileRoute } from "@tanstack/react-router";
import { HouseJoinForm } from "@/components/site/HouseJoinForm";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/house-of-therapists_/join")({
  head: () => pageHead("Join the House of Therapists", "Apply to join House of Therapists, Auradeck’s WhatsApp community for therapists and trainees."),
  component: Page,
});

function Page() {
  return (
    <div className="auradeck-page theme-practice page-beige hf-page">
      <section className="hf-wrap" aria-labelledby="hf-title">
        <p className="eyebrow">House of Therapists</p>
        <h1 id="hf-title">Join the House of Therapists</h1>
        <p className="hf-intro">
          House of Therapists is Auradeck’s WhatsApp community for therapists and trainees. Tell us a little about your
          work and which rooms you’d like to join. Once we’ve reviewed your application, we’ll send your joining details
          on WhatsApp.
        </p>
        <HouseJoinForm />
      </section>
    </div>
  );
}
