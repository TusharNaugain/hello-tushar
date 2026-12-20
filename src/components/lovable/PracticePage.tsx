// Markup ported from the Lovable preview of this project.
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  FileText,
  IndianRupee,
  Lock,
  MessageCircle,
  Plus,
  TrendingUp,
} from "lucide-react";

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
              Auradeck takes care of the work behind the work, so you can stay focused on the work
              that matters.
            </p>
            <div className="button-row">
              <a className="pill pill-light" href="https://app.getauradeck.com/request-access">
                {"Get early access "}
                <ArrowRight aria-hidden="true" size={16} />
              </a>
              <a className="pill pill-glass" href="https://calendar.app.google/ix3z2TYuZ5TxF18c6" target="_blank" rel="noopener noreferrer">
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
          </div>
        </div>
      </section>
      <section className="pm-practices" aria-labelledby="pm-practices-title">
        <div className="page-width">
          <p className="eyebrow">Who it’s for</p>
          <h2 id="pm-practices-title">
            {"For every kind of "}
            <em>practice.</em>
          </h2>
          <div className="pm-practice-rows">
            <div className="pm-practice-row">
              <div className="pm-practice-track">
                <ul className="pm-practice-list" aria-hidden="false">
                  <li className="pm-practice-item">Counselling psychologists</li>
                  <li className="pm-practice-item">Clinical psychologists</li>
                  <li className="pm-practice-item">Couples and family therapists</li>
                  <li className="pm-practice-item">Child and adolescent therapists</li>
                  <li className="pm-practice-item">CBT practitioners</li>
                  <li className="pm-practice-item">Trauma-informed care</li>
                  <li className="pm-practice-item">Art and play therapists</li>
                  <li className="pm-practice-item">School counsellors</li>
                  <li className="pm-practice-item">Online practices</li>
                </ul>
                <ul className="pm-practice-list" aria-hidden="true">
                  <li className="pm-practice-item">Counselling psychologists</li>
                  <li className="pm-practice-item">Clinical psychologists</li>
                  <li className="pm-practice-item">Couples and family therapists</li>
                  <li className="pm-practice-item">Child and adolescent therapists</li>
                  <li className="pm-practice-item">CBT practitioners</li>
                  <li className="pm-practice-item">Trauma-informed care</li>
                  <li className="pm-practice-item">Art and play therapists</li>
                  <li className="pm-practice-item">School counsellors</li>
                  <li className="pm-practice-item">Online practices</li>
                </ul>
              </div>
            </div>
            <div className="pm-practice-row">
              <div className="pm-practice-track">
                <ul className="pm-practice-list" aria-hidden="false">
                  <li className="pm-practice-item">Online practices</li>
                  <li className="pm-practice-item">School counsellors</li>
                  <li className="pm-practice-item">Art and play therapists</li>
                  <li className="pm-practice-item">Trauma-informed care</li>
                  <li className="pm-practice-item">CBT practitioners</li>
                  <li className="pm-practice-item">Child and adolescent therapists</li>
                  <li className="pm-practice-item">Couples and family therapists</li>
                  <li className="pm-practice-item">Clinical psychologists</li>
                  <li className="pm-practice-item">Counselling psychologists</li>
                </ul>
                <ul className="pm-practice-list" aria-hidden="true">
                  <li className="pm-practice-item">Online practices</li>
                  <li className="pm-practice-item">School counsellors</li>
                  <li className="pm-practice-item">Art and play therapists</li>
                  <li className="pm-practice-item">Trauma-informed care</li>
                  <li className="pm-practice-item">CBT practitioners</li>
                  <li className="pm-practice-item">Child and adolescent therapists</li>
                  <li className="pm-practice-item">Couples and family therapists</li>
                  <li className="pm-practice-item">Clinical psychologists</li>
                  <li className="pm-practice-item">Counselling psychologists</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="pm-hold" aria-labelledby="pm-hold-title">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Before · During · After</p>
              <h2 id="pm-hold-title">
                Hold the room.
                <br />
                <em>We’ll hold the rest.</em>
              </h2>
            </div>
            <div className="pm-intro">
              <p className="lead">Everything that happens before and after the session.</p>
              <p className="body-copy">
                Auradeck takes care of the operational work around your practice, so you can focus
                on the clinical work that matters.
              </p>
            </div>
          </div>
          <div className="pm-phases">
            <article className="pm-phase">
              <div className="mock-card" aria-hidden="true">
                <div className="mock-head">
                  <strong>Tuesday</strong>
                  <span>Three sessions</span>
                </div>
                <ul className="mock-rows">
                  <li>
                    <span className="mock-time">10:00</span>
                    <span>Client A</span>
                    <span className="mock-tag">Meet link sent</span>
                  </li>
                  <li>
                    <span className="mock-time">12:30</span>
                    <span>Client B</span>
                    <span className="mock-tag warm">Confirmed</span>
                  </li>
                  <li>
                    <span className="mock-time">16:00</span>
                    <span>Client C</span>
                    <span className="mock-tag quiet">Awaiting reply</span>
                  </li>
                </ul>
                <p className="mock-foot">Your Google Calendar is laid over the top.</p>
              </div>
              <p className="eyebrow">01 · Before</p>
              <h3>Book. Intake. Prepare.</h3>
              <p>
                Your calendar, client details, forms and assessments, ready before the session
                begins.
              </p>
            </article>
            <article className="pm-phase">
              <div className="mock-card" aria-hidden="true">
                <div className="mock-head">
                  <strong>Client B</strong>
                  <span>Session 12 · 12:30</span>
                </div>
                <ul className="mock-rows">
                  <li className="two">
                    <span>PHQ-9, last four</span>
                    <span className="mock-value">18 → 11</span>
                  </li>
                  <li className="two">
                    <span>Thought record</span>
                    <span className="mock-tag">Submitted</span>
                  </li>
                  <li className="two">
                    <span>Draft note</span>
                    <span className="mock-tag warm">Ready to review</span>
                  </li>
                </ul>
                <p className="mock-foot">Notes, history and assessments on one chart.</p>
              </div>
              <p className="eyebrow">02 · During</p>
              <h3>Be present.</h3>
              <p>
                Keep your clinical notes, treatment history and assessments together without
                switching between tools.
              </p>
            </article>
            <article className="pm-phase">
              <div className="mock-card" aria-hidden="true">
                <div className="mock-head">
                  <strong>Invoice 0142</strong>
                  <span className="mock-tag">Paid</span>
                </div>
                <ul className="mock-rows">
                  <li className="two">
                    <span>Session fee</span>
                    <span className="mock-value">2,000.00</span>
                  </li>
                  <li className="two">
                    <span>GST at 18 percent</span>
                    <span className="mock-value">360.00</span>
                  </li>
                  <li className="two">
                    <span>Total</span>
                    <span className="mock-total">₹2,360.00</span>
                  </li>
                </ul>
                <p className="mock-foot">Paid by UPI, payment recorded.</p>
              </div>
              <p className="eyebrow">03 · After</p>
              <h3>Document. Bill. Move on.</h3>
              <p>
                Finalise your note, send the invoice and keep your records organised, without
                staying late to catch up on admin.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section id="how-it-works" className="pm-how" aria-labelledby="pm-how-title">
        <div className="page-width">
          <p className="eyebrow">Three steps</p>
          <h2 id="pm-how-title">
            The how to’s
            <br />
            <em>of Auradeck.</em>
          </h2>
          <ol className="pm-steps">
            <li>
              <span aria-hidden="true">1</span>
              <h3>Get early access</h3>
              <p>
                Tell us a little about your practice and we’ll email you an invite when there’s a
                place for you. Auradeck is free for as long as early access lasts.
              </p>
            </li>
            <li>
              <span aria-hidden="true">2</span>
              <h3>Set up your practice</h3>
              <p>
                Add your clients, lay your Google Calendar over the top, and keep their notes,
                worksheets and invoices on one chart.
              </p>
            </li>
            <li>
              <span aria-hidden="true">3</span>
              <h3>Send the first link</h3>
              <p>
                Intake forms, worksheets and invoices go out as links. Your client opens them on
                their phone, with no account and no download.
              </p>
            </li>
          </ol>
          <div className="button-row">
            <a className="pill pill-light" href="https://app.getauradeck.com/request-access">
              {"Get early access "}
              <ArrowRight aria-hidden="true" size={16} />
            </a>
            <a className="pill pill-glass" href="https://calendar.app.google/ix3z2TYuZ5TxF18c6" target="_blank" rel="noopener noreferrer">
              Schedule a demo
            </a>
          </div>
        </div>
      </section>
      <section className="pm-india" aria-labelledby="pm-india-title">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Live today</p>
              <h2 id="pm-india-title">
                Built for
                <br />
                <em>practice.</em>
              </h2>
            </div>
            <div className="pm-intro">
              <p className="lead">Rather than adapted for it.</p>
              <p className="body-copy">
                Every part shares the same record, in rupees and Asia/Kolkata time, and all of it is
                live today.
              </p>
            </div>
          </div>
          <ul className="pm-features">
            <li className="pm-feature">
              <span className="pm-feature-icon" aria-hidden="true">
                <CalendarDays aria-hidden="true" size={19} />
              </span>
              <h3>Clients and calendar</h3>
              <p>
                Every client and session in one place, with your Google Calendar laid over the top.
                Meet links go out on booking.
              </p>
            </li>
            <li className="pm-feature">
              <span className="pm-feature-icon" aria-hidden="true">
                <Lock aria-hidden="true" size={19} />
              </span>
              <h3>Encrypted notes</h3>
              <p>
                AES-256-GCM at rest, under a key of their own for every practice. Draft as long as
                you need.
              </p>
            </li>
            <li className="pm-feature">
              <span className="pm-feature-icon" aria-hidden="true">
                <FileText aria-hidden="true" size={19} />
              </span>
              <h3>Worksheets and intake</h3>
              <p>
                Sent as links. Clients open them on their phone with no account, and every link
                expires on its own.
              </p>
            </li>
            <li className="pm-feature">
              <span className="pm-feature-icon" aria-hidden="true">
                <TrendingUp aria-hidden="true" size={19} />
              </span>
              <h3>PHQ-9 and GAD-7</h3>
              <p>Scored on submit, filed on the right client’s chart, and plotted over time.</p>
            </li>
            <li className="pm-feature">
              <span className="pm-feature-icon" aria-hidden="true">
                <IndianRupee aria-hidden="true" size={19} />
              </span>
              <h3>GST and UPI</h3>
              <p>
                GST worked out to the paisa at the rate you set, with a UPI QR on every invoice.
                Record the payment when it lands.
              </p>
            </li>
            <li className="pm-feature">
              <span className="pm-feature-icon" aria-hidden="true">
                <MessageCircle aria-hidden="true" size={19} />
              </span>
              <h3>Scheduling and reminders, handled.</h3>
              <p>
                Bookings land in your calendar. Each WhatsApp reminder is written for you, waiting in
                your hand.
              </p>
            </li>
          </ul>
        </div>
      </section>
      <section className="pm-private" aria-labelledby="pm-private-title">
        <div className="page-width pm-private-grid">
          <div>
            <p className="eyebrow">Your notes stay yours</p>
            <h2 id="pm-private-title">
              Private
              <br />
              <em>by design.</em>
            </h2>
            <p className="body-copy">
              Clinical notes are encrypted at rest with AES-256-GCM, under a key of their own for
              every practice. Referrals share only basic details and your handoff note, and only
              after your client says yes. Your private notes never travel.
            </p>
            <a className="text-link" href="#faq">
              {"How notes are protected "}
              <ArrowDown aria-hidden="true" size={16} />
            </a>
          </div>
          <ul className="pm-stats">
            <li>
              <strong>AES-256</strong>
              <span>GCM, at rest</span>
            </li>
            <li>
              <strong>Your own key</strong>
              <span>One per practice</span>
            </li>
            <li>
              <strong>DPDP</strong>
              <span>Consent first</span>
            </li>
            <li>
              <strong>0</strong>
              <span>Client accounts</span>
            </li>
          </ul>
        </div>
      </section>
      <section id="faq" className="pm-faq" aria-labelledby="pm-faq-title">
        <div className="page-width pm-faq-grid">
          <div>
            <h2 id="pm-faq-title">
              Questions
              <br />
              <em>people ask.</em>
            </h2>
            <p className="pm-faq-contact">
              {"Something else on your mind? Write to "}
              <a href="mailto:hello@getauradeck.com">hello@getauradeck.com</a>
              {" or WhatsApp "}
              <a href="https://wa.me/918595909933">+91 85959 09933</a>.
            </p>
          </div>
          <div>
            <details className="faq-item" name="pm-faq">
              <summary>
                Do my clients need to download anything?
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
                What does it cost?
                <Plus aria-hidden="true" size={20} />
              </summary>
              <p>
                Auradeck is free during early access. Before that changes, early members will hear
                from us first, with plenty of notice.
              </p>
            </details>
            <details className="faq-item" name="pm-faq">
              <summary>
                How private are my notes?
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
                Does it send WhatsApp messages on my behalf?
                <Plus aria-hidden="true" size={20} />
              </summary>
              <p>
                No. Auradeck opens WhatsApp with the message ready, and you press send. Nothing goes
                out without you, and Auradeck keeps the record on the client’s file.
              </p>
            </details>
            <details className="faq-item" name="pm-faq">
              <summary>
                Is this built for clinics with several therapists?
                <Plus aria-hidden="true" size={20} />
              </summary>
              <p>
                Today Auradeck is designed for solo therapists and small practices where each
                therapist runs their own workspace.
              </p>
            </details>
            <details className="faq-item" name="pm-faq">
              <summary>
                What happens to my data if I leave?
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
        <img src="/images/lovable/aurora.webp" width={736} height={1308} alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <div className="co-invite-shade" aria-hidden="true" />
        <div className="page-width co-invite-content">
          <p className="eyebrow">Building Auradeck with therapists</p>
          <h2 id="pm-closing-title">
            {"Have an idea, frustration, or "}
            <br />
            <em>feature you wish existed?</em>
          </h2>
          <div className="button-row">
            <a
              className="pill pill-light"
              href="mailto:hello@getauradeck.com?subject=An%20idea%20for%20Auradeck"
            >
              {"Talk to our team "}
              <ArrowRight aria-hidden="true" size={16} />
            </a>
            <a className="pill pill-glass" href="https://app.getauradeck.com/request-access">
              Get early access
            </a>
            <a className="pill pill-glass" href="https://calendar.app.google/ix3z2TYuZ5TxF18c6" target="_blank" rel="noopener noreferrer">
              Schedule a demo
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
