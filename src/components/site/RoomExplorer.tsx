import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { circles, type Circle } from "@/lib/content";
import { useInView } from "@/lib/motion";
import { cn } from "@/lib/utils";

const short: Record<string, string> = {
  referral: "Thoughtful referrals, with the right fit.",
  roundtable: "Cases, ethics and practice, held in confidence.",
  courtyard: "Talks, gatherings and time together.",
  early: "Support for the first years of practice.",
  lounge: "Rest, reflection and exchange.",
};

const clip: Record<Circle["shape"], string> = {
  arch: "inset(0 round 999px 999px 0 0)",
  slab: "inset(0)",
  round: "polygon(26% 0, 74% 0, 100% 20%, 100% 100%, 0 100%, 0 20%)",
  dome: "inset(0 round 46% 46% 18px 18px)",
  pointed: "polygon(50% 0, 100% 22%, 100% 100%, 0 100%, 0 22%)",
  tall: "inset(0 round 18px 18px 0 0)",
};

/** The Referral Circle and The Roundtable are not shown on the homepage (team review); they stay on the House page. */
const HIDDEN_ON_HOME = new Set(["referral", "roundtable"]);

/** Five rooms of the House: each one is a real link that opens that room on the House of Therapists page. */
export function RoomExplorer() {
  const { ref, inView } = useInView<HTMLUListElement>(0.35);
  return (
    <div>
      <ul ref={ref} className={cn("hr-grid", inView && "is-lit")}>
        {circles.map((r, i) => ({ r, i })).filter(({ r }) => !HIDDEN_ON_HOME.has(r.id)).map(({ r, i }) => (
          <li key={r.id}>
            <Link
              to="/house-of-therapists"
              hash={`room-${i + 1}`}
              className="hr-card"
              aria-label={`Step inside ${r.name}`}
            >
              <span className="hr-shape" style={{ background: r.tone, clipPath: clip[r.shape] }}>
                <span className="hr-glow" aria-hidden="true" />
                <span className="hr-door" aria-hidden="true">
                  <span className="hr-knob" />
                </span>
                <span className="hr-num">0{i + 1}</span>
              </span>
              <span className="hr-name">{r.name}</span>
              <span className="hr-short">{short[r.id]}</span>
              <span className="hr-enter">
                {`Step inside: ${r.name}`}
                <span className="hr-arrow">
                  <ArrowRight aria-hidden="true" size={15} />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
