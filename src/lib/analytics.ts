/**
 * Visitor analytics for the marketing site (Google Analytics 4, plus Microsoft Clarity once an id is set).
 *
 * - Nothing loads or is sent until the visitor accepts the consent card.
 * - Runs only on the live hostnames below, so review and localhost visits never reach the real data.
 *   When the site moves to another domain, add that hostname to LIVE_HOSTS.
 * - Besides page views (automatic), it sends these events, all with `page_path`:
 *     cta_click      every link / button / FAQ toggle click, with label, link_type, link_url and the section it sits in
 *     scroll_depth   25 / 50 / 75 / 100 percent, once per page view
 *     section_view   each section of a page the first time it comes into view
 *     page_exit      seconds spent and the furthest scroll, when the visitor leaves a page or hides the tab
 *     page_not_found a 404
 *     web_vital      LCP, FCP, CLS, INP and TTFB (how fast the page felt) with a good / needs-improvement / poor rating
 *     form_*         see src/lib/useFormTracking.ts
 *   and forwards the site's own `auradeck:track` events (newsletter) to GA4.
 * The Measurement ID and Clarity id are public by design (they are visible in any page source).
 */
export const GA_MEASUREMENT_ID = "G-V01G08J66S";
/** Microsoft Clarity project id (rage clicks, dead clicks, heatmaps, recordings). Leave empty until the project exists. */
export const CLARITY_ID = "";
const LIVE_HOSTS = new Set(["getauradeck.com", "www.getauradeck.com"]);
const CONSENT_KEY = "auradeck-analytics-consent";
const PREVIEW_KEY = "auradeck-ga-preview"; // set to "1" in your own browser to test the banner and GA off the live domain

export type Consent = "granted" | "denied";
type Gtag = (...args: unknown[]) => void;
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: Gtag; clarity?: (...args: unknown[]) => void };

let loaded = false;
let listening = false;
const queue: Array<[string, Record<string, unknown>]> = [];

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

/**
 * Send a GA4 event. Before analytics has finished loading, events from a visitor who already accepted
 * wait in a short queue and are sent once it has; without consent they are dropped.
 */
export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;
  const w = window as AnalyticsWindow;
  if (loaded && w.gtag) {
    w.gtag("event", name, params);
    return;
  }
  if (analyticsAvailableHere() && getConsent() === "granted" && queue.length < 60) queue.push([name, params]);
}

/* ---------- page-level tracking ---------- */

type PageState = { path: string; startedAt: number; maxScroll: number; fired: Set<number>; sections: Set<string>; exitSent: boolean };
let page: PageState | null = null;
let io: IntersectionObserver | null = null;
let sectionTimer: number | undefined;

function clean(text: string | null | undefined, max = 60): string {
  return (text ?? "").replace(/\s+/g, " ").trim().slice(0, max);
}

/** A readable name for the part of the page an element sits in. */
function sectionLabel(el: Element | null): string {
  const sec = el?.closest("[data-section], section, header, footer, nav");
  if (!sec) return "page";
  const tag = sec.tagName.toLowerCase();
  if (tag === "header") return "header";
  if (tag === "footer") return "footer";
  if (tag === "nav") return "menu";
  const named = (sec as HTMLElement).dataset["section"];
  if (named) return named;
  const by = sec.getAttribute("aria-labelledby");
  const target = by ? (document.getElementById(by) as HTMLElement | null) : null;
  const labelled = target ? clean(target.innerText || target.textContent) : "";
  if (labelled) return labelled;
  const h = sec.querySelector("h1, h2, h3") as HTMLElement | null;
  const heading = clean(h?.innerText || h?.textContent);
  if (heading) return heading;
  return sec.id || clean(sec.className.toString().split(" ")[0]) || "section";
}

function pageExit(): void {
  if (!page || page.exitSent) return;
  page.exitSent = true;
  trackEvent("page_exit", {
    page_path: page.path,
    seconds: Math.round((Date.now() - page.startedAt) / 1000),
    max_scroll: page.maxScroll,
    transport_type: "beacon",
  });
}

function checkScroll(): void {
  if (!page) return;
  const doc = document.documentElement;
  const total = doc.scrollHeight;
  if (total <= 0) return;
  let pct = Math.round(((window.scrollY + window.innerHeight) / total) * 100);
  if (pct >= 98) pct = 100;
  if (pct > page.maxScroll) page.maxScroll = Math.min(100, pct);
  for (const t of [25, 50, 75, 100]) {
    if (pct >= t && !page.fired.has(t)) {
      page.fired.add(t);
      trackEvent("scroll_depth", { percent: t, page_path: page.path });
    }
  }
}

function watchSections(): void {
  io?.disconnect();
  if (!page || typeof IntersectionObserver === "undefined") return;
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting || !page) continue;
        const label = sectionLabel(e.target);
        if (page.sections.has(label)) continue;
        page.sections.add(label);
        trackEvent("section_view", { section: label, page_path: page.path });
        io?.unobserve(e.target);
      }
    },
    { rootMargin: "-25% 0px -25% 0px", threshold: 0 },
  );
  document.querySelectorAll("main [data-section], main section, footer").forEach((el) => io?.observe(el));
}

/** Call whenever the visitor lands on a page (first load and every in-site navigation). */
export function onRouteChange(path: string): void {
  if (!loaded || typeof window === "undefined") return;
  if (page && page.path === path) return;
  pageExit();
  page = { path, startedAt: Date.now(), maxScroll: 0, fired: new Set(), sections: new Set(), exitSent: false };
  window.clearTimeout(sectionTimer);
  sectionTimer = window.setTimeout(() => {
    watchSections();
    checkScroll(); // a short page is fully visible straight away
  }, 700);
}

function onClick(e: MouseEvent): void {
  const target = e.target as Element | null;
  const el = target?.closest("a, button, summary, [role='button']") as HTMLElement | null;
  if (!el) return;
  const a = el instanceof HTMLAnchorElement ? el : null;
  let linkType = el.tagName === "SUMMARY" ? "toggle" : "button";
  let linkUrl = "";
  if (a && a.href) {
    try {
      const u = new URL(a.href, window.location.href);
      linkUrl = u.protocol === "http:" || u.protocol === "https:" ? u.origin + u.pathname : u.protocol + u.pathname;
      if (u.protocol === "mailto:" || u.protocol === "tel:") linkType = "contact";
      else if (/(^|\.)wa\.me$|whatsapp\.com$/.test(u.hostname)) linkType = "whatsapp";
      else if (u.hostname === window.location.hostname) linkType = "internal";
      else if (u.hostname.endsWith("getauradeck.com")) linkType = "app";
      else linkType = "outbound";
    } catch {
      linkType = "link";
    }
  }
  const label = clean(el.getAttribute("aria-label") || el.textContent) || clean(el.getAttribute("title")) || "(no text)";
  trackEvent("cta_click", {
    label,
    link_type: linkType,
    link_url: linkUrl,
    section: sectionLabel(el),
    page_path: window.location.pathname,
  });
}

function startAutoTracking(): void {
  if (listening) return;
  listening = true;
  document.addEventListener("click", onClick, true);
  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        checkScroll();
      });
    },
    { passive: true },
  );
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") pageExit();
    else if (page) {
      page.exitSent = false;
      page.startedAt = Date.now();
    }
  });
  window.addEventListener("pagehide", pageExit);
  startVitals();
  window.addEventListener("auradeck:track", (e) => {
    const { event, ...rest } = (e as CustomEvent<Record<string, unknown>>).detail ?? {};
    if (typeof event === "string") trackEvent(event, rest);
  });
}

/* ---------- speed (Core Web Vitals) ---------- */

const LIMITS: Record<string, [good: number, poor: number]> = {
  LCP: [2500, 4000],
  FCP: [1800, 3000],
  CLS: [0.1, 0.25],
  INP: [200, 500],
  TTFB: [800, 1800],
};

function rate(name: string, value: number): string {
  const l = LIMITS[name];
  if (!l) return "";
  return value <= l[0] ? "good" : value <= l[1] ? "needs-improvement" : "poor";
}

/** Collects the speed numbers for this page load and sends them once, when the visitor leaves or hides the tab. */
function startVitals(): void {
  if (typeof PerformanceObserver === "undefined") return;
  const v: Record<string, number> = {};
  const watch = (type: string, cb: (e: PerformanceEntry) => void, extra: Record<string, unknown> = {}) => {
    try {
      new PerformanceObserver((list) => list.getEntries().forEach(cb)).observe({ type, buffered: true, ...extra } as PerformanceObserverInit);
    } catch {
      /* this browser does not report it */
    }
  };
  watch("largest-contentful-paint", (e) => {
    v["LCP"] = e.startTime;
  });
  watch("paint", (e) => {
    if (e.name === "first-contentful-paint") v["FCP"] = e.startTime;
  });
  let cls = 0;
  watch("layout-shift", (e) => {
    const ls = e as unknown as { value: number; hadRecentInput: boolean };
    if (!ls.hadRecentInput) {
      cls += ls.value;
      v["CLS"] = cls;
    }
  });
  watch(
    "event",
    (e) => {
      const ev = e as PerformanceEntry & { interactionId?: number };
      if (ev.interactionId) v["INP"] = Math.max(v["INP"] ?? 0, e.duration);
    },
    { durationThreshold: 40 },
  );
  const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  if (nav) v["TTFB"] = nav.responseStart;
  let sent = false;
  const send = () => {
    if (sent) return;
    sent = true;
    for (const [name, value] of Object.entries(v)) {
      const rounded = name === "CLS" ? Math.round(value * 1000) / 1000 : Math.round(value);
      trackEvent("web_vital", {
        metric_name: name,
        metric_value: rounded,
        rating: rate(name, value),
        page_path: window.location.pathname,
        transport_type: "beacon",
      });
    }
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") send();
  });
  window.addEventListener("pagehide", send);
}

function loadClarity(): void {
  if (!CLARITY_ID) return;
  const w = window as AnalyticsWindow;
  if (w.clarity) return;
  w.clarity = function clarity() {
    // eslint-disable-next-line prefer-rest-params
    ((w.clarity as unknown as { q?: unknown[] }).q = (w.clarity as unknown as { q?: unknown[] }).q || []).push(arguments);
  };
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
  document.head.appendChild(s);
}

export function loadAnalytics(): void {
  if (loaded || !analyticsAvailableHere() || getConsent() !== "granted") return;
  loaded = true;
  const w = window as AnalyticsWindow;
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

  loadClarity();
  startAutoTracking();
  for (const [name, params] of queue.splice(0)) w.gtag("event", name, params);
  onRouteChange(window.location.pathname);
}
