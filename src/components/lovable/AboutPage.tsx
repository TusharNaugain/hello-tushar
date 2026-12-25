// About page, rebuilt to follow the reference About (softflow-landing-echo /about):
// hero, the founder's note, why we exist, the three doors, and a closing invitation.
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

      <section className="abn-letter" aria-labelledby="letter-title">
        <div className="page-width abn-letter-grid">
          <div className="abn-letter-head">
            <p className="eyebrow">A note from our founder</p>
            <h2 id="letter-title">
              Where Auradeck <em>began.</em>
            </h2>
            <div className="abn-founder">
              <span className="abn-monogram" aria-hidden="true">KA</span>
              <span>
                <strong>Khushi Agarwal</strong>
                <span>Founder</span>
                <a href="https://www.linkedin.com/in/khushi-agarwal-4242661aa/" target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </span>
            </div>
          </div>
          <div className="abn-letter-body">
            <p className="abn-letter-open">
              {"\u201C"}When I was training to become a psychologist, I spent years learning how to support people. Very little
              of that training prepared me for what it meant to build a practice, find the right supervision, navigate
              professional relationships or even figure out how much to charge for a session.{"\u201D"}
            </p>
            <p>When I started practising, I realised how much of being a therapist involved figuring things out on your own.</p>
            <p>
              I began speaking to other therapists, at different stages of their careers, and found that many of us
              were asking the same questions. We were managing our practices across multiple tools, looking for
              referrals in scattered WhatsApp groups and relying on personal connections to find meaningful learning
              opportunities.
            </p>
            <p>I kept wondering what it would look like if someone brought all of this together.</p>
            <p className="abn-letter-turn">That’s where Auradeck began.</p>
            <p>
              I wanted to build something I wish I had when I was starting out, and something I would continue to find
              valuable ten years into my practice. A place where therapists could manage their work, find their people
              and continue learning from professionals across the world.
            </p>
            <p>
              My hope is that, wherever you are in your journey as a therapist, you feel a little less alone in
              figuring it all out.
            </p>
            <p className="abn-letter-sign">Khushi</p>
          </div>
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
            <a className="pill pill-light" href="https://app.getauradeck.com/request-access">
              Get early access
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
