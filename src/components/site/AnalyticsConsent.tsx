// Small consent card for analytics. Shown only on the live site, only until the visitor chooses.
import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { analyticsAvailableHere, getConsent, loadAnalytics, onRouteChange, setConsent } from "@/lib/analytics";

export function AnalyticsConsent() {
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (st) => st.location.pathname });

  // Tell analytics about every page the visitor lands on (it ignores this until it has loaded).
  useEffect(() => {
    onRouteChange(path);
  }, [path]);

  useEffect(() => {
    if (!analyticsAvailableHere()) return;
    const c = getConsent();
    if (c === "granted") loadAnalytics();
    else if (c === null) setOpen(true);
  }, []);

  if (!open) return null;
  const choose = (v: "granted" | "denied") => {
    setConsent(v);
    setOpen(false);
  };
  return (
    <div className="consent-card" role="dialog" aria-label="Analytics cookies">
      <p>
        We use cookies to count visits and see which pages help, so we can improve Auradeck. Nothing is collected until you
        accept. <Link to="/privacy">Privacy Policy</Link>
      </p>
      <div className="consent-actions">
        <button type="button" className="consent-btn consent-accept" onClick={() => choose("granted")}>Accept</button>
        <button type="button" className="consent-btn consent-decline" onClick={() => choose("denied")}>Decline</button>
      </div>
    </div>
  );
}
