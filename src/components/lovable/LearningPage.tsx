import type React from "react";
// Markup ported from the Lovable preview of this project.
import { ArrowDown, ArrowRight, User, Users } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { ContactLink } from "@/components/site/ContactLink";
import { WorkshopCards } from "@/components/site/WorkshopCards";
import { CONTACT } from "@/lib/contact";

/** The supervisor profile shown first on this page. Add `photo` (a path under /images) when her photo is ready. */
const PRERNA: { name: string; photo?: string } = {
  name: "Prerna Yadav",
};

export function LearningPage() {
  return (
    <div className="auradeck-page theme-learning page-beige">
      <section className="le-hero chapter-hero" aria-labelledby="learning-title">
        <div className="page-width le-hero-grid chapter-hero-grid">
          <div className="chapter-hero-copy">
            <p className="eyebrow">Learning · Supervision and workshops</p>
            <h1 id="learning-title">
              Never stop
              <br />
              <em>becoming better.</em>
            </h1>
            <p className="lead">Supervision to steady your work. Workshops to stretch it.</p>
            <p className="body-copy">
              For the practitioner you are, and the one you’re becoming. Choose one-to-one or
              small-group supervision, or learn through workshops and peer exchange across diverse
              cultural and clinical contexts.
            </p>
            <div className="button-row">
              <a className="pill pill-light" href="#supervision">
                {"Clinical supervision "}
                <ArrowDown aria-hidden="true" size={16} />
              </a>
              <a className="pill pill-light" href="#workshops">
                {"Learning beyond borders "}
                <ArrowDown aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
          <div className="le-hero-scenes chapter-hero-visual">
            <figure>
              <div className="le-hero-scene">
                <img
                  className="le-hero-photo"
                  src="/images/learning-hero-run.webp"
                  width={1672}
                  height={941}
                  fetchPriority="high"
                  alt="A woman in a white dress running across a green meadow under a blue sky"
                />
              </div>
            </figure>
          </div>
        </div>
      </section>
      <section id="supervision" className="le-formats" aria-labelledby="formats-title">
        <div className="page-width">
          <p className="eyebrow">Clinical supervision</p>
          <h2 id="formats-title">
            {"Two ways "}
            <em>to be held.</em>
          </h2>
          <p className="le-why">Supervision gives you a steady place to think through your cases, so you never carry the work alone.</p>
          <ul className="lex-ways lex-ways-text">
            {(
              [
                {
                  Icon: User,
                  title: "Individual supervision",
                  text: "One-to-one supervision focused on your cases, your development and the particular demands of your practice.",
                  cta: "Ask about individual supervision",
                },
                {
                  Icon: Users,
                  title: "Group supervision",
                  text: "Small groups that learn from each other’s work, guided by a supervisor. Formats and availability will vary; we’ll share what’s open as it becomes available.",
                  cta: "Ask about group supervision",
                },
              ] as const
            ).map(({ Icon, title, text, cta }) => (
              <li key={title}>
                <span className="lex-way-icon" aria-hidden="true">
                  <Icon size={18} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
                <ContactLink className="text-link" template={{ subject: title, body: title.startsWith("Group") ? CONTACT.group.body : CONTACT.individual.body }}>
                  {cta}
                  <ArrowRight aria-hidden="true" size={16} />
                </ContactLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="supervisors" className="le-supervisors" aria-labelledby="supervisors-title">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow">In collaboration with Auradeck</p>
              <h2 id="supervisors-title">
                {"The supervisors "}
                <em>beside you.</em>
              </h2>
            </div>
            <div className="pm-intro">
              <p className="lead">Experienced practitioners who supervise with Auradeck.</p>
              <p className="body-copy">
                Profiles are being added. Tell us what you’re looking for and we’ll introduce you as
                places open.
              </p>
            </div>
          </div>
          <ul className="le-supervisor-list">
            <li className="le-supervisor">
              <div className="le-portrait" aria-hidden={PRERNA.photo ? undefined : true}>
                {PRERNA.photo ? (
                  <img src={PRERNA.photo} alt={PRERNA.name} loading="lazy" decoding="async" />
                ) : (
                  <User aria-hidden="true" size={38} strokeWidth={1.3} />
                )}
              </div>
              <h3>{PRERNA.name}</h3>
              <p className="le-credentials">Founder, Raah · Est. 2022</p>
              <p className="le-focus">Supervision, training &amp; career guidance</p>
              <p className="le-focus">Psychosocial, trauma-informed &amp; queer-affirmative practice</p>
              <ul className="le-tags">
                <li>Individual</li>
                <li>Group</li>
              </ul>
            </li>
            <li className="le-supervisor">
              <div className="le-portrait" aria-hidden="true">
                <User aria-hidden="true" size={38} strokeWidth={1.3} />
              </div>
              <p className="eyebrow">More profiles coming soon</p>
              <h3>More supervisors, more perspectives</h3>
              <p className="le-focus">We’re growing our community. New supervisor profiles will be added here soon.</p>
              <ul className="le-tags">
                <li>Individual</li>
                <li>Group</li>
              </ul>
            </li>
            <li className="le-supervisor le-supervisor-invite">
              <p className="eyebrow">For trainees</p>
              <h3>
                {"Grow with "}
                <em>Auradeck.</em>
              </h3>
              <p className="le-focus">
                If you are a student or an early-career therapist looking for supervision, tell us
                what you need and we’ll introduce you as places open.
              </p>
              <Link className="pill pill-dark" to="/clinical-supervision/find-a-supervisor">
                {"Get in touch "}
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </li>
            <li className="le-supervisor le-supervisor-invite">
              <p className="eyebrow">For supervisors</p>
              <h3>
                {"Supervise with "}
                <em>Auradeck.</em>
              </h3>
              <p className="le-focus">
                If you hold supervision for other therapists and would like to collaborate, we’d
                love to hear from you.
              </p>
              <Link className="pill pill-dark" to="/clinical-supervision/supervise">
                {"Get in touch "}
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </li>
          </ul>
        </div>
      </section>
      <section id="workshops" className="le-workshops" aria-labelledby="workshops-title">
        <div className="page-width">
          <div className="wkl-head">
            <div>
              <p className="eyebrow">Workshops</p>
              <h2 id="workshops-title">
                Learning <em>beyond borders.</em>
              </h2>
            </div>
            <div className="wkl-intro">
              <p className="wkl-lead" id="cross-cultural">Your clients bring cultures and contexts no textbook covers. These practical workshops help you meet them well.</p>
              <p>Dates are being confirmed. Register your interest and you&rsquo;ll hear first when places open.</p>
            </div>
          </div>
          <WorkshopCards />
          <div className="wk-cta">
            <p>Dates coming soon. Want to hear first?</p>
            <ContactLink className="pill pill-light" topic="workshop">
              {"Tell me when places open "}
              <ArrowRight aria-hidden="true" size={16} />
            </ContactLink>
          </div>
        </div>
      </section>
      <section className="co-invite le-invite" aria-labelledby="le-bridge-title">
        <img
          src="/images/lovable/cross-cultural.webp"
          width={736}
          height={1104}
          alt="Soft clouds and green trees seen through an open window"
          loading="lazy"
          decoding="async"
        />
        <div className="co-invite-shade" aria-hidden="true" />
        <div className="page-width co-invite-content">
          <p className="eyebrow">Learning meets practice</p>
          <h2 id="le-bridge-title">
            {"Take what you learn "}
            <br />
            <em>back to your practice.</em>
          </h2>
          <p className="closing-note">
            What you take from supervision belongs beside your notes. Practice Management keeps
            clients, encrypted notes, worksheets and invoices in one calm workspace.
          </p>
          <div className="button-row">
            <Link to="/practice-management" className="pill pill-light">
              {"Explore Practice Management "}
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <Link to="/house-of-therapists" className="pill pill-light">
              Visit House of Therapists
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
