import type React from "react";
// Markup ported from the Lovable preview of this project.
import { ArrowDown, ArrowRight, CalendarDays, MapPin, User, Users } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function LearningPage() {
  return (
    <div className="auradeck-page theme-learning">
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
              <a className="text-link" href="#workshops">
                {"Learning beyond textbooks "}
                <ArrowDown aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
          <div className="le-hero-scenes chapter-hero-visual">
            <figure>
              <div className="le-hero-scene">
                <img
                  src="/images/lovable/supervision-chairs.webp"
                  srcSet="/images/lovable/supervision-chairs-640.webp 640w, /images/lovable/supervision-chairs.webp 960w"
                  width={960}
                  height={1200}
                  sizes="(max-width: 800px) 200px, 17vw"
                  fetchPriority="high"
                  alt="Two armchairs angled toward each other beside a rose arch open to the sea, with cups and an open notebook between them"
                />
              </div>
              <figcaption>Clinical supervision</figcaption>
            </figure>
            <figure>
              <div className="le-hero-scene">
                <img
                  src="/images/lovable/cross-cultural.webp"
                  width={736}
                  height={1104}
                  sizes="(max-width: 800px) 200px, 17vw"
                  fetchPriority="high"
                  alt="A sunlit landscape seen through an open window"
                />
              </div>
              <figcaption>Learning beyond textbooks</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section id="supervision" className="le-formats" aria-labelledby="formats-title">
        <div className="page-width">
          <p className="eyebrow">Clinical supervision</p>
          <h2 id="formats-title">
            Two ways
            <br />
            <em>to be held.</em>
          </h2>
          <ul className="le-format-list">
            <li>
              <span className="pm-feature-icon" aria-hidden="true">
                <User aria-hidden="true" size={19} />
              </span>
              <h3>Individual supervision</h3>
              <p>
                One-to-one supervision focused on your cases, your development and the particular
                demands of your practice.
              </p>
            </li>
            <li>
              <span className="pm-feature-icon" aria-hidden="true">
                <Users aria-hidden="true" size={19} />
              </span>
              <h3>Group supervision</h3>
              <p>
                Small groups that learn from each other’s work, guided by a supervisor. Formats and
                availability will vary; we’ll share what’s open as it becomes available.
              </p>
            </li>
          </ul>
        </div>
      </section>
      <section id="supervisors" className="le-supervisors" aria-labelledby="supervisors-title">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow">In collaboration with Auradeck</p>
              <h2 id="supervisors-title">
                The supervisors
                <br />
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
              <div className="le-portrait" aria-hidden="true">
                <img src="/images/scenes/supervision-one-to-one.svg" alt="" loading="lazy" decoding="async" />
              </div>
              <p className="eyebrow">Profile coming soon</p>
              <h3>To be announced</h3>
              <p className="le-credentials">Credentials and registration</p>
              <p className="le-focus">Approach and areas of focus will appear here.</p>
              <ul className="le-tags">
                <li>Individual</li>
                <li>Group</li>
              </ul>
            </li>
            <li className="le-supervisor">
              <div className="le-portrait" aria-hidden="true">
                <img src="/images/scenes/supervision-reflection.svg" alt="" loading="lazy" decoding="async" />
              </div>
              <p className="eyebrow">Profile coming soon</p>
              <h3>To be announced</h3>
              <p className="le-credentials">Credentials and registration</p>
              <p className="le-focus">Approach and areas of focus will appear here.</p>
              <ul className="le-tags">
                <li>Individual</li>
              </ul>
            </li>
            <li className="le-supervisor">
              <div className="le-portrait" aria-hidden="true">
                <img src="/images/scenes/supervision-circle.svg" alt="" loading="lazy" decoding="async" />
              </div>
              <p className="eyebrow">Profile coming soon</p>
              <h3>To be announced</h3>
              <p className="le-credentials">Credentials and registration</p>
              <p className="le-focus">Approach and areas of focus will appear here.</p>
              <ul className="le-tags">
                <li>Group</li>
              </ul>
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
              <a
                className="pill pill-dark"
                href="mailto:hello@getauradeck.com?subject=Supervising%20with%20Auradeck"
              >
                {"Get in touch "}
                <ArrowRight aria-hidden="true" size={16} />
              </a>
            </li>
          </ul>
        </div>
      </section>
      <section id="workshops" className="le-workshops" aria-labelledby="workshops-title">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Workshops · Learning beyond textbooks</p>
              <h2 id="workshops-title">
                Learning
                <br />
                <em>beyond textbooks.</em>
              </h2>
            </div>
            <div className="pm-intro">
              <p className="lead">New perspectives, shared across cultures.</p>
              <ul className="le-intro-points">
                <li>Practical workshops and peer exchange across diverse cultural and clinical contexts.</li>
                <li>Dates are being confirmed.</li>
                <li>Register your interest and you’ll hear first when places open.</li>
              </ul>
            </div>
          </div>
          <p className="eyebrow le-calendar-label">Upcoming workshops</p>
          <ul className="le-workshop-list">
            <li className="le-workshop">
              <p className="le-date" style={{ "--le-img": "url(/images/scenes/workshop-online.svg)" } as React.CSSProperties}>
                <strong>TBA</strong>
                <span>Date</span>
              </p>
              <div className="le-workshop-copy">
                <h3>Workshop to be announced</h3>
                <p>Facilitator to be confirmed</p>
              </div>
              <ul className="le-workshop-meta">
                <li>
                  <MapPin aria-hidden="true" size={14} />
                  Online
                </li>
                <li>
                  <CalendarDays aria-hidden="true" size={14} />
                  Duration and fee to follow
                </li>
              </ul>
              <a
                className="pill pill-glass"
                href="mailto:hello@getauradeck.com?subject=Workshop%20interest"
              >
                Register interest
              </a>
            </li>
            <li className="le-workshop">
              <p className="le-date" style={{ "--le-img": "url(/images/scenes/workshop-in-person.svg)" } as React.CSSProperties}>
                <strong>TBA</strong>
                <span>Date</span>
              </p>
              <div className="le-workshop-copy">
                <h3>Workshop to be announced</h3>
                <p>Facilitator to be confirmed</p>
              </div>
              <ul className="le-workshop-meta">
                <li>
                  <MapPin aria-hidden="true" size={14} />
                  In person · City
                </li>
                <li>
                  <CalendarDays aria-hidden="true" size={14} />
                  Duration and fee to follow
                </li>
              </ul>
              <a
                className="pill pill-glass"
                href="mailto:hello@getauradeck.com?subject=Workshop%20interest"
              >
                Register interest
              </a>
            </li>
            <li className="le-workshop">
              <p className="le-date" style={{ "--le-img": "url(/images/scenes/workshop-series.svg)" } as React.CSSProperties}>
                <strong>TBA</strong>
                <span>Date</span>
              </p>
              <div className="le-workshop-copy">
                <h3>Workshop to be announced</h3>
                <p>Facilitator to be confirmed</p>
              </div>
              <ul className="le-workshop-meta">
                <li>
                  <MapPin aria-hidden="true" size={14} />
                  Online series
                </li>
                <li>
                  <CalendarDays aria-hidden="true" size={14} />
                  Duration and fee to follow
                </li>
              </ul>
              <a
                className="pill pill-glass"
                href="mailto:hello@getauradeck.com?subject=Workshop%20interest"
              >
                Register interest
              </a>
            </li>
          </ul>
        </div>
      </section>
      <section className="page-closing le-closing" aria-labelledby="le-bridge-title">
        <div className="page-width">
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
            <Link to="/house-of-therapists" className="pill pill-glass">
              Visit the Community
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
