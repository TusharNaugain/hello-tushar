import { useEffect, useState } from "react";
import { useScrollProgress } from "@/lib/motion";

/**
 * "The session ends. The work continues." While you scroll, the section stays pinned and the
 * evening's tasks light up one at a time. At the end the heading turns to "Auradeck holds the rest."
 * and the list is struck through. With reduced motion, everything shows at once and nothing pins.
 */
const TASKS = [
  { t: "18:50", label: "Session notes, written while it’s still fresh" },
  { t: "19:05", label: "A reschedule request, three messages deep" },
  { t: "19:20", label: "An invoice that should have gone out Friday" },
  { t: "20:10", label: "A referral you can’t place. Who do you trust?" },
  { t: "21:30", label: "A case you want to think through with someone" },
  { t: "22:45", label: "The training you keep meaning to book" },
];

export function WorkBehind() {
  const { ref, progress } = useScrollProgress<HTMLElement>();
  const [still, setStill] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setStill(mq.matches);
    const on = () => setStill(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const active = still ? TASKS.length - 1 : Math.min(TASKS.length - 1, Math.floor(progress * (TASKS.length + 0.6)));
  const end = !still && progress > 0.88;

  return (
    <section
      ref={ref}
      className={`work-behind${still ? " is-still" : ""}${end ? " is-end" : ""}`}
      aria-labelledby="work-behind-title"
    >
      <div className="work-behind-pin">
        <div className="page-width work-behind-grid">
          <div className="work-behind-copy">
            <p className="eyebrow">The work behind the work</p>
            <h2 id="work-behind-title">
              The session ends.
              <br />
              <em>{end ? "Auradeck holds the rest." : "The work continues."}</em>
            </h2>
            <p className="work-behind-lede">
              {end
                ? "One workspace for the admin, one house for the people, one path for the growth, so the evening can belong to you again."
                : "Behind every fifty minutes of presence sits an invisible second shift: administrative, emotional and professional."}
            </p>
          </div>
          <ol className="work-behind-list">
            {TASKS.map((x, i) => (
              <li key={x.t} data-on={i <= active || undefined} data-now={(i === active && !end) || undefined}>
                <span className="work-behind-time">{x.t}</span>
                <span className="work-behind-label">{x.label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
