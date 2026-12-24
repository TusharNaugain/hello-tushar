import { Link } from "@tanstack/react-router";
import {
  Armchair,
  ArrowRight,
  CalendarDays,
  Handshake,
  MessagesSquare,
  Sprout,
} from "lucide-react";
import { useEffect, useState } from "react";

// "Join House of Therapists" opens the site's own application form.

const rooms = [
  {
    name: "The Referral Circle",
    short: "Thoughtful referrals, with the right fit.",
    icon: Handshake,
    offers:
      "A trusted space to refer clients to colleagues whose approach, availability and specialisms fit.",
    forWho: "Practising therapists who need to refer a client or can receive referrals within their scope.",
    join: "Join House of Therapists, share your areas of practice and start receiving and making referrals.",
  },
  {
    name: "The Roundtable",
    short: "Cases, ethics and practice, held in confidence.",
    icon: MessagesSquare,
    offers: "Peer conversations on cases, ethics and practice, held with care and confidentiality.",
    forWho: "Therapists who want to reflect on clinical work with peers across therapeutic orientations.",
    join: "Members can join scheduled roundtables or propose a theme.",
  },
  {
    name: "The Events Courtyard",
    short: "Talks, gatherings and time together.",
    icon: CalendarDays,
    offers: "Gatherings, talks and community events, online and in person.",
    forWho: "Therapists and trainees looking for professional learning, and colleagues who organise it.",
    join: "Events are announced to members first; RSVP from your invitation.",
  },
  {
    name: "The Early Career Studio",
    short: "Support for the first years of practice.",
    icon: Sprout,
    offers: "Guidance, community and practical support for the first years of practice.",
    forWho: "Trainees, recent graduates and therapists in the first few years of practice.",
    join: "Select ‘Early career’ when you join the House.",
  },
  {
    name: "The Practitioners’ Lounge",
    short: "Rest, reflection and exchange.",
    icon: Armchair,
    offers: "A quieter room for experienced practitioners to rest, reflect and exchange.",
    forWho: "Experienced therapists, supervisors and practice leads who want to stay connected with peers.",
    join: "Open to members with established practices.",
  },
];

export function HouseRooms() {
  const [active, setActive] = useState(0);
  const room = rooms[active]!;

  // Arriving from the home page: /house-of-therapists#room-3 opens that room.
  useEffect(() => {
    const m = /^#room-([1-5])$/.exec(window.location.hash);
    if (!m) return;
    setActive(Number(m[1]) - 1);
    document.getElementById("co-house")?.scrollIntoView({ block: "center" });
  }, []);
  const Icon = room.icon;

  // When the room details sit below the rooms (phones and tablets), tapping a room also takes you
  // down to its details, so the tap visibly does something.
  const open = (i: number) => {
    setActive(i);
    const detail = document.getElementById("co-room-detail");
    const house = document.querySelector(".co-house");
    if (!detail || !house) return;
    const stacked = detail.getBoundingClientRect().top >= house.getBoundingClientRect().bottom - 4;
    if (!stacked) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => detail.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }));
  };

  return (
    <div className="co-house-layout" id="co-house">
      <div className="co-house" aria-label="Explore the five rooms of House of Therapists">
        <div className="co-house-roof" aria-hidden="true">
          <span></span>
        </div>
        <ol className="co-house-rooms">
          {rooms.map((r, i) => (
            <li className="co-house-room-wrap" key={r.name}>
              <button
                type="button"
                className={i === active ? "co-house-room is-active" : "co-house-room"}
                aria-pressed={i === active}
                aria-controls="co-room-detail"
                aria-label={`Explore ${r.name}`}
                onClick={() => open(i)}
              >
                <span className="co-house-room-top">
                  <span>Room 0{i + 1}</span>
                  <r.icon aria-hidden="true" size={24} />
                </span>
                <span className="co-house-room-name">{r.name}</span>
                <span className="co-house-room-short">{r.short}</span>
                <span className="co-house-room-for">
                  <strong>For</strong> {r.forWho}
                </span>
                <span className="co-house-room-enter">
                  {i === active ? "You’re here" : `Step inside: ${r.name}`}
                  <ArrowRight aria-hidden="true" size={16} />
                </span>
              </button>
            </li>
          ))}
        </ol>
        <div className="co-house-foundation" aria-hidden="true"></div>
      </div>
      <aside id="co-room-detail" className="co-room-detail" data-room={active + 1} aria-live="polite" aria-atomic="true">
        <p className="eyebrow">Now entering · Room 0{active + 1}</p>
        <span className="co-room-detail-icon" aria-hidden="true">
          <Icon size={24} />
        </span>
        <h3>{room.name}</h3>
        <p className="co-room-offers">{room.offers}</p>
        <dl>
          <div>
            <dt>Who it’s for</dt>
            <dd>{room.forWho}</dd>
          </div>
          <div>
            <dt>How to take part</dt>
            <dd>{room.join}</dd>
          </div>
        </dl>
        <Link className="pill pill-light" to="/house-of-therapists/join">
          Join the House <ArrowRight aria-hidden="true" size={18} />
        </Link>
      </aside>
    </div>
  );
}
