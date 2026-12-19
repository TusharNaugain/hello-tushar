import { useEffect, useRef } from "react";

/**
 * "Session ring" (Website Revision Brief, section 4A, other homepage motion): a small ring in the corner showing
 * scroll progress as a session clock from 00:00 to 50:00. It completes at the footer.
 */
export function SessionRing() {
  const ring = useRef<SVGCircleElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const C = 2 * Math.PI * 26;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      ring.current?.setAttribute("stroke-dashoffset", String(C * (1 - p)));
      const secs = Math.round(p * 50 * 60);
      if (label.current) label.current.textContent = `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="session-ring" aria-hidden="true">
      <svg viewBox="0 0 64 64" width="64" height="64">
        <circle cx="32" cy="32" r="26" className="session-ring-track" />
        <circle ref={ring} cx="32" cy="32" r="26" className="session-ring-bar" strokeDasharray={2 * Math.PI * 26} strokeDashoffset={2 * Math.PI * 26} />
      </svg>
      <span ref={label}>00:00</span>
    </div>
  );
}
