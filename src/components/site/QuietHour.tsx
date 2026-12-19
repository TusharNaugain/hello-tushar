import { useEffect, useState } from "react";

/**
 * "The Quiet Hour" (Website Revision Brief, section 4A, other homepage motion): after 9 pm in the visitor's local
 * time the site switches to a calm night palette with one line at the top. A toggle in the footer turns it off.
 * The colours come from the existing palette (see html[data-quiet] in lovable.css).
 */
const KEY = "auradeck-quiet";
const EVENT = "auradeck:quiet";

/** True between 9 pm and 5 am local time. */
function isLate() {
  const h = new Date().getHours();
  return h >= 21 || h < 5;
}
function disabled() {
  try {
    return localStorage.getItem(KEY) === "off";
  } catch {
    return false;
  }
}
function apply() {
  const on = isLate() && !disabled();
  if (on) document.documentElement.dataset["quiet"] = "1";
  else delete document.documentElement.dataset["quiet"];
  return on;
}

export function useQuietHour() {
  const [late, setLate] = useState(false);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const sync = () => {
      setLate(isLate());
      setOn(apply());
    };
    sync();
    window.addEventListener(EVENT, sync);
    const t = window.setInterval(sync, 60_000);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.clearInterval(t);
    };
  }, []);
  const toggle = () => {
    try {
      localStorage.setItem(KEY, disabled() ? "on" : "off");
    } catch {
      /* private mode: the choice just lasts for this page view */
    }
    window.dispatchEvent(new Event(EVENT));
  };
  return { late, on, toggle };
}

/** The one line at the top of the page. */
export function QuietHourBanner() {
  const { on } = useQuietHour();
  if (!on) return null;
  return (
    <p className="quiet-banner" role="status">
      It’s late. The work can wait.
    </p>
  );
}

/** Footer switch. Only shown during the quiet hours. */
export function QuietHourToggle() {
  const { late, on, toggle } = useQuietHour();
  if (!late) return null;
  return (
    <button type="button" className="quiet-toggle" aria-pressed={on} onClick={toggle}>
      Quiet Hour: {on ? "on" : "off"}
    </button>
  );
}
