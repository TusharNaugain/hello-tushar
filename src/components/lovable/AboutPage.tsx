// Markup ported from the Lovable preview of this project.
import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { track } from "@/lib/newsletter";
import { useEffect } from "react";
import { ContactLink } from "@/components/site/ContactLink";

export function AboutPage() {
  useEffect(() => {
    // The double opt-in email links back with ?confirmed=1.
    if (new URLSearchParams(window.location.search).get("confirmed") === "1") track("newsletter_confirmed");
  }, []);
  return (
    <div className="auradeck-page theme-about">
      <section className="ab-hero" aria-labelledby="about-title">
        <div className="page-width">
          <p className="eyebrow">About Auradeck</p>
          <h1 id="about-title">
            Where Auradeck
            <br />
            <em>began.</em>
          </h1>
          <p className="lead">
            We’re building Auradeck for the parts of a therapist’s working life that happen outside
            the session.
          </p>
        </div>
      </section>
      <section className="ab-letter abx-letter-scene" aria-labelledby="letter-title">
        {/* The sunlit room sits behind the founder's note, so the sheet rests on a scene. */}
        <div className="abx-letter-bg" aria-hidden="true">
          <img
            src="/images/lovable/gathering-room.webp"
            srcSet="/images/lovable/gathering-room-900.webp 900w, /images/lovable/gathering-room.webp 1792w"
            width={1792}
            height={1008}
            sizes="100vw"
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="page-width ab-letter-grid abx-letter">
          <div className="ab-letter-heading">
            <h2 id="letter-title">
              <span className="abx-letter-a">A</span>
              {" note from our "}
              <em>Founder.</em>
            </h2>
          </div>
          <div className="abx-note">
            <span className="abx-pin" aria-hidden="true" />
          <div className="ab-letter-body abx-sheet">
            <p>
              When I was training to become a psychologist, I spent years learning how to support
              people. Very little of that training prepared me for what it meant to build a
              practice, find the right supervision, navigate professional relationships or even
              figure out how much to charge for a session.
            </p>
            <p>
              When I started practising, I realised how much of being a therapist involved figuring
              things out on your own.
            </p>
            <p>
              I began speaking to other therapists, at different stages of their careers, and found
              that many of us were asking the same questions. We were managing our practices across
              multiple tools, looking for referrals in scattered WhatsApp groups and relying on
              personal connections to find meaningful learning opportunities.
            </p>
            <p>I kept wondering what it would look like if someone brought all of this together.</p>
            <p className="ab-letter-turn">That’s where Auradeck began.</p>
            <p>
              I wanted to build something I wish I had when I was starting out, and something I
              would continue to find valuable ten years into my practice. A place where therapists
              could manage their work, find their people and continue learning from professionals
              across the world.
            </p>
            <p>
              My hope is that, wherever you are in your journey as a therapist, you feel a little
              less alone in figuring it all out.
            </p>
            <div className="abx-founder">
              <span className="abx-monogram" aria-hidden="true">KA</span>
              <span>
                <strong>Khushi Agarwal</strong>
                <span>Psychologist and founder</span>
              </span>
            </div>
          </div>
          </div>
        </div>
      </section>
      <section className="ab-pillars" aria-labelledby="parts-title">
        <div className="page-width">
          <p className="eyebrow">Auradeck today</p>
          <h2 id="parts-title">
            {"What we’re "}
            <em>building.</em>
          </h2>
          <div className="ab-pillar-list abx-pillars">
            <Link to="/practice-management" className="ab-pillar">
              <span className="ab-pillar-number">01</span>
              <img
                src="/images/lovable/door-practice.webp"
                width={736}
                height={1104}
                loading="lazy"
                alt=""
              />
              <span className="ab-pillar-copy">
                <span className="ab-pillar-badge">Where we started</span>
                <h3>Practice Management</h3>
                <p>For the operational side of practice: clients, notes, invoices.</p>
                <span className="abx-pillar-link">Explore Practice</span>
              </span>
              <span className="ab-pillar-arrow" aria-hidden="true">
                <ArrowRight aria-hidden="true" size={19} />
              </span>
            </Link>
            <Link to="/house-of-therapists" className="ab-pillar">
              <span className="ab-pillar-number">02</span>
              <img
                src="/images/lovable/door-community.webp"
                width={640}
                height={1136}
                loading="lazy"
                alt=""
              />
              <span className="ab-pillar-copy">
                <h3>House of Therapists</h3>
                <p>For community and referrals, among people who get the work.</p>
                <span className="abx-pillar-link">Visit the Community</span>
              </span>
              <span className="ab-pillar-arrow" aria-hidden="true">
                <ArrowRight aria-hidden="true" size={19} />
              </span>
            </Link>
            <Link to="/clinical-supervision" className="ab-pillar">
              <span className="ab-pillar-number">03</span>
              <img
                src="/images/lovable/door-learning.webp"
                width={736}
                height={1307}
                loading="lazy"
                alt=""
              />
              <span className="ab-pillar-copy">
                <h3>Professional Development</h3>
                <p>For supervision and training, when you are ready to grow.</p>
                <span className="abx-pillar-link">See Learning</span>
              </span>
              <span className="ab-pillar-arrow" aria-hidden="true">
                <ArrowRight aria-hidden="true" size={19} />
              </span>
            </Link>
          </div>
        </div>
      </section>
      <section
        className="invitation invitation-dusk invitation-flowers"
        aria-labelledby="about-closing-title"
      >
        <img
          src="/images/lovable/closing-flowers.jpg"
          width={555}
          height={1200}
          loading="lazy"
          alt="Softly blurred pink and white flowers among deep green leaves"
        />
        <div className="invitation-shade" />
        <div className="page-width invitation-content">
          <h2 id="about-closing-title">
            {"Tell us what would "}
            <br />
            <em>make the work lighter.</em>
          </h2>
          <p>We’re building Auradeck with therapists, and we read every message.</p>
          <div className="button-row">
            <ContactLink className="pill pill-light" topic="general">
              {"Write to us "}
              <ArrowRight aria-hidden="true" size={16} />
            </ContactLink>
            <a className="pill pill-glass" href="https://app.getauradeck.com/request-access">
              Get early access
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
