import type React from "react";
// Markup ported from the Lovable preview of this project.
import { ArrowRight, ClipboardList, Sprout, Users } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { GrowthScene } from "@/components/home/GrowthScene";
import { HouseScene } from "@/components/home/HouseScene";
import { Session } from "@/components/home/Session";
import { Casement } from "./Casement";
import { DoorLink } from "./DoorLink";
import { HomeRooms } from "./HomeExtras";
import { DEMO_URL } from "@/lib/links";
import { NewsletterBlock } from "@/components/site/NewsletterBlock";
import { SessionRing } from "@/components/site/SessionRing";

export function HomePage() {
  return (
    <div className="auradeck-page theme-home">
      <Session />
      <SessionRing />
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
                  src="/images/lovable/practice-desk.webp"
                  width={960}
                  height={1200}
                  loading="lazy"
                  alt=""
                />
                <Casement />
                <div className="portal-shade" />
                <div className="portal-label">
                  <p className="eyebrow">
                    <ClipboardList aria-hidden="true" size={15} />
                    {"The technology"}
                  </p>
                  <h3>Practice Management</h3>
                  <span>
                    {"Step through: notes, scheduling, invoices "}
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
                  src="/images/lovable/community-circle-900.webp"
                  width={900}
                  height={506}
                  loading="lazy"
                  alt=""
                />
                <Casement />
                <div className="portal-shade" />
                <div className="portal-label">
                  <p className="eyebrow">
                    <Users aria-hidden="true" size={15} />
                    {"The people"}
                  </p>
                  <h3>House of Therapists</h3>
                  <span>
                    {"Step through: referrals, peers, rooms "}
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
                  src="/images/lovable/supervision-chairs.webp"
                  width={960}
                  height={1200}
                  loading="lazy"
                  alt=""
                />
                <Casement />
                <div className="portal-shade" />
                <div className="portal-label">
                  <p className="eyebrow">
                    <Sprout aria-hidden="true" size={15} />
                    {"The possibilities"}
                  </p>
                  <h3>Professional Development</h3>
                  <span>
                    {"Step through: supervision, workshops "}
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
            <div className="technology-actions">
              <a className="pill pill-light" href="https://app.getauradeck.com/request-access">
                {"Get early access "}
                <ArrowRight aria-hidden="true" size={16} />
              </a>
              <a className="pill pill-glass" href={DEMO_URL} target="_blank" rel="noopener noreferrer">
                Schedule a demo
              </a>
              <Link to="/practice-management" className="text-link">
                {"Explore Practice Management "}
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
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
      <div className="home-scene">
        <HouseScene />
      </div>
      <HomeRooms />
      <div className="home-scene">
        <GrowthScene />
      </div>
      <NewsletterBlock />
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
              {"Get early access "}
              <ArrowRight aria-hidden="true" size={16} />
            </a>
            <a className="pill pill-glass" href={DEMO_URL} target="_blank" rel="noopener noreferrer">
              Schedule a demo
              </a>
          </div>
        </div>
      </section>
    </div>
  );
}
