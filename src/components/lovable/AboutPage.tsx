// Markup ported from the Lovable preview of this project.
import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { NewsletterBlock } from "@/components/site/NewsletterBlock";
import { track } from "@/lib/newsletter";
import { useEffect } from "react";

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
            Built around
            <br />
            <em>the whole of it.</em>
          </h1>
          <p className="lead">
            We’re building Auradeck for the parts of a therapist’s working life that happen outside
            the session.
          </p>
          <div className="ab-hero-scene">
            <img
              src="/images/lovable/gathering-room.webp"
              srcSet="/images/lovable/gathering-room-900.webp 900w, /images/lovable/gathering-room.webp 1792w"
              width={1792}
              height={1008}
              sizes="(max-width: 1300px) 90vw, 1180px"
              fetchPriority="high"
              alt="Three chairs gathered around a low table in a sunlit room of rose arches open to the sea"
            />
          </div>
        </div>
      </section>
      <section className="ab-letter" aria-labelledby="letter-title">
        <div className="page-width ab-letter-grid">
          <div className="ab-letter-heading">
            <p className="eyebrow">A note from our founder</p>
            <h2 id="letter-title">
              {"Where Auradeck "}
              <em>began.</em>
            </h2>
          </div>
          <div className="ab-letter-body">
            <p className="lead">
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
            <p className="ab-letter-sign">
              <strong>Khushi Agarwal</strong>
              <span>Founder, Auradeck</span>
            </p>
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
          <div className="ab-pillar-list">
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
                <p>For the operational side of practice.</p>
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
                <p>For community and referrals.</p>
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
                <p>For supervision and training.</p>
              </span>
              <span className="ab-pillar-arrow" aria-hidden="true">
                <ArrowRight aria-hidden="true" size={19} />
              </span>
            </Link>
          </div>
        </div>
      </section>
      <NewsletterBlock />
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
            <a
              className="pill pill-light"
              href="mailto:hello@getauradeck.com?subject=A%20note%20for%20the%20Auradeck%20team"
            >
              {"Write to us "}
              <ArrowRight aria-hidden="true" size={16} />
            </a>
            <a className="pill pill-glass" href="https://app.getauradeck.com/request-access">
              Request beta access
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
