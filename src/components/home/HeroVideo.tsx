import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { DEMO_URL } from "@/lib/links";

/**
 * The home hero: the line and the two buttons on the left, and the short film on the right: a therapist
 * surrounded by scattered tools, one click on Auradeck, and everything settles into one calm card.
 * It plays muted and on a loop. For visitors who prefer reduced motion it stays on its first frame, with controls.
 */
export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      v.controls = true;
      return;
    }
    void v.play().catch(() => {
      /* autoplay can be refused (data saver, low power); the poster frame stays */
    });
  }, []);

  return (
    <section className="home-hero" aria-labelledby="hero-title">
      <div className="page-width home-hero-grid">
        <div className="home-hero-copy">
          <p className="eyebrow">A world built around therapists</p>
          <h1 id="hero-title">
            For the work
            <br />
            <em>behind the work.</em>
          </h1>
          <p className="session-what">Notes, scheduling, invoicing and community, in one digital platform for therapists.</p>
          <p className="session-intro">
            Auradeck gives therapists a simple workspace for running a practice, colleagues to lean on and room to keep
            learning.
          </p>
          <div className="button-row">
            <a className="pill pill-light" href="https://app.getauradeck.com/request-access">
              {"Get early access "}
              <ArrowRight aria-hidden="true" size={16} />
            </a>
            <a className="pill pill-light" href={DEMO_URL} target="_blank" rel="noopener noreferrer">
              Schedule a demo
            </a>
          </div>
          <p className="free-note">Free during early access</p>
        </div>
        <div className="home-hero-media">
          <video
            ref={video}
            src="/videos/auradeck-hero.mp4"
            poster="/videos/auradeck-hero-poster.webp"
            width={848}
            height={480}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label="A therapist surrounded by scattered tools clicks Auradeck, and everything settles into one calm workspace"
          />
        </div>
      </div>
    </section>
  );
}
