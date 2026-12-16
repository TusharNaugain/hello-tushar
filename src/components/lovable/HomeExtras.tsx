import { BetaForm } from "@/components/site/BetaForm";
import { RoomExplorer } from "@/components/site/RoomExplorer";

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

export function HomeFeatures() {
  return (
    <section className="home-features" aria-label="What the practice workspace does">
      <ol className="page-width home-features-grid">
        {features.map(([title, text], i) => (
          <li key={title}>
            <span className="home-features-number">{String(i + 1).padStart(2, "0")}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function HomeRooms() {
  return (
    <section className="home-rooms" aria-labelledby="home-rooms-title">
      <div className="page-width">
        <h2 id="home-rooms-title">Five rooms.</h2>
        <p className="home-rooms-intro">
          Each circle has its own atmosphere and purpose. Step into any of them.
        </p>
        <RoomExplorer />
      </div>
    </section>
  );
}

export function HomeJoin() {
  return (
    <section className="home-join" aria-labelledby="home-join-title">
      <div className="page-width home-join-grid">
        <h2 id="home-join-title">
          Join the <em>House.</em>
        </h2>
        <BetaForm kind="community" />
      </div>
    </section>
  );
}
