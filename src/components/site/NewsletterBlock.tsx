import { NewsletterForm } from "./NewsletterForm";

/** "Notes from a Tuesday" signup block. Copy is fixed by the Website Revision Brief, section 5. */
export function NewsletterBlock({ id = "notes-signup" }: { id?: string }) {
  return (
    <section className="newsletter-section" id={id} aria-labelledby={`${id}-title`}>
      <div className="page-width newsletter-grid">
        <div className="newsletter-copy">
          <p className="eyebrow">Notes from a Tuesday</p>
          <h2 id={`${id}-title`}>
            A short note,
            <br />
            <em>every Tuesday.</em>
          </h2>
          <p className="body-copy">
            One practical idea and one human moment for the work behind the work. Under five minutes. Unsubscribe
            anytime.
          </p>
        </div>
        <NewsletterForm idPrefix={`notes-${id}`} />
      </div>
    </section>
  );
}
