/**
 * Google Analytics 4 for the marketing site.
 * - Loads only after the visitor accepts (nothing is set or sent before that).
 * - Runs only on the live hostnames below, so review and localhost visits never reach the real data.
 *   When the site moves to another domain, add that hostname to LIVE_HOSTS.
 * - Forwards the site's own `auradeck:track` events (newsletter etc.) to GA4.
 * The Measurement ID is public by design (it is visible in any page source).
 */
export const GA_MEASUREMENT_ID = "G-V01G08J66S";
const LIVE_HOSTS = new Set(["getauradeck.com", "www.getauradeck.com"]);
const CONSENT_KEY = "auradeck-analytics-consent";
const PREVIEW_KEY = "auradeck-ga-preview"; // set to "1" in your own browser to test the banner and GA off the live domain

export type Consent = "granted" | "denied";
type Gtag = (...args: unknown[]) => void;
type GaWindow = Window & { dataLayer?: unknown[]; gtag?: Gtag };

let loaded = false;
let listening = false;

export function analyticsAvailableHere(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return LIVE_HOSTS.has(window.location.hostname) || window.localStorage.getItem(PREVIEW_KEY) === "1";
  } catch {
    return LIVE_HOSTS.has(window.location.hostname);
  }
}

export function getConsent(): Consent | null {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(value: Consent): void {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* storage blocked: the choice just lasts for this visit */
  }
  if (value === "granted") loadAnalytics();
}

/** Send a GA4 event. Does nothing until analytics has loaded with consent. */
export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  const w = window as GaWindow;
  if (loaded && w.gtag) w.gtag("event", name, params);
}

export function loadAnalytics(): void {
  if (loaded || !analyticsAvailableHere() || getConsent() !== "granted") return;
  loaded = true;
  const w = window as GaWindow;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // gtag.js needs the real `arguments` object, not an array
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", GA_MEASUREMENT_ID);
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(s);

  if (!listening) {
    listening = true;
    window.addEventListener("auradeck:track", (e) => {
      const { event, ...rest } = (e as CustomEvent<Record<string, unknown>>).detail ?? {};
      if (typeof event === "string") trackEvent(event, rest);
    });
  }
}
