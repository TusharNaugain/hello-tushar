import { CalendarDays, MapPin } from "lucide-react";
import { ContactLink } from "@/components/site/ContactLink";

/** Workshops, as an "on the calendar" list (one for now). Dates and facilitators are still being confirmed. */
const WORKSHOPS = [
  { title: "Workshop title", lead: "Led by — facilitator name", where: "Online" },
];

/** Workshops on the Professional Development page: one row per workshop with an arch date badge. */
export function WorkshopCards() {
  return (
    <ul className="wkl-list">
      {WORKSHOPS.map((w, i) => (
        <li className="wkl-row" key={i}>
          <p className="wkl-date">
            <strong>TBA</strong>
            <span>Date</span>
          </p>
          <div className="wkl-copy">
            <h3>{w.title}</h3>
            <p>{w.lead}</p>
          </div>
          <ul className="wkl-meta">
            <li>
              <MapPin aria-hidden="true" size={15} />
              {w.where}
            </li>
            <li>
              <CalendarDays aria-hidden="true" size={15} />
              Duration and fee to be announced
            </li>
          </ul>
          <ContactLink className="pill wkl-pill" topic="workshop">
            Register interest
          </ContactLink>
        </li>
      ))}
    </ul>
  );
}
