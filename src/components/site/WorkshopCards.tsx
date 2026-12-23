import { useState } from "react";

/**
 * Professional Development workshops: three real photographs side by side. The open panel is
 * wider and shows its line; hover, focus or tap opens another. On phones they simply stack.
 * The width change is a CSS transition, turned off under prefers-reduced-motion.
 */
const WORKSHOPS = [
  {
    n: "01",
    format: "Online",
    title: "From your own room",
    text: "Live, small groups. Bring your questions.",
    img: "/images/wk-online-home.jpg",
    alt: "A therapist at her kitchen table with a laptop and a notebook",
    pos: "50% 62%",
  },
  {
    n: "02",
    format: "In person",
    title: "In a room together",
    text: "Small meet-ups in your city.",
    img: "/images/house-gathering.webp",
    alt: "Colleagues laughing together in a warm, book-lined room",
    pos: "40% 50%",
  },
  {
    n: "03",
    format: "Series",
    title: "Over a few weeks",
    text: "One theme, the same faces each week.",
    img: "/images/le-group-supervision.webp",
    alt: "A small group sitting in a circle in a sunlit living room",
    pos: "50% 50%",
  },
] as const;

export function WorkshopCards() {
  const [open, setOpen] = useState(0);
  return (
    <ul className="wk-panels">
      {WORKSHOPS.map((w, i) => (
        <li
          key={w.n}
          className={`wk-panel${open === i ? " is-open" : ""}`}
          onMouseEnter={() => setOpen(i)}
          onFocus={() => setOpen(i)}
          onClick={() => setOpen(i)}
          tabIndex={0}
          aria-expanded={open === i}
        >
          <img src={w.img} alt={w.alt} loading="lazy" decoding="async" style={{ objectPosition: w.pos }} />
          <div className="wk-panel-shade" aria-hidden="true" />
          <div className="wk-panel-copy">
            <p className="wk-panel-format">
              <span>{w.n}</span>
              {w.format}
            </p>
            <h3>{w.title}</h3>
            <p className="wk-panel-text">{w.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
