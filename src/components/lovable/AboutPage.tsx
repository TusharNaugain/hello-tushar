// About page, rebuilt to follow the reference About (softflow-landing-echo /about):
// hero, why we exist, the three doors, where it begins (Practice Management), and a closing invitation.
import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { track } from "@/lib/newsletter";
import { useEffect } from "react";
import { ContactLink } from "@/components/site/ContactLink";

const DOORS = [
  {
    to: "/practice-management",
    n: "01",
    title: "Practice Management",
    line: "For the operational side of practice.",
    img: "/images/lovable/practice-desk-640.webp",
    tag: "The heart of Auradeck",
  },
  {
    to: "/house-of-therapists",
    n: "02",
    title: "House of Therapists",
    line: "For community and referrals.",
    img: "/images/lovable/community-circle-900.webp",
  },
  {
    to: "/clinical-supervision",
    n: "03",
    title: "Professional Development",
    line: "For supervision and training.",
    img: "/images/lovable/supervision-chairs-640.webp",
  },
] as const;

export function AboutPage() {
  useEffect(() => {
    // The double opt-in email links back with ?confirmed=1.
    if (new URLSearchParams(window.location.search).get("confirmed") === "1") track("newsletter_confirmed");
  }, []);

  return (
    <div className="auradeck-page theme-about abn">
      <section className="abn-hero" aria-labelledby="about-title">
        <div className="page-width abn-hero-copy">
          <p className="eyebrow">About Auradeck</p>
          <h1 id="about-title">
            Built around
            <br />
            <em>the whole of it.</em>
          </h1>
          <p className="abn-lede">
            Auradeck is a technology-led ecosystem building the infrastructure that supports therapists throughout
            their professional journeys.
          </p>
        </div>
        <div className="abn-hero-arch">
          <img
            src="/images/lovable/gathering-room.webp"
            srcSet="/images/lovable/gathering-room-900.webp 900w, /images/lovable/gathering-room.webp 1792w"
            sizes="(max-width: 1300px) 92vw, 1200px"
            width={1792}
            height={1008}
            fetchPriority="high"
            alt="Three chairs gathered around a low table in a sunlit room of rose arches open to the sea"
          />
        </div>
      </section>

      <section className="abn-why" aria-labelledby="why-title">
        <div className="page-width abn-why-grid">
          <div>
            <p className="eyebrow">Why we exist</p>
            <h2 id="why-title">
              Therapists give their full attention <em>to others.</em>
            </h2>
          </div>
          <div className="abn-why-copy">
            <p>
              The work around the work, the administration, the isolation, the search for supervision and learning,
              too often falls to them alone.
            </p>
            <p className="abn-why-turn">
              Auradeck brings technology, connection and growth together so that a therapist’s professional life has
              a home.
            </p>
          </div>
        </div>
      </section>

      <section className="abn-doors" aria-labelledby="doors-title">
        <div className="page-width">
          <p className="eyebrow">Three doors · One world</p>
          <h2 id="doors-title">Technology. Connection. Growth.</h2>
          <ul className="abn-door-list">
            {DOORS.map((d) => (
              <li key={d.to}>
                <Link to={d.to} className="abn-door">
                  <span className="abn-door-n">{d.n}</span>
                  <span className="abn-door-img" aria-hidden="true">
                    <img src={d.img} alt="" loading="lazy" decoding="async" />
                  </span>
                  <span className="abn-door-copy">
                    {"tag" in d && <span className="abn-door-tag">{d.tag}</span>}
                    <span className="abn-door-title">{d.title}</span>
                    <span className="abn-door-line">{d.line}</span>
                  </span>
                  <span className="abn-door-arrow" aria-hidden="true">
                    <ArrowRight size={20} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="abn-heart" aria-labelledby="heart-title">
        <div className="page-width abn-heart-grid">
          <figure className="abn-heart-shot">
            <figcaption>
              <span>Auradeck · Practice workspace</span>
              <span className="preview-badge">A glimpse inside</span>
            </figcaption>
            <img
              src="/images/workspace-dashboard.png"
              width={1920}
              height={1080}
              loading="lazy"
              decoding="async"
              alt="Preview of the Auradeck practice management workspace"
            />
          </figure>
          <div className="abn-heart-copy">
            <p className="eyebrow">Where it begins · Practice Management</p>
            <h2 id="heart-title">
              You’re a therapist.
              <br />
              <em>Not an admin.</em>
            </h2>
            <p>
              One calm workspace to run an independent therapy practice in India. Auradeck takes care of the work
              behind the work, so you can stay focused on the work that matters.
            </p>
            <div className="button-row">
              <Link to="/practice-management" className="pill pill-light">
                {"Explore Practice Management "}
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
              <a className="text-link" href="https://app.getauradeck.com/request-access">
                {"Get early access "}
                <ArrowRight aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="invitation abn-closing" aria-labelledby="about-closing-title">
        <img
          src="/images/lovable/closing-run.webp"
          width={736}
          height={1104}
          loading="lazy"
          alt="A person in white running across windswept grass under a deep blue sky"
        />
        <div className="invitation-shade" />
        <div className="page-width invitation-content">
          <p className="eyebrow">Building Auradeck with therapists</p>
          <h2 id="about-closing-title">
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
          </div>
        </div>
      </section>
    </div>
  );
}
