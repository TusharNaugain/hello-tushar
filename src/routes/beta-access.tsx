import { createFileRoute } from "@tanstack/react-router";
import { BetaForm } from "@/components/site/BetaForm";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/beta-access")({
  head: () => pageHead("Request Beta Access", "Request early access to Auradeck, the ecosystem for therapists."),
  component: Page,
});

function Page() {
  return (
    <section className="relative min-h-screen overflow-hidden text-linen grain" style={{ background: "radial-gradient(70% 60% at 20% 10%, var(--mulberry), var(--ink) 70%)" }}>
      <div className="mx-auto grid max-w-[1600px] gap-16 px-5 pb-24 pt-40 sm:px-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow text-butter">Beta access</p>
          <h1 className="mt-6 font-display text-[clamp(3.4rem,8vw,8rem)]">Step through<br /><span className="italic">first.</span></h1>
          <p className="mt-8 max-w-md text-lg text-linen/75">We're opening Auradeck gradually to therapists. Tell us a little about you and what you'd like to explore.</p>
        </div>
        <BetaForm />
      </div>
    </section>
  );
}
