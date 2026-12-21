import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { DEMO_URL } from "@/lib/links";
import { SessionPhoto } from "./SessionPhoto";

/** The five captions and the time of evening they belong to (Website Revision Brief, section 4A). */
const CAPTIONS = [
  { time: "18:50", head: ["The last client has gone.", "The room goes quiet."], line: "Notes are written while the session is still fresh.", range: [0.07, 0.12, 0.18, 0.22] },
  { time: "19:20", head: ["The invoice goes out.", "The reschedule settles itself."], line: "The admin takes care of itself, so your evenings stay yours.", range: [0.2, 0.26, 0.4, 0.45] },
  { time: "20:10", head: ["A referral you can trust.", "A case held in confidence."], line: "Colleagues who understand the work.", range: [0.43, 0.5, 0.64, 0.69] },
  { time: "21:30", head: ["The lamp comes on.", "There is still room to grow."], line: "Supervision and training, when you are ready.", range: [0.67, 0.73, 0.82, 0.87] },
  { time: "22:45", head: ["The session ends.", "The work continues."], line: "Auradeck. For the work behind the work.", range: [0.86, 0.92, 1.01, 1.02] },
] as const;

const START_MIN = 18 * 60 + 50;
const END_MIN = 22 * 60 + 45;

type Stops = Array<[number, number]>;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const num = (stops: Stops, p: number) => {
  if (p <= stops[0]![0]) return stops[0]![1];
  const last = stops.length - 1;
  if (p >= stops[last]![0]) return stops[last]![1];
  for (let i = 0; i < last; i++) {
    const [p0, a] = stops[i]!;
    const [p1, b] = stops[i + 1]!;
    if (p >= p0 && p <= p1) return a + (b - a) * smooth((p - p0) / (p1 - p0));
  }
  return stops[last]![1];
};

// Lighting moods and when they peak: golden hour, coral, purple, dusk, night.
const MOODS = [0, 0.32, 0.58, 0.8, 1];
function moodWeights(p: number): number[] {
  const w = MOODS.map(() => 0);
  if (p <= MOODS[0]!) return (w[0] = 1), w;
  const last = MOODS.length - 1;
  if (p >= MOODS[last]!) return (w[last] = 1), w;
  for (let i = 0; i < last; i++) {
    if (p >= MOODS[i]! && p <= MOODS[i + 1]!) {
      const t = smooth((p - MOODS[i]!) / (MOODS[i + 1]! - MOODS[i]!));
      w[i] = 1 - t;
      w[i + 1] = t;
      break;
    }
  }
  return w;
}

const SUN_Y: Stops = [[0, 0], [0.32, 7], [0.58, 17], [0.72, 28], [1, 36]]; // percent of the picture's height
const STARS: Stops = [[0, 0], [0.58, 0], [0.74, 0.55], [0.86, 1], [1, 1]];
const MOON: Stops = [[0, 0], [0.72, 0], [0.88, 1], [1, 1]];
const LAMP_ON: Stops = [[0, 0], [0.66, 0], [0.78, 1], [1, 1]];
const BEAM: Stops = [[0, 1], [0.3, 0.7], [0.6, 0.2], [0.72, 0], [1, 0]];
const DIM: Stops = [[0, 0], [0.5, 0.1], [0.75, 0.34], [1, 0.5]];
const WINDOW_DARK: Stops = [[0, 0], [0.32, 0.05], [0.58, 0.3], [0.8, 0.62], [1, 0.86]];

function trapezoid(p: number, [a, b, c, d]: readonly [number, number, number, number]) {
  if (p < a || p > d) return 0;
  if (p < b) return smooth((p - a) / (b - a));
  if (p <= c) return 1;
  return 1 - smooth((p - c) / (d - c));
}

function hhmm(p: number) {
  const m = Math.round(START_MIN + clamp(p) * (END_MIN - START_MIN));
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

function HeroCopy({ id = "hero-title" }: { id?: string }) {
  return (
    <>
      <p className="eyebrow">A world built around therapists</p>
      <h1 id={id}>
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
        <a className="pill pill-glass" href={DEMO_URL} target="_blank" rel="noopener noreferrer">
          Schedule a demo
        </a>
      </div>
      <p className="free-note">Free during early access</p>
    </>
  );
}

export function Session() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = section.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stage = el.querySelector<HTMLElement>(".session-stage");
    const clock = el.querySelector<HTMLElement>(".session-time");
    const hero = el.querySelector<HTMLElement>(".session-hero");
    const caps = [...el.querySelectorAll<HTMLElement>(".session-caption")];
    if (!stage || !clock || !hero) return;

    let target = 0;
    let cur = 0;
    let raf = 0;
    let lastTime = "";

    const paint = (p: number) => {
      const s = stage.style;
      moodWeights(p).forEach((w, i) => s.setProperty(`--k${i}`, w.toFixed(3)));
      s.setProperty("--sun-y", `${num(SUN_Y, p).toFixed(2)}%`);
      s.setProperty("--stars", num(STARS, p).toFixed(3));
      s.setProperty("--moon", num(MOON, p).toFixed(3));
      s.setProperty("--lamp", num(LAMP_ON, p).toFixed(3));
      s.setProperty("--beam", num(BEAM, p).toFixed(3));
      s.setProperty("--dim", num(DIM, p).toFixed(3));
      s.setProperty("--wdark", num(WINDOW_DARK, p).toFixed(3));
      const t = hhmm(p);
      if (t !== lastTime) {
        clock.textContent = t;
        lastTime = t;
      }
      const ho = 1 - smooth(clamp((p - 0.03) / 0.06));
      hero.style.opacity = ho.toFixed(3);
      hero.style.transform = `translate3d(0, ${(-(1 - ho) * 24).toFixed(1)}px, 0)`;
      hero.style.pointerEvents = ho > 0.4 ? "auto" : "none";
      caps.forEach((c, i) => {
        const o = trapezoid(p, CAPTIONS[i]!.range);
        c.style.opacity = o.toFixed(3);
        c.style.transform = `translate3d(0, ${((1 - o) * 26).toFixed(1)}px, 0)`;
        c.style.pointerEvents = o > 0.5 ? "auto" : "none";
      });
    };

    const tick = () => {
      raf = 0;
      cur += (target - cur) * 0.11; // the slight lag that makes the scene feel smooth
      if (Math.abs(target - cur) < 0.0004) cur = target;
      paint(cur);
      if (cur !== target) raf = requestAnimationFrame(tick);
    };
    const read = () => {
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      target = total > 0 ? clamp(-r.top / total) : 0;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    cur = target;
    read();
    paint(cur);
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={section} className="session" aria-labelledby="hero-title">
      {/* Pinned, scroll-driven version */}
      <div className="session-pinned">
        <div className="session-stage">
          <SessionPhoto />
          <div className="session-hero">
            <HeroCopy />
          </div>
          <div className="session-captions">
            {CAPTIONS.map((c, i) => (
              <div key={c.time} className="session-caption" style={{ opacity: 0 }}>
                <h2>
                  {c.head[0]}
                  <br />
                  <em>{c.head[1]}</em>
                </h2>
                <p>{c.line}</p>
                {i === CAPTIONS.length - 1 && (
                  <div className="button-row">
                    <a className="pill pill-light" href="https://app.getauradeck.com/request-access">
                      {"Get early access "}
                      <ArrowRight aria-hidden="true" size={16} />
                    </a>
                    <a className="pill pill-glass" href={DEMO_URL} target="_blank" rel="noopener noreferrer">
                      Schedule a demo
                    </a>
                    <a className="text-link" href="#notes-signup">
                      Notes signup
                    </a>
                  </div>
                )}
                {i === CAPTIONS.length - 1 && (
                  <p className="free-note">Free during early access</p>
                )}
              </div>
            ))}
          </div>
          <p className="session-clock" aria-hidden="true">
            <span className="session-time">18:50</span>
          </p>
        </div>
      </div>

      {/* Reduced motion: a still of the golden-hour scene and the five captions as a list */}
      <div className="session-static">
        <div className="session-static-stage">
          <SessionPhoto />
          <div className="session-hero session-hero-static">
            <HeroCopy id="hero-title-static" />
          </div>
        </div>
        <ol className="session-list page-width">
          {CAPTIONS.map((c) => (
            <li key={c.time}>
              <span className="session-list-time">{c.time}</span>
              <div>
                <h2>
                  {c.head[0]} <em>{c.head[1]}</em>
                </h2>
                <p>{c.line}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
