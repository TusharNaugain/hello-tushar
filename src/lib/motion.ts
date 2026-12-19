import { useEffect, useRef, useState } from "react";

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/** Adds `is-in` once the element scrolls into view. */
export function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/** Progress 0..1 of an element passing through the viewport. */
export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const el = ref.current;
      if (el) {
        const r = el.getBoundingClientRect();
        const total = r.height - window.innerHeight;
        const v = total > 0 ? -r.top / total : 0;
        setP(Math.min(1, Math.max(0, v)));
      }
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
  }, []);
  return { ref, progress: p };
}

/* ------------------------------------------------------------------
   Site-wide motion layer. Everything here is skipped for visitors who prefer reduced motion,
   and works by adding data attributes that the CSS in src/lovable.css animates.
   ------------------------------------------------------------------ */

const REVEAL = [
  ".section-heading :is(.eyebrow, h2, .lead, .body-copy)",
  "section h2",
  "section > .page-width > .eyebrow",
  ".le-format-list > li",
  ".section-intro",
  ".technology-intro",
  ".workspace-preview",
  ".pm-phase",
  ".pm-feature",
  ".pm-stats > *",
  ".pm-steps > *",
  ".pm-private-grid > *",
  ".pm-faq-grid > *",
  ".faq-item",
  ".pm-made",
  ".le-format-list > *",
  ".le-supervisor",
  ".le-workshop",
  ".le-calendar-label",
  ".ab-letter-heading",
  ".ab-letter-grid p:not(.eyebrow)",
  ".ab-pillars .page-width > :is(.eyebrow, h2)",
  ".pm-hold .page-width > *",
  ".pm-india .page-width > .eyebrow",
  ".ab-pillar",
  ".pathway",
  ".hr-hint",
  ".co-house",
  ".co-room-detail",
  ".house-photo",
  ".house-lede",
  ".page-closing .page-width > *",
  ".invitation-content > *",
].join(",");

const PARALLAX: Array<[string, number]> = [
  [".opening-scene", 0.16],
  [".pm-scene", 0.07],
  [".co-hero-scene", 0.07],
  [".le-hero-scenes", 0.07],
  [".house-photo", 0.05],
  [".workspace-preview", 0.035],
  [".ab-hero-scene", 0.06],
];

const SPOT = ".opening, .pm-hero, .co-hero, .le-hero, .ab-hero";

/** Scroll reveals, parallax, hero spotlight and magnetic buttons. Call once from the root layout. */
export function useSiteMotion(routeKey: string) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // The page content hydrates after the layout does. Touching its DOM earlier would cause a hydration
    // mismatch, so wait until React has taken over the page.
    let timer = 0;
    let stop: (() => void) | undefined;
    const poll = (n: number) => {
      const page = document.querySelector("main .auradeck-page");
      const hydrated = !!page && Object.keys(page).some((k) => k.startsWith("__reactFiber$"));
      if (hydrated || n > 60) stop = setup();
      else timer = window.setTimeout(() => poll(n + 1), 80);
    };
    poll(0);
    return () => {
      window.clearTimeout(timer);
      stop?.();
    };
  }, [routeKey]);
}

function setup(): () => void {
  {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups: Array<() => void> = [];

    // 1. Reveal on scroll (only for things that start below the fold).
    const seen = new Map<Element, number>();
    const items = [...document.querySelectorAll<HTMLElement>(`main :is(${REVEAL})`)].filter(
      (el) => !el.closest(".home-scene") && !el.closest("[data-rv]") && !(el.parentElement && el.parentElement.closest("[data-rv]")),
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          el.dataset["rv"] = "1";
          const delay = Number(el.style.getPropertyValue("--rv-i") || 0) * 90 + 1900;
          window.setTimeout(() => {
            delete el.dataset["rv"];
            el.style.removeProperty("--rv-i");
          }, delay);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    for (const el of items) {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92) continue; // already on screen: leave it be
      const parent = el.parentElement;
      const idx = parent ? (seen.get(parent) ?? 0) : 0;
      if (parent) seen.set(parent, idx + 1);
      el.style.setProperty("--rv-i", String(Math.min(idx, 6)));
      el.dataset["rv"] = "0";
      io.observe(el);
    }
    cleanups.push(() => {
      io.disconnect();
      for (const el of items) {
        delete el.dataset["rv"];
        el.style.removeProperty("--rv-i");
      }
    });

    // 2. Parallax (uses the independent `translate` property so hover transforms keep working).
    const para: Array<[HTMLElement, number]> = [];
    for (const [sel, f] of PARALLAX) for (const el of document.querySelectorAll<HTMLElement>(`main ${sel}`)) para.push([el, f]);
    let raf = 0;
    const paint = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const [el, f] of para) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        const dy = r.top + r.height / 2 - vh / 2;
        el.style.translate = `0 ${(-dy * f).toFixed(1)}px`;
      }
      const max = document.documentElement.scrollHeight - vh;
      document.documentElement.style.setProperty("--sp", String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
      for (const [el] of para) el.style.removeProperty("translate");
    });

    if (fine) {
      // 3. A soft pool of light that follows the pointer across each hero.
      for (const hero of document.querySelectorAll<HTMLElement>(`main :is(${SPOT})`)) {
        hero.classList.add("spot");
        const move = (e: PointerEvent) => {
          const r = hero.getBoundingClientRect();
          hero.style.setProperty("--mx", `${e.clientX - r.left}px`);
          hero.style.setProperty("--my", `${e.clientY - r.top}px`);
          hero.style.setProperty("--spot", "1");
        };
        const leave = () => hero.style.setProperty("--spot", "0");
        hero.addEventListener("pointermove", move);
        hero.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          hero.removeEventListener("pointermove", move);
          hero.removeEventListener("pointerleave", leave);
          hero.classList.remove("spot");
        });
      }

      // 4. Cards tilt towards the pointer and carry a soft light under it.
      const cards = [
        ...document.querySelectorAll<HTMLElement>(
          "main :is(.le-format-list > li, .pm-feature, .pm-phase, .pm-stats > li, .le-supervisor, .le-workshop)",
        ),
      ];
      for (const c of cards) {
        c.classList.add("tilt");
        const move = (e: PointerEvent) => {
          const r = c.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          c.style.setProperty("--rx", `${((0.5 - py) * 8).toFixed(2)}deg`);
          c.style.setProperty("--ry", `${((px - 0.5) * 10).toFixed(2)}deg`);
          c.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
          c.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
        };
        const leave = () => {
          c.style.setProperty("--rx", "0deg");
          c.style.setProperty("--ry", "0deg");
        };
        c.addEventListener("pointermove", move);
        c.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          c.removeEventListener("pointermove", move);
          c.removeEventListener("pointerleave", leave);
          c.classList.remove("tilt");
          c.style.removeProperty("--rx");
          c.style.removeProperty("--ry");
        });
      }

      // 5. Buttons lean towards the pointer.
      const pills = [...document.querySelectorAll<HTMLElement>(".pill")];
      for (const p of pills) {
        const move = (e: PointerEvent) => {
          const r = p.getBoundingClientRect();
          const x = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
          const y = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
          p.style.translate = `${(x * 7).toFixed(1)}px ${(y * 5).toFixed(1)}px`;
        };
        const leave = () => (p.style.translate = "");
        p.addEventListener("pointermove", move);
        p.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          p.removeEventListener("pointermove", move);
          p.removeEventListener("pointerleave", leave);
          p.style.translate = "";
        });
      }
    }

    return () => cleanups.forEach((c) => c());
  }
}
