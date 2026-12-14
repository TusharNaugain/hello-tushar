import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead("Privacy Policy", "How Auradeck handles personal information."),
  component: Page,
});

function Page() {
  return (
    <article className="min-h-screen bg-linen text-ink">
      <div className="mx-auto max-w-3xl px-5 pb-24 pt-40">
        <h1 className="font-display text-6xl sm:text-7xl">Privacy Policy</h1>
        <p className="mt-8 rounded border border-clay/40 bg-clay/10 p-4 text-sm">Placeholder: Auradeck's approved legal text will be added here before launch. This prototype does not collect or store personal information.</p>
        <p className="mt-8 text-lg text-ink/70">How Auradeck handles personal information.</p>
      </div>
    </article>
  );
}
