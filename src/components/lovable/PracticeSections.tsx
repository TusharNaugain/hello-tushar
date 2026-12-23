// The five middle sections of the Practice page: who it's for, hold the room, how it works,
// built for practice and private by design. Motion is CSS plus small effects here; all of it
// stops under prefers-reduced-motion. Styles live in src/lovable.css under "Practice sections".
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  FileText,
  IndianRupee,
  Lock,
  MessageCircle,
  TrendingUp,
} from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/motion";

/* ---------------- 1. Who it's for: scroll velocity band ---------------- */

const PRACTICES = [
  "Counselling psychologists",
  "Clinical psychologists",
  "Couples and family therapists",
  "Child and adolescent therapists",
  "CBT practitioners",
  "Trauma-informed care",
  "Art and play therapists",
  "School counsellors",
  "Online practices",
];

function VelocityBand({ items, direction }: { items: string[]; direction: 1 | -1 }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const track = trackRef.current;
    if (!track || reduced) return;
    let raf = 0;
    let offset = 0;
    let last = performance.now();
    let lastY = window.scrollY;
    let boost = 0;
    const loop = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const y = window.scrollY;
      const v = (y - lastY) / Math.max(dt, 1); // px per ms
      lastY = y;
      boost += (Math.max(-2.5, Math.min(2.5, v * 1.2)) - boost) * 0.06;
      const half = track.scrollWidth / 2;
      offset -= direction * (0.03 + Math.abs(boost) * 0.12) * dt;
      if (half > 0) offset = ((offset % half) - half) % half;
      track.style.transform = `translate3d(${offset}px,0,0) skewX(${(-boost * 1.2 * direction).toFixed(2)}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [direction, reduced]);

  const row = (hidden: boolean) => (
    <ul className="pmx-band-list" aria-hidden={hidden}>
      {items.map((item) => (
        <li key={item} className="pm-practice-item">
          {item}
        </li>
      ))}
    </ul>
  );

  return (
    <div className="pmx-band">
      <div className="pmx-band-track" ref={trackRef}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

/* ---------------- 2. Hold the room: sticky card stack ---------------- */

type Phase = { step: string; phase: string; title: string; text: string; mock: ReactNode };

const PHASES: Phase[] = [
  {
    step: "01 · Schedule",
    phase: "Schedule",
    title: "Smart scheduling & client profiles",
    text: "Add your client, set your session details, email the meeting link within seconds.",
    mock: (
      <div className="mock-card" aria-hidden="true">
        <div className="mock-head">
          <strong>Tuesday</strong>
          <span>Three sessions</span>
        </div>
        <ul className="mock-rows">
          <li>
            <span className="mock-time">10:00</span>
            <span>Client A</span>
            <span className="mock-tag">Meet link sent</span>
          </li>
          <li>
            <span className="mock-time">12:30</span>
            <span>Client B</span>
            <span className="mock-tag warm">Confirmed</span>
          </li>
          <li>
            <span className="mock-time">16:00</span>
            <span>Client C</span>
            <span className="mock-tag quiet">Awaiting reply</span>
          </li>
        </ul>
        <p className="mock-foot">Your Google Calendar is laid over the top.</p>
      </div>
    ),
  },
  {
    step: "02 · Forms",
    phase: "Forms",
    title: "Intake & consent in one tap",
    text: "Choose your form, hit send, and it goes straight to their WhatsApp.",
    mock: (
      <div className="mock-card" aria-hidden="true">
        <div className="mock-head">
          <strong>Client C</strong>
          <span>Intake pack</span>
        </div>
        <ul className="mock-rows">
          <li className="two">
            <span>Consent form</span>
            <span className="mock-tag">Sent on WhatsApp</span>
          </li>
          <li className="two">
            <span>Intake questionnaire</span>
            <span className="mock-tag warm">Opened</span>
          </li>
          <li className="two">
            <span>Signed consent</span>
            <span className="mock-tag quiet">Waiting</span>
          </li>
        </ul>
        <p className="mock-foot">One tap, no account or download for your client.</p>
      </div>
    ),
  },
  {
    step: "03 · Notes",
    phase: "Notes",
    title: "Notes & homework together",
    text: "Add notes live or later, send assessments and homework.",
    mock: (
      <div className="mock-card" aria-hidden="true">
        <div className="mock-head">
          <strong>Client B</strong>
          <span>Session 12 · 12:30</span>
        </div>
        <ul className="mock-rows">
          <li className="two">
            <span>PHQ-9, last four</span>
            <span className="mock-value">18 → 11</span>
          </li>
          <li className="two">
            <span>Thought record</span>
            <span className="mock-tag">Submitted</span>
          </li>
          <li className="two">
            <span>Draft note</span>
            <span className="mock-tag warm">Ready to review</span>
          </li>
        </ul>
        <p className="mock-foot">Notes, history and assessments on one chart.</p>
      </div>
    ),
  },
  {
    step: "04 · Invoice",
    phase: "Invoice",
    title: "Auto GST invoicing",
    text: "Session fee + GST calculated automatically. Ready-to-send invoices with zero hassle.",
    mock: (
      <div className="mock-card" aria-hidden="true">
        <div className="mock-head">
          <strong>Invoice 0142</strong>
          <span>Ready</span>
        </div>
        <ul className="mock-rows">
          <li className="two">
            <span>Session fee</span>
            <span className="mock-value">2,000.00</span>
          </li>
          <li className="two">
            <span>GST at 18 percent</span>
            <span className="mock-value">360.00</span>
          </li>
          <li className="two">
            <span>Total</span>
            <span className="mock-total">₹2,360.00</span>
          </li>
        </ul>
        <p className="mock-foot">Calculated for you, ready to send.</p>
      </div>
    ),
  },
  {
    step: "05 · Get paid",
    phase: "Get paid",
    title: "Reminders & payment tracking",
    text: "Send gentle payment reminders and track pending payments without checking bank statements.",
    mock: (
      <div className="mock-card" aria-hidden="true">
        <div className="mock-head">
          <strong>Payments</strong>
          <span>This week</span>
        </div>
        <ul className="mock-rows">
          <li className="two">
            <span>Invoice 0141</span>
            <span className="mock-tag">Paid</span>
          </li>
          <li className="two">
            <span>Invoice 0142</span>
            <span className="mock-tag">Paid by UPI</span>
          </li>
          <li className="two">
            <span>Invoice 0143</span>
            <span className="mock-tag warm">Reminder sent</span>
          </li>
        </ul>
        <p className="mock-foot">Pending payments tracked, nothing to chase.</p>
      </div>
    ),
  },
];

/* ---------------- 3. How it works: animated path ---------------- */

/** 0..1 as the element moves from entering the lower viewport to leaving the upper part. */
function usePassProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [p, setP] = useState(0);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (reduced) {
      setP(1);
      return;
    }
    let raf = 0;
    const tick = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const v = (vh * 0.8 - r.top) / (r.height + vh * 0.2);
      setP(Math.min(1, Math.max(0, v)));
    };
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);
  return { ref, progress: p };
}

const STEPS = [
  {
    title: "Get early access",
    text: "Tell us a little about your practice and we’ll email you an invite when there’s a place for you. Auradeck is free for as long as early access lasts.",
  },
  {
    title: "Set up your practice",
    text: "Add your clients, lay your Google Calendar over the top, and keep their notes, worksheets and invoices on one chart.",
  },
  {
    title: "Send the first link",
    text: "Intake forms, worksheets and invoices go out as links. Your client opens them on their phone, with no account and no download.",
  },
];

/* ---------------- 4. Built for practice: 3D card carousel ---------------- */

const FEATURES = [
  {
    icon: CalendarDays,
    title: "Clients and calendar",
    short: "Clients and calendar",
    text: "Every client and session in one place, with your Google Calendar laid over the top. Meet links go out on booking.",
    photo: "/images/pm-feature-calendar.webp",
  },
  {
    icon: Lock,
    title: "Encrypted notes",
    short: "Encrypted notes",
    text: "AES-256-GCM at rest, under a key of their own for every practice. Draft as long as you need.",
    photo: "/images/pm-feature-notes.webp",
  },
  {
    icon: FileText,
    title: "Worksheets and intake",
    short: "Worksheets and intake",
    text: "Sent as links. Clients open them on their phone with no account, and every link expires on its own.",
    photo: "/images/pm-feature-intake.webp",
  },
  {
    icon: TrendingUp,
    title: "PHQ-9 and GAD-7",
    short: "PHQ-9 and GAD-7",
    text: "Scored on submit, filed on the right client’s chart, and plotted over time.",
    photo: "/images/pm-feature-assessments.webp",
  },
  {
    icon: IndianRupee,
    title: "GST and UPI",
    short: "GST and UPI",
    text: "GST worked out to the paisa at the rate you set, with a UPI QR on every invoice. Record the payment when it lands.",
    photo: "/images/pm-feature-gst.webp",
  },
  {
    icon: MessageCircle,
    title: "Scheduling and reminders, handled.",
    short: "Reminders",
    text: "Bookings land in your calendar. Each WhatsApp reminder is written for you, waiting in your hand.",
    photo: "/images/pm-feature-reminders.webp",
  },
];

function FeatureCarousel() {
  const [active, setActive] = useState(1);
  const count = FEATURES.length;
  const go = useCallback((n: number) => setActive((n + count) % count), [count]);
  const startX = useRef<number | null>(null);

  return (
    <div
      className="pmx-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Auradeck features"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(active + 1);
        if (e.key === "ArrowLeft") go(active - 1);
      }}
      onPointerDown={(e) => {
        startX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
      }}
    >
      <ul className="pmx-carousel-stage">
        {FEATURES.map((f, i) => {
          let offset = i - active;
          if (offset > count / 2) offset -= count;
          if (offset < -count / 2) offset += count;
          const abs = Math.abs(offset);
          const Icon = f.icon;
          return (
            <li
              key={f.title}
              className={"photo" in f && f.photo ? "pmx-card has-photo" : "pmx-card"}
              data-active={offset === 0 || undefined}
              aria-hidden={abs > 0}
              style={
                {
                  "--offset": offset,
                  "--abs": abs,
                  zIndex: 10 - abs,
                  opacity: abs > 2 ? 0 : 1,
                } as CSSProperties
              }
              onClick={() => offset !== 0 && go(i)}
            >
              {"photo" in f && f.photo ? (
                <img className="pmx-card-photo" src={f.photo} alt="" loading="lazy" decoding="async" />
              ) : (
                <span className="pmx-card-mark" aria-hidden="true">
                  <Icon size={148} strokeWidth={1.1} />
                </span>
              )}
              <div className="pmx-card-body">
                <span className="pmx-card-icon" aria-hidden="true">
                  <Icon size={19} />
                </span>
                <p className="eyebrow">
                  {String(i + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                </p>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="pmx-carousel-controls">
        <div className="pmx-dots" aria-hidden="true">
          {FEATURES.map((f, i) => (
            <span key={f.title} data-on={i === active || undefined} />
          ))}
        </div>
      </div>
      <ul className="pmx-feature-names">
        {FEATURES.map((f, i) => (
          <li key={f.title}>
            <button type="button" aria-current={i === active || undefined} onClick={() => go(i)}>
              {f.short}
            </button>
          </li>
        ))}
      </ul>
      <p className="pmx-sr" aria-live="polite">
        {FEATURES[active]?.title}: {FEATURES[active]?.text}
      </p>
    </div>
  );
}

/* ---------------- 5. Private by design: notes folder ---------------- */

const STATS = [
  { value: "AES-256", label: "GCM, at rest" },
  { value: "Your own key", label: "One per practice" },
  { value: "DPDP", label: "Consent first" },
  { value: "0", label: "Client accounts" },
];

function PrivateFolder() {
  const [open, setOpen] = useState(false);
  const hovering = useRef(false);
  const folderRef = useRef<HTMLDivElement>(null);
  // Open once as the folder comes into view, so the proof points show without any interaction.
  useEffect(() => {
    const el = folderRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setOpen(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="pmx-width pmx-private-grid">
      <div>
        <p className="eyebrow">Your notes stay yours</p>
        <h2 id="pm-private-title">
          Data privacy is
          <br />
          <em>taken care of!</em>
        </h2>
        <p className="body-copy">
          Clinical notes are encrypted at rest with AES-256-GCM, under a key of their own for every
          practice. Referrals share only basic details and your handoff note, and only after your
          client says yes. Your private notes never travel.
        </p>
        <a className="text-link" href="#faq">
          {"How notes are protected "}
          <ArrowDown aria-hidden="true" size={16} />
        </a>
      </div>
      <div className="pmx-folder-wrap">
        <div
          className="pmx-folder"
          ref={folderRef}
          data-open={open || undefined}
          onPointerEnter={(e) => {
            if (e.pointerType !== "mouse") return;
            hovering.current = true;
            setOpen(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType !== "mouse") return;
            hovering.current = false;
            setOpen(false);
          }}
        >
          <div className="pmx-folder-back" aria-hidden="true" />
          <ul className="pmx-folder-papers">
            {STATS.map((s, i) => (
              <li key={s.value} style={{ "--n": i } as CSSProperties}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="pmx-folder-front"
            aria-expanded={open}
            onClick={(e) => setOpen((o) => (hovering.current && e.detail > 0 ? true : !o))}
          >
            <span className="pmx-folder-lock" aria-hidden="true">
              <Lock size={18} />
            </span>
            <span className="pmx-folder-label">Clinical notes</span>
            <span className="pmx-folder-meta">Encrypted with your practice key</span>
            <span className="pmx-sr">{open ? "Close the folder" : "Open the folder"}</span>
          </button>
        </div>
        <p className="pmx-folder-hint" aria-hidden="true">
          {open ? "Only you hold the key." : "Hover or tap to open"}
        </p>
      </div>
    </div>
  );
}

/* ---------------- Page sections ---------------- */

export function PracticeSections() {
  const how = usePassProgress<HTMLOListElement>();
  const stackRef = useRef<HTMLOListElement>(null);
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const cards = stackRef.current?.querySelectorAll<HTMLElement>(".pmx-stack-card");
    if (!cards?.length) return;
    let raf = 0;
    const tick = () => {
      const line = window.innerHeight * 0.55;
      let n = 0;
      cards.forEach((c, i) => {
        if (c.getBoundingClientRect().top < line) n = i;
      });
      setPhase(n);
    };
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <section className="pm-practices pmx-practices" aria-labelledby="pm-practices-title">
        <p className="eyebrow">Who it’s for</p>
        <h2 id="pm-practices-title">
          {"For every kind of "}
          <em>practice.</em>
        </h2>
        <div className="pmx-bands">
          <VelocityBand items={PRACTICES} direction={1} />
          <VelocityBand items={[...PRACTICES].reverse()} direction={-1} />
        </div>
      </section>

      <section className="pm-hold pmx-hold" aria-labelledby="pm-hold-title">
        <div className="pmx-width pmx-hold-grid">
          <div className="pmx-hold-intro">
            <p className="eyebrow">Schedule · Forms · Notes · Invoice · Get paid</p>
            <h2 id="pm-hold-title">
              You hold the difficult conversations.
              <br />
              <em>We’ll hold the rest.</em>
            </h2>
            <p className="lead">
              Stop bouncing between Google Meet, Forms, WhatsApp, Docs, and Payment apps. Everything you
              need, all in one place.
            </p>
            <ol className="pmx-phase-track" aria-hidden="true">
              {PHASES.map((p, i) => (
                <li key={p.phase} data-on={i === phase || undefined} data-done={i < phase || undefined}>
                  {p.phase}
                </li>
              ))}
            </ol>
            <div className="pmx-hold-photo" aria-hidden="true">
              <img src="/images/pm-hold-session.webp" alt="" width={1478} height={830} loading="lazy" decoding="async" />
            </div>
          </div>
          <ol className="pmx-stack" ref={stackRef}>
            {PHASES.map((p, i) => (
              <li key={p.step} className="pmx-stack-card" data-index={i} style={{ "--i": i } as CSSProperties}>
                <div className="pmx-stack-copy">
                  <p className="pmx-phase-word">
                    <span>{p.step.slice(0, 2)}</span>
                    {p.phase}
                  </p>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
                {p.mock}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="how-it-works" className="pm-how pmx-how" aria-labelledby="pm-how-title">
        <div className="pmx-width">
          <p className="eyebrow">Three steps</p>
          <h2 id="pm-how-title">
            The how to’s
            <br />
            <em>of Auradeck.</em>
          </h2>
          <ol
            className="pmx-path"
            ref={how.ref}
            style={{ "--p": how.progress } as CSSProperties}
          >
            <svg className="pmx-path-line" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
              <path className="pmx-path-ghost" d="M0 12 C 50 12, 70 40, 110 46 S 190 64, 210 74 S 270 96, 300 96" pathLength={1} />
              <path
                className="pmx-path-draw"
                d="M0 12 C 50 12, 70 40, 110 46 S 190 64, 210 74 S 270 96, 300 96"
                pathLength={1}
                style={{ strokeDashoffset: 1 - how.progress }}
              />
            </svg>
            {STEPS.map((s, i) => (
              <li key={s.title} className="pmx-step" data-lit={how.progress > 0.12 + i * 0.3 || undefined}>
                <span className="pmx-step-num" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="button-row pmx-how-cta">
            <a className="pill pill-light" href="https://app.getauradeck.com/request-access">
              {"Get early access "}
              <ArrowRight aria-hidden="true" size={16} />
            </a>
            <a
              className="pill pill-glass"
              href="https://calendar.app.google/ix3z2TYuZ5TxF18c6"
              target="_blank"
              rel="noopener noreferrer"
            >
              Schedule a demo
            </a>
          </div>
        </div>
      </section>

      <section className="pm-india pmx-india" aria-labelledby="pm-india-title">
        <div className="pmx-width pmx-india-head">
          <div>
            <p className="eyebrow">Live today</p>
            <h2 id="pm-india-title">
              Built for
              <br />
              <em>practice.</em>
            </h2>
          </div>
        </div>
        <FeatureCarousel />
      </section>

      <section className="pm-private pmx-private" aria-labelledby="pm-private-title">
        <PrivateFolder />
      </section>
    </>
  );
}
