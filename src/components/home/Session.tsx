import { ArrowRight } from "lucide-react";
import { DEMO_URL } from "@/lib/links";

/** Homepage hero: headline and calls to action over the sunlit room photo (no scroll animation). */
export function Session() {
  return (
    <section className="home-hero" aria-labelledby="hero-title">
      <img
        className="home-hero-photo"
        src="/images/hero-room.webp"
        width={1672}
        height={941}
        alt=""
        fetchPriority="high"
        decoding="async"
      />
      <div className="home-hero-shade" aria-hidden="true" />
      <div className="page-width home-hero-inner">
        <h1 id="hero-title">
          For the work
          <br />
          <em>behind the work.</em>
        </h1>
        <p className="session-what">Notes, scheduling, invoicing and community, in one calm workspace for therapists.</p>
        <p className="session-intro">
          Auradeck gives therapists a calm workspace for running a practice, colleagues to lean on and room to keep
          learning.
        </p>
        <div className="button-row">
          <a className="pill pill-light" href="https://app.getauradeck.com/request-access">
            {"Get early access "}
            <ArrowRight aria-hidden="true" size={16} />
          </a>
          <a className="pill pill-glass" href={DEMO_URL} target="_blank" rel="noopener noreferrer">
            Schedule a demo
          </a>
        </div>
        <p className="free-note">Free during early access</p>
      </div>
    </section>
  );
}
