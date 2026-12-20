import {
  Armchair,
  ArrowRight,
  CalendarDays,
  Handshake,
  MessagesSquare,
  Sprout,
} from "lucide-react";
import { useEffect, useState } from "react";

// Google Form for "Join House of Therapists" (Form Pack, form 01).
const JOIN_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSeOeR-3nbjgkiH6PUAYZkOiMBWqI_W07J5GbPKWZhQccWmZ9w/viewform";

const rooms = [
  {
    name: "The Referral Circle",
    short: "Thoughtful referrals, with the right fit.",
    icon: Handshake,
    offers:
      "A trusted space to refer clients to colleagues whose approach, availability and specialisms fit.",
    forWho: "Therapists who want the right client to reach the right practitioner.",
    join: "Join House of Therapists, share your areas of practice and start receiving and making referrals.",
  },
  {
    name: "The Roundtable",
    short: "Cases, ethics and practice, held in confidence.",
    icon: MessagesSquare,
    offers: "Peer conversations on cases, ethics and practice, held with care and confidentiality.",
    forWho: "Practitioners who value thinking alongside peers.",
    join: "Members can join scheduled roundtables or propose a theme.",
  },
  {
    name: "The Events Courtyard",
    short: "Talks, gatherings and time together.",
    icon: CalendarDays,
    offers: "Gatherings, talks and community events, online and in person.",
    forWho: "Anyone in the House who wants to meet, learn and connect.",
    join: "Events are announced to members first; RSVP from your invitation.",
  },
  {
    name: "The Early Career Studio",
    short: "Support for the first years of practice.",
    icon: Sprout,
    offers: "Guidance, community and practical support for the first years of practice.",
    forWho: "Trainees and newly qualified therapists.",
    join: "Select ‘Early career’ when you join the House.",
  },
  {
    name: "The Practitioners’ Lounge",
    short: "Rest, reflection and exchange.",
    icon: Armchair,
    offers: "A quieter room for experienced practitioners to rest, reflect and exchange.",
    forWho: "Established therapists and private practice owners.",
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
                onClick={() => setActive(i)}
              >
                <span className="co-house-room-top">
                  <span>Room 0{i + 1}</span>
                  <r.icon aria-hidden="true" size={24} />
                </span>
                <span className="co-house-room-name">{r.name}</span>
                <span className="co-house-room-short">{r.short}</span>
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
      <aside id="co-room-detail" className="co-room-detail" aria-live="polite" aria-atomic="true">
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
        <a className="pill pill-light" href={JOIN_FORM_URL} target="_blank" rel="noopener noreferrer">
          Join the House <ArrowRight aria-hidden="true" size={18} />
        </a>
      </aside>
    </div>
  );
}
