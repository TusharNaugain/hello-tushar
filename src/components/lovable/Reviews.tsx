import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Clinician reviews after the three doors: soft, puffy speech bubbles with lilac quote marks.
 * Each bubble carries a small LinkedIn mark beside the name. Add a profile URL to `linkedin`
 * and the mark becomes a link to that profile.
 */
const REVIEWS: { quote: string; name: string; linkedin?: string }[] = [
  { quote: "I feel like I manifested this.", name: "Diya Sharan" },
  {
    quote:
      "Something about the design makes it so satisfying to use. I really need this for my practice.",
    name: "Lavaanya Gupta",
  },
  { quote: "It's very easy to use.", name: "Gopika Dalmia" },
];

/** The LinkedIn "in" mark, in LinkedIn blue. */
function LinkedInMark() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <rect width="24" height="24" rx="4" fill="#0A66C2" />
      <path
        fill="#fff"
        d="M7.1 9.6H4.7V19h2.4V9.6ZM5.9 5a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8ZM19.3 13.6c0-2.5-1.3-4.2-3.6-4.2-1.2 0-2 .6-2.4 1.3V9.6H11V19h2.4v-4.9c0-1.3.4-2.4 1.8-2.4 1.3 0 1.6 1.1 1.6 2.4V19h2.5v-5.4Z"
      />
    </svg>
  );
}

export function Reviews() {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: true });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () =>
      setEdge({
        start: el.scrollLeft <= 8,
        end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8,
      });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 20), behavior: "smooth" });
  };

  return (
    <section className="home-reviews" aria-labelledby="reviews-title">
      <div className="page-width">
        <div className="reviews-heading">
          <p className="eyebrow">From early access</p>
          <h2 id="reviews-title">
            What real clinicians
            <br />
            <em>are saying.</em>
          </h2>
        </div>
        <div className="reviews-carousel">
          <button
            type="button"
            className="reviews-arrow reviews-arrow-prev"
            aria-label="Previous reviews"
            onClick={() => step(-1)}
            hidden={edge.start && edge.end}
            disabled={edge.start}
          >
            <ChevronLeft aria-hidden="true" size={20} />
          </button>
          <ul ref={track} className="reviews-track">
            {REVIEWS.map((r) => (
              <li key={r.name} className="review-card">
                <figure className="review-bubble">
                  <span className="review-quote review-quote-open" aria-hidden="true">
                    “
                  </span>
                  <blockquote>
                    <p>{r.quote}</p>
                  </blockquote>
                  <span className="review-quote review-quote-close" aria-hidden="true">
                    ”
                  </span>
                  <figcaption>
                    <span className="review-avatar" aria-hidden="true">
                      {r.name[0]}
                    </span>
                    <span>
                      <span className="review-name">{r.name}</span>
                      <span className="review-meta">Early access</span>
                    </span>
                    {r.linkedin ? (
                      <a
                        className="review-in"
                        href={r.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${r.name} on LinkedIn`}
                      >
                        <LinkedInMark />
                      </a>
                    ) : (
                      <span className="review-in">
                        <LinkedInMark />
                      </span>
                    )}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="reviews-arrow reviews-arrow-next"
            aria-label="Next reviews"
            onClick={() => step(1)}
            hidden={edge.start && edge.end}
            disabled={edge.end}
          >
            <ChevronRight aria-hidden="true" size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
