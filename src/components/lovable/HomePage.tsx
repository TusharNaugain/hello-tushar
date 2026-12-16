// Markup ported from the Lovable preview of this project.
import { ArrowDown, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { DoorLink } from "./DoorLink";

export function HomePage() {
  return (
    <div className="auradeck-page">
      <section className="opening" aria-labelledby="hero-title">
        <div className="opening-scene">
          <img
            className="opening-image"
            src="/images/lovable/hero-purple.jpg"
            width={701}
            height={549}
            fetchPriority="high"
            alt="A warm sunlit room with royal purple arches, a full-length sheer curtain falling softly to the floor and a chair overlooking the ocean"
          />
        </div>
        <div className="opening-content page-width">
          <div className="opening-copy">
            <p className="eyebrow opening-eyebrow">A world built around therapists</p>
            <h1 id="hero-title">
              For the work
              <br />
              <em>behind the work.</em>
            </h1>
            <p className="opening-intro">
              Auradeck gives therapists a calm workspace for running a practice, colleagues to lean
              on and room to keep learning.
            </p>
            <div className="button-row">
              <Link to="/practice-management" className="pill pill-light">
                {"Explore Practice Management "}
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
              <a className="text-link" href="#three-doors">
                {"Take a look around "}
                <ArrowDown aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>
      <section id="three-doors" className="pathways-section" aria-labelledby="pathways-title">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Three ways in</p>
              <h2 id="pathways-title">
                Three doors.
                <br />
                <em>One world.</em>
              </h2>
            </div>
            <div className="section-intro">
              <p>Start with the one you need most. The others are only a step away.</p>
            </div>
          </div>
          <div className="pathway-grid">
            <DoorLink
              to="/practice-management"
              className="pathway pathway-0"
              aria-label="Enter Practice Management"
            >
              <div className="portal">
                <img
                  src="/images/lovable/door-practice.webp"
                  width={736}
                  height={1104}
                  loading="lazy"
                  alt=""
                />
                <div className="portal-shade" />
                <span className="portal-number">01</span>
                <div className="portal-label">
                  <p className="eyebrow">The technology</p>
                  <h3>Practice Management</h3>
                  <span>
                    {"Step through "}
                    <ArrowRight aria-hidden="true" size={18} />
                  </span>
                </div>
              </div>
              <p className="pathway-caption">More space for the work that matters.</p>
            </DoorLink>
            <DoorLink
              to="/house-of-therapists"
              className="pathway pathway-1"
              aria-label="Enter House of Therapists"
            >
              <div className="portal">
                <img
                  src="/images/lovable/door-community.webp"
                  width={640}
                  height={1136}
                  loading="lazy"
                  alt=""
                />
                <div className="portal-shade" />
                <span className="portal-number">02</span>
                <div className="portal-label">
                  <p className="eyebrow">The people</p>
                  <h3>House of Therapists</h3>
                  <span>
                    {"Step through "}
                    <ArrowRight aria-hidden="true" size={18} />
                  </span>
                </div>
              </div>
              <p className="pathway-caption">A professional world to belong to.</p>
            </DoorLink>
            <DoorLink
              to="/clinical-supervision"
              className="pathway pathway-2"
              aria-label="Enter Professional Development"
            >
              <div className="portal">
                <img
                  src="/images/lovable/door-learning.webp"
                  width={736}
                  height={1307}
                  loading="lazy"
                  alt=""
                />
                <div className="portal-shade" />
                <span className="portal-number">03</span>
                <div className="portal-label">
                  <p className="eyebrow">The possibilities</p>
                  <h3>Professional Development</h3>
                  <span>
                    {"Step through "}
                    <ArrowRight aria-hidden="true" size={18} />
                  </span>
                </div>
              </div>
              <p className="pathway-caption">Room for everything still ahead.</p>
            </DoorLink>
          </div>
        </div>
      </section>
      <section className="technology-section" aria-labelledby="technology-title">
        <div className="page-width">
          <p className="eyebrow">01 · Space for your practice</p>
          <h2 id="technology-title">
            Technology that
            <br />
            <em>makes room for people.</em>
          </h2>
          <div className="technology-intro">
            <p className="body-copy">
              Clients, scheduling, private notes, intake, invoicing and reminders, in one workspace
              shaped around the rhythm of a therapy practice.
            </p>
            <Link to="/practice-management" className="text-link">
              {"Explore Practice Management "}
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <figure className="workspace-preview">
            <figcaption>
              <span>Auradeck · Practice workspace</span>
              <span className="preview-badge">A glimpse inside</span>
            </figcaption>
            <picture>
              {/* Still frame for visitors who prefer reduced motion. */}
              <source
                media="(prefers-reduced-motion: reduce)"
                srcSet="/images/animated-saas-still.png"
              />
              <img
                src="/images/animated-saas.gif"
                alt="Animated preview of the Auradeck practice workspace."
                width={3840}
                height={2160}
                loading="lazy"
                decoding="async"
              />
            </picture>
          </figure>
        </div>
      </section>
      <section className="growth-section" aria-labelledby="growth-title">
        <div className="page-width">
          <p className="eyebrow">02 · Space for possibility</p>
          <div className="growth-heading">
            <h2 id="growth-title">
              {"Room to "}
              <em>grow.</em>
            </h2>
            <p className="body-copy">
              For the practitioner you are.
              <br />
              And the one you’re becoming.
            </p>
          </div>
          <div className="growth-grid">
            <Link to="/clinical-supervision" className="growth-card">
              <img
                src="/images/lovable/supervision-light.webp"
                width={736}
                height={1104}
                loading="lazy"
                alt="An open architectural space in warm afternoon light"
              />
              <div>
                <h3>Clinical supervision</h3>
                <p>One-to-one or in small groups, with supervisors we work alongside.</p>
                <span className="text-link">
                  {"Meet the supervisors "}
                  <ArrowRight aria-hidden="true" size={16} />
                </span>
              </div>
            </Link>
            <Link to="/clinical-supervision" hash="workshops" className="growth-card">
              <img
                src="/images/lovable/cross-cultural.webp"
                width={736}
                height={1104}
                loading="lazy"
                alt="A sunlit landscape seen from a window"
              />
              <div>
                <h3>Cross-cultural learning</h3>
                <p>Workshops and professional exchange across contexts, traditions and cultures.</p>
                <span className="text-link">
                  {"See upcoming workshops "}
                  <ArrowRight aria-hidden="true" size={16} />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>
      <section className="invitation" aria-labelledby="invitation-title">
        <img
          src="/images/lovable/closing-run.webp"
          width={736}
          height={1104}
          loading="lazy"
          alt="A person in white running across windswept grass under a deep blue sky"
        />
        <div className="invitation-shade" />
        <div className="page-width invitation-content">
          <h2 id="invitation-title">
            {"There is more to your work. "}
            <br />
            <em>There should be more for you, too.</em>
          </h2>
          <p>Auradeck is free during early access.</p>
          <div className="button-row">
            <a className="pill pill-light" href="https://app.getauradeck.com/request-access">
              {"Request beta access "}
              <ArrowRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
