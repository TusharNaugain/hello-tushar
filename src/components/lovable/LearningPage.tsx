import type React from "react";
// Markup ported from the Lovable preview of this project.
import { ArrowDown, ArrowRight, CalendarDays, CalendarRange, MapPin, Monitor, User, Users } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { ContactLink } from "@/components/site/ContactLink";
import { CONTACT } from "@/lib/contact";

export function LearningPage() {
  return (
    <div className="auradeck-page theme-learning">
      <section className="le-hero chapter-hero" aria-labelledby="learning-title">
        <div className="page-width le-hero-grid chapter-hero-grid">
          <div className="chapter-hero-copy">
            <p className="eyebrow">Learning · Supervision and workshops</p>
            <h1 id="learning-title">
              Never stop
              <br />
              <em>becoming better.</em>
            </h1>
            <p className="lead">Supervision to steady your work. Workshops to stretch it.</p>
            <p className="body-copy">
              For the practitioner you are, and the one you’re becoming. Choose one-to-one or
              small-group supervision, or learn through workshops and peer exchange across diverse
              cultural and clinical contexts.
            </p>
            <div className="button-row">
              <a className="pill pill-light" href="#supervision">
                {"Clinical supervision "}
                <ArrowDown aria-hidden="true" size={16} />
              </a>
              <a className="text-link" href="#workshops">
                {"Learning beyond textbooks "}
                <ArrowDown aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
          <div className="le-hero-scenes chapter-hero-visual">
            <figure>
              <div className="le-hero-scene">
                {/* Photo: Unsplash, @dropfastcollective (https://unsplash.com/photos/psHhSCmB2fY), Unsplash License. */}
                <img
                  className="le-hero-photo"
                  src="/images/learning-hero.jpg"
                  width={1600}
                  height={1067}
                  fetchPriority="high"
                  alt="A small group talking together around a table in a sunlit room with tall wooden windows"
                />
              </div>
            </figure>
          </div>
        </div>
      </section>
      <section id="supervision" className="le-formats" aria-labelledby="formats-title">
        <div className="page-width">
          <p className="eyebrow">Clinical supervision</p>
          <h2 id="formats-title">
            Two ways
            <br />
            <em>to be held.</em>
          </h2>
          <ul className="lex-ways">
            {(
              [
                {
                  Icon: User,
                  n: "01",
                  title: "Individual supervision",
                  text: "One-to-one supervision focused on your cases, your development and the particular demands of your practice.",
                  rows: [
                    ["Format", "One to one"],
                    ["Where", "Online or in person"],
                    ["Rhythm", "Regular or as needed"],
                  ],
                  cta: "Ask about individual supervision",
                  pos: "62% 30%", img: "/images/le-individual-supervision.jpg",
                },
                {
                  Icon: Users,
                  n: "02",
                  title: "Group supervision",
                  text: "Small groups that learn from each other’s work, guided by a supervisor. We’ll share what’s open as it becomes available.",
                  rows: [
                    ["Format", "Small group"],
                    ["Learning", "Peer and supervisor led"],
                    ["Places", "Opening soon"],
                  ],
                  cta: "Ask about group supervision",
                  pos: "50% 40%", img: "/images/le-group-supervision.webp",
                },
              ] as const
            ).map(({ Icon, n, title, text, rows, cta, pos, img }) => (
              <li key={title}>
                <div className="lex-way-media" aria-hidden="true">
                  <img
                    src={img}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: pos, transformOrigin: pos }}
                  />
                  <span className="lex-way-badge">
                    <Icon size={18} aria-hidden="true" />
                    {n}
                  </span>
                </div>
                <div className="lex-way-body">
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <dl>
                    {rows.map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <ContactLink className="text-link" template={{ subject: title, body: title.startsWith("Group") ? CONTACT.group.body : CONTACT.individual.body }}>
                    {cta}
                    <ArrowRight aria-hidden="true" size={16} />
                  </ContactLink>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="supervisors" className="le-supervisors" aria-labelledby="supervisors-title">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow">In collaboration with Auradeck</p>
              <h2 id="supervisors-title">
                The supervisors
                <br />
                <em>beside you.</em>
              </h2>
            </div>
            <div className="pm-intro">
              <p className="lead">Experienced practitioners who supervise with Auradeck.</p>
              <p className="body-copy">
                Profiles are being added. Tell us what you’re looking for and we’ll introduce you as
                places open.
              </p>
            </div>
          </div>
          <ul className="lex-supervisors">
            <li className="lex-soon">
              <div className="lex-avatars" aria-hidden="true">
                <span><User size={20} strokeWidth={1.4} /></span>
                <span><User size={20} strokeWidth={1.4} /></span>
                <span><User size={20} strokeWidth={1.4} /></span>
              </div>
              <p className="eyebrow">Profiles coming soon</p>
              <h3>Supervisors are joining now.</h3>
              <p className="le-focus">
                Each profile will show credentials, approach and whether they offer individual or
                group supervision. Tell us what you need and we’ll introduce you as places open.
              </p>
              <ContactLink className="pill pill-light" topic="supervision">
                {"Tell us what you need "}
                <ArrowRight aria-hidden="true" size={16} />
              </ContactLink>
            </li>
            <li className="le-supervisor le-supervisor-invite">
              <p className="eyebrow">For supervisors</p>
              <h3>
                {"Supervise with "}
                <em>Auradeck.</em>
              </h3>
              <p className="le-focus">
                If you hold supervision for other therapists and would like to collaborate, we’d
                love to hear from you.
              </p>
              <ContactLink className="pill pill-dark" topic="supervisor">
                {"Get in touch "}
                <ArrowRight aria-hidden="true" size={16} />
              </ContactLink>
            </li>
          </ul>
        </div>
      </section>
      <section id="workshops" className="le-workshops" aria-labelledby="workshops-title">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Workshops · Learning beyond textbooks</p>
              <h2 id="workshops-title">
                Learning
                <br />
                <em>beyond textbooks.</em>
              </h2>
            </div>
            <div className="pm-intro">
              <p className="lead" id="cross-cultural">New perspectives, shared across cultures.</p>
              <ul className="le-intro-points">
                <li>Practical workshops and peer exchange across diverse cultural and clinical contexts.</li>
              </ul>
            </div>
          </div>
          <div className="lex-workshops">
            <ol className="lex-timeline">
              {([
                [Monitor, "Online workshops", "Live sessions you can join from anywhere, with time to ask and practise."],
                [MapPin, "In person", "Small rooms, held in your city, for work that needs the room."],
                [CalendarRange, "Online series", "A few weeks, one theme, the same group learning together."],
              ] as const).map(([Icon, title, text], i) => (
                <li key={title}>
                  <span className="lex-tl-dot" aria-hidden="true" />
                  <span className="pm-feature-icon lex-tl-icon" aria-hidden="true">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <div className="lex-tl-copy">
                    <p className="eyebrow">{`Format 0${i + 1} · Date to be announced`}</p>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="lex-workshops-cta">
              <p>
                <CalendarDays aria-hidden="true" size={16} />
                Dates, facilitators and fees are being confirmed.
              </p>
              <ContactLink className="pill pill-light" topic="workshop">
                {"Notify me when places open "}
                <ArrowRight aria-hidden="true" size={16} />
              </ContactLink>
            </div>
          </div>
        </div>
      </section>
      <section className="co-invite le-invite" aria-labelledby="le-bridge-title">
        <img
          src="/images/lovable/cross-cultural.webp"
          width={736}
          height={1104}
          alt="Soft clouds and green trees seen through an open window"
          loading="lazy"
          decoding="async"
        />
        <div className="co-invite-shade" aria-hidden="true" />
        <div className="page-width co-invite-content">
          <p className="eyebrow">Learning meets practice</p>
          <h2 id="le-bridge-title">
            {"Take what you learn "}
            <br />
            <em>back to your practice.</em>
          </h2>
          <p className="closing-note">
            What you take from supervision belongs beside your notes. Practice Management keeps
            clients, encrypted notes, worksheets and invoices in one calm workspace.
          </p>
          <div className="button-row">
            <Link to="/practice-management" className="pill pill-light">
              {"Explore Practice Management "}
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <Link to="/house-of-therapists" className="pill pill-glass">
              Visit the Community
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
