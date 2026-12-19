import { X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";

const STORAGE_KEY = "auradeck-newsletter";
const SHOW_AFTER_MS = 18000;
const SHOW_AT_SCROLL = 0.55;
const QUIET_DAYS = 30;

/**
 * PROTOTYPE PLACEHOLDER: no newsletter service is connected. The email is validated in the browser and
 * then discarded. Wire `submit` to the real list (Mailchimp, Buttondown, a Google Form, ...) before launch.
 */
async function submit(_: { email: string }) {
  await new Promise((r) => setTimeout(r, 700));
}

function quiet() {
  try {
    const t = Number(localStorage.getItem(STORAGE_KEY));
    return Number.isFinite(t) && t > Date.now();
  } catch {
    return false;
  }
}
function snooze() {
  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now() + QUIET_DAYS * 864e5));
  } catch {
    /* private mode: it simply may show again */
  }
}

/** Newsletter sign-up that appears once, after a short while or when the reader is well into the page. */
export function NewsletterPopup() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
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
    const timer = window.setTimeout(show, SHOW_AFTER_MS);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max > SHOW_AT_SCROLL) show();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const close = useCallback(() => {
    snooze();
    setOpen(false);
    returnTo.current?.focus?.();
  }, []);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        const nodes = document.querySelectorAll<HTMLElement>(".nl-dialog button, .nl-dialog input");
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
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError("Please enter a valid email address.");
      inputRef.current?.focus();
      return;
    }
    setError("");
    setState("sending");
    await submit({ email });
    snooze();
    setState("done");
  }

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
        {state === "done" ? (
          <div className="nl-body" role="status">
            <h2 id="nl-title">You’re on the list.</h2>
            <p>Thank you. We’ll send a short, calm note now and then.</p>
            <p className="nl-note">
              <strong>Preview only:</strong> the newsletter isn’t connected yet, so nothing was saved.
            </p>
            <button type="button" className="nl-button" onClick={close}>
              Close
            </button>
          </div>
        ) : (
          <form className="nl-body" onSubmit={onSubmit} noValidate>
            <p className="nl-eyebrow">Newsletter</p>
            <h2 id="nl-title">Calm notes for the work behind the work.</h2>
            <p>
              A short note now and then: practice tips, updates from House of Therapists and what’s new at
              Auradeck. No spam.
            </p>
            <label htmlFor="nl-email" className="nl-label">
              Email address
            </label>
            <input
              id="nl-email"
              ref={inputRef}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              aria-invalid={!!error}
              aria-describedby={error ? "nl-error" : undefined}
            />
            {error && (
              <p id="nl-error" className="nl-error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="nl-button" disabled={state === "sending"}>
              {state === "sending" ? "Subscribing…" : "Subscribe"}
            </button>
            <p className="nl-note">You can unsubscribe at any time. Preview only: nothing is saved yet.</p>
          </form>
        )}
      </div>
    </div>
  );
}
