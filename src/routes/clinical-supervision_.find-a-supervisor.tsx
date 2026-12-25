import { createFileRoute } from "@tanstack/react-router";
import { FindSupervisorForm } from "@/components/site/SupervisionForms";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/clinical-supervision_/find-a-supervisor")({
  head: () => pageHead("Find your supervisor", "Tell us what support you are looking for and we will explore supervisors and trainers for you."),
  component: Page,
});

function Page() {
  return (
    <div className="auradeck-page theme-practice page-beige hf-page">
      <section className="hf-wrap" aria-labelledby="hf-title">
        <p className="eyebrow">Clinical supervision</p>
        <h1 id="hf-title">Find your supervisor</h1>
        <p className="hf-intro">
          Finding the right professional support should be straightforward. Tell us a little about yourself and what you are
          looking for. We will use this to explore supervisors and trainers in India and elsewhere.
        </p>
        <FindSupervisorForm />
      </section>
    </div>
  );
}
