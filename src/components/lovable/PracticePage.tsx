// Markup ported from the Lovable preview of this project.
import { PracticeSections } from "./PracticeSections";
import {
  ArrowDown,
  ArrowRight,
  Plus,
} from "lucide-react";
import { ContactLink } from "@/components/site/ContactLink";

export function PracticePage() {
  return (
    <div className="auradeck-page theme-community">
      <section className="pm-hero" aria-labelledby="pm-title">
        <div className="page-width pm-hero-grid">
          <div>
            <p className="eyebrow">Practice Management · India</p>
            <p className="pm-salutation">Dear therapist,</p>
            <h1 id="pm-title">
              You’re a therapist.
              <br />
              <em>Not an admin.</em>
            </h1>
            <p className="body-copy">
              Auradeck takes care of the operational work around your practice, so you can focus on
              the clinical work that matters.
            </p>
            <div className="button-row">
              <a className="pill pill-light" href="https://app.getauradeck.com/request-access">
                {"Get early access "}
                <ArrowRight aria-hidden="true" size={16} />
              </a>
              <a className="pill pill-light" href="https://calendar.app.google/ix3z2TYuZ5TxF18c6" target="_blank" rel="noopener noreferrer">
                Schedule a demo
              </a>
              <a className="text-link" href="#how-it-works">
                {"See how it works "}
                <ArrowDown aria-hidden="true" size={16} />
              </a>
            </div>
            <div className="pm-made">
              <p className="eyebrow">Made for practice in India</p>
              <ul className="chip-list">
                <li>Clients and calendar</li>
                <li>Encrypted notes</li>
                <li>Worksheets and intake</li>
                <li>GST invoices with UPI</li>
              </ul>
            </div>
          </div>
          <div className="pm-scene">
            <div className="pm-scene-arch">
              <img
                src="/images/lovable/practice-desk.webp"
                srcSet="/images/lovable/practice-desk-640.webp 640w, /images/lovable/practice-desk.webp 960w"
                width={960}
                height={1200}
                sizes="(max-width: 800px) 400px, 34vw"
                fetchPriority="high"
                alt="A sunlit desk with a laptop, notebook and blossoms beside a rose arch open to the sea"
              />
            </div>
            <p className="pm-free-tag">
              <span className="pm-free-tag-big">Free</span>
              <span>during early access</span>
            </p>
          </div>
        </div>
      </section>
      <PracticeSections />
      <section id="faq" className="pm-faq" aria-labelledby="pm-faq-title">
        <div className="page-width pm-faq-grid">
          <div>
            <h2 id="pm-faq-title">
              Questions
              <br />
              <em>people ask.</em>
            </h2>
            <p className="pm-faq-contact">
              Something else on your mind?
              <span className="pm-faq-reach">
                <span>Email <a href="mailto:hello@getauradeck.com">hello@getauradeck.com</a></span>
                <span>WhatsApp <a href="https://wa.me/918595909933">+91 85959 09933</a></span>
              </span>
            </p>
          </div>
          <div>
            <details className="faq-item" name="pm-faq">
              <summary>
                <span className="faq-q">Do my clients need to download anything?</span>
                <Plus aria-hidden="true" size={20} />
              </summary>
              <p>
                No. Everything a client touches is a link they open in their browser. No app, no
                account, no password to forget. The sensitive links ask for the last four digits of
                their phone number before opening.
              </p>
            </details>
            <details className="faq-item" name="pm-faq">
              <summary>
                <span className="faq-q">What does it cost?</span>
                <Plus aria-hidden="true" size={20} />
              </summary>
              <p>
                Auradeck is free during early access. Before that changes, early members will hear
                from us first, with plenty of notice.
              </p>
            </details>
            <details className="faq-item" name="pm-faq">
              <summary>
                <span className="faq-q">How private are my notes?</span>
                <Plus aria-hidden="true" size={20} />
              </summary>
              <p>
                Clinical notes are encrypted at rest with AES-256-GCM, under a key of their own for
                every practice. Referrals only share basic details and your handoff note, and only
                after your client consents.
              </p>
            </details>
            <details className="faq-item" name="pm-faq">
              <summary>
                <span className="faq-q">Does it send WhatsApp messages on my behalf?</span>
                <Plus aria-hidden="true" size={20} />
              </summary>
              <p>
                No. Auradeck opens WhatsApp with the message ready, and you press send. Nothing goes
                out without you, and Auradeck keeps the record on the client’s file.
              </p>
            </details>
            <details className="faq-item" name="pm-faq">
              <summary>
                <span className="faq-q">Is this built for clinics with several therapists?</span>
                <Plus aria-hidden="true" size={20} />
              </summary>
              <p>
                Today Auradeck is designed for solo therapists and small practices where each
                therapist runs their own workspace.
              </p>
            </details>
            <details className="faq-item" name="pm-faq">
              <summary>
                <span className="faq-q">What happens to my data if I leave?</span>
                <Plus aria-hidden="true" size={20} />
              </summary>
              <p>
                Your practice records are yours. Write to us and we will help you take them with
                you.
              </p>
            </details>
          </div>
        </div>
      </section>
      <section className="co-invite pm-invite" aria-labelledby="pm-closing-title">
        <img src="/images/about-closing-swirl.webp" width={980} height={549} alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <div className="co-invite-shade" aria-hidden="true" />
        <div className="page-width co-invite-content">
          <p className="eyebrow">Building Auradeck with therapists</p>
          <h2 id="pm-closing-title">
            {"Have an idea, frustration, or "}
            <br />
            <em>feature you wish existed?</em>
          </h2>
          <div className="button-row">
            <ContactLink className="pill pill-light" topic="idea">
              {"Talk to our team "}
              <ArrowRight aria-hidden="true" size={16} />
            </ContactLink>
            <a className="pill pill-glass" href="https://app.getauradeck.com/request-access">
              Get early access
            </a>
            <a className="pill pill-light" href="https://calendar.app.google/ix3z2TYuZ5TxF18c6" target="_blank" rel="noopener noreferrer">
              Schedule a demo
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
