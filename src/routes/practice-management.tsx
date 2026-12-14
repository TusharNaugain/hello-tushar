import { createFileRoute, Link } from "@tanstack/react-router";
import { images } from "@/lib/images";
import { PageHero } from "@/components/site/PageHero";
import { ProductDemo } from "@/components/site/ProductDemo";
import { Prose } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/practice-management")({
  head: () => pageHead("Practice Management", "A digital workspace for therapists: clients, scheduling, calendar, private notes, intake forms, invoicing and WhatsApp reminders."),
  component: Page,
});

const features = [
  ["Client management", "Every client, their arrangement and history, in one calm place."],
  ["Session scheduling", "Book, move and free sessions in a few gestures."],
  ["Calendar integration", "See your personal commitments beside your sessions."],
  ["Therapist-only notes", "Session notes that stay with you — never visible in client accounts."],
  ["Intake forms & assessments", "Send forms before the first session; read responses in context."],
  ["Invoicing", "Create invoices and keep track of what's been paid."],
  ["WhatsApp reminders", "Gentle reminders reach clients where they already are."],
  ["Therapist & client accounts", "Separate, purpose-built views for you and your clients."],
];

function Page() {
  return (
    <>
      <PageHero eyebrow="Door 01 · Technology" lines={["Practice", "Management."]} intro="A digital workspace for the administrative and operational side of your practice — so more of you is left for the room." image={images.technology} position="center 70%" tone="var(--mulberry-deep)" />
      <section className="text-linen" style={{ background: "linear-gradient(180deg, var(--ink), var(--mulberry-deep))" }}>
        <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-10">
          <p className="eyebrow text-butter">Try the workflows</p>
          <h2 className="mt-4 max-w-3xl font-display text-5xl sm:text-6xl">Explore without signing in.</h2>
          <p className="mt-4 max-w-xl text-linen/70">This is an interactive demonstration with fictional clients. It is not the live product and saves nothing.</p>
          <div className="mt-12"><ProductDemo /></div>
        </div>
      </section>
      <section className="bg-linen text-ink">
        <ol className="mx-auto max-w-[1600px] px-5 py-24 sm:px-10">
          {features.map(([t, d], i) => (
            <Reveal as="li" key={t} className="grid gap-4 border-t border-ink/15 py-8 sm:grid-cols-[5rem_minmax(0,1fr)_minmax(0,1fr)]">
              <span className="text-sm text-mulberry">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-display text-4xl">{t}</span>
              <span className="text-lg text-ink/70">{d}</span>
            </Reveal>
          ))}
        </ol>
      </section>
      <Prose title="Part of something larger." tone="bg-mulberry text-linen">
        <p>Practice Management is one door into Auradeck. The same world holds House of Therapists — a professional community — and a path of supervision and learning.</p>
        <Link to="/beta-access" className="inline-block rounded-full bg-linen px-7 py-3.5 text-sm font-semibold text-ink">Request beta access</Link>
      </Prose>
    </>
  );
}
