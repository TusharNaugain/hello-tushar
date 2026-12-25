import { createFileRoute } from "@tanstack/react-router";
import { SupervisorNetworkForm } from "@/components/site/SupervisionForms";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/clinical-supervision_/supervise")({
  head: () => pageHead("Clinical Supervisors Network", "Express your interest in supervising with Auradeck."),
  component: Page,
});

function Page() {
  return (
    <div className="auradeck-page theme-practice page-beige hf-page">
      <section className="hf-wrap" aria-labelledby="hf-title">
        <p className="eyebrow">Expression of interest</p>
        <h1 id="hf-title">Clinical Supervisors Network</h1>
        <p className="hf-intro">
          Thank you for your interest. This short form takes about 2 minutes. Your details will be used only to contact you
          about clinical supervision.
        </p>
        <SupervisorNetworkForm />
      </section>
    </div>
  );
}
