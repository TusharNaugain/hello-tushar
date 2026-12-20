// Markup ported from the Lovable preview of this project.
import { ArrowDown, ArrowRight } from "lucide-react";
import { HouseRooms } from "./HouseRooms";

// Google Form for "Join House of Therapists" (Form Pack, form 01).
const JOIN_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSeOeR-3nbjgkiH6PUAYZkOiMBWqI_W07J5GbPKWZhQccWmZ9w/viewform";

export function CommunityPage() {
  return (
    <div className="auradeck-page theme-practice">
      <section className="co-hero chapter-hero" aria-labelledby="community-title">
        <div className="page-width co-hero-grid chapter-hero-grid">
          <div className="chapter-hero-copy">
            <p className="eyebrow">Community · House of Therapists</p>
            <h1 id="community-title">
              Good work grows
              <br />
              <em>in good company.</em>
            </h1>
            <p className="lead">
              A professional community designed around meaningful relationships, referrals, peer
              learning and belonging.
            </p>
            <div className="button-row hero-actions">
              <a className="pill pill-light" href={JOIN_FORM_URL} target="_blank" rel="noopener noreferrer">
                {"Join House of Therapists "}
                <ArrowRight aria-hidden="true" size={16} />
              </a>
              <a className="text-link" href="#rooms">
                {"Explore the five rooms "}
                <ArrowDown aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
          <div className="co-hero-scene chapter-hero-visual">
            <img
              src="/images/lovable/community-circle.webp"
              srcSet="/images/lovable/community-circle-900.webp 900w, /images/lovable/community-circle.webp 1792w"
              width={1792}
              height={1008}
              sizes="(max-width: 800px) 400px, 34vw"
              fetchPriority="high"
              alt="Five different chairs gathered around a low table in a warm, sunlit room"
            />
          </div>
        </div>
      </section>
      <section id="rooms" className="co-rooms" aria-labelledby="rooms-title">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Five rooms · One house</p>
              <h2 id="rooms-title">
                Come inside.
                <br />
                <em>There’s room for you.</em>
              </h2>
            </div>
            <div className="pm-intro">
              <p className="lead">Every room has its own atmosphere and purpose.</p>
              <p className="body-copy">Choose a room to see who it’s for and how to take part.</p>
            </div>
          </div>
          <HouseRooms />
        </div>
      </section>
      <section className="co-invite" aria-labelledby="co-closing-title">
        <img
          src="/images/lovable/connection.webp"
          width={640}
          height={1136}
          alt="A lone bench by a calm lake under a tall pine at golden hour"
          loading="lazy"
          decoding="async"
        />
        <div className="co-invite-shade" aria-hidden="true" />
        <div className="page-width co-invite-content">
          <h2 id="co-closing-title">
            {"There’s a chair "}
            <em>with your name on it.</em>
          </h2>
          <div className="button-row">
            <a className="pill pill-light" href={JOIN_FORM_URL} target="_blank" rel="noopener noreferrer">
              {"Join House of Therapists "}
              <ArrowRight aria-hidden="true" size={16} />
            </a>
            <a
              className="pill pill-glass"
              href="mailto:hello@getauradeck.com?subject=House%20of%20Therapists"
            >
              Write to us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
