import { X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { NewsletterForm } from "./NewsletterForm";

const STORAGE_KEY = "auradeck-newsletter";
const MIN_TIME_ON_PAGE_MS = 8000; // exit intent only counts once the visitor has really looked around
const QUIET_DAYS = 1;

function quiet() {
  try {
    const t = Number(sessionStorage.getItem(STORAGE_KEY));
    return Number.isFinite(t) && t > Date.now();
  } catch {
    return false;
  }
}
function snooze() {
  try {
    sessionStorage.setItem(STORAGE_KEY, String(Date.now() + QUIET_DAYS * 864e5));
  } catch {
    /* private mode: it simply may show again */
  }
}

/** Newsletter sign-up that appears once, only on exit intent. The signup blocks on the page do the rest. */
export function NewsletterPopup() {
  const [open, setOpen] = useState(false);
  const returnTo = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (quiet()) return;
    let shown = false;
    const show = () => {
      if (shown) return;
      shown = true;
      returnTo.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    };
    // Exit intent: the pointer leaves through the top of the window (desktop only).
    const started = Date.now();
    const onLeave = (e: MouseEvent) => {
      if (e.relatedTarget === null && e.clientY <= 0 && Date.now() - started > MIN_TIME_ON_PAGE_MS) show();
    };
    document.addEventListener("mouseout", onLeave);
    return () => document.removeEventListener("mouseout", onLeave);
  }, []);

  const close = useCallback(() => {
    snooze();
    setOpen(false);
    returnTo.current?.focus?.();
  }, []);

  useEffect(() => {
    if (!open) return;
    document.querySelector<HTMLElement>(".nl-dialog input")?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        const nodes = document.querySelectorAll<HTMLElement>(".nl-dialog button, .nl-dialog input, .nl-dialog select, .nl-dialog a[href]");
        const list = [...nodes].filter((n) => !n.hasAttribute("disabled"));
        const first = list[0];
        const last = list[list.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div className="nl-backdrop" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className="nl-dialog" role="dialog" aria-modal="true" aria-labelledby="nl-title">
        <button type="button" className="nl-close" aria-label="Close" onClick={close}>
          <X aria-hidden="true" size={20} />
        </button>
        <div className="nl-art" aria-hidden="true">
          <img src="/images/lovable/logo-mark.webp" width={168} height={124} alt="" />
        </div>
        <div className="nl-body">
          <p className="nl-eyebrow">Notes from a Tuesday</p>
          <h2 id="nl-title">A short note, every Tuesday.</h2>
          <p>
            One practical idea and one human moment for the work behind the work. Under five minutes. Unsubscribe
            anytime.
          </p>
          <NewsletterForm idPrefix="notes-popup" onDone={snooze} />
        </div>
      </div>
    </div>
  );
}
