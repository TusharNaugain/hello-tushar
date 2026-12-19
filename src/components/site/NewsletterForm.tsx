import { useEffect, useRef, useState, type FormEvent } from "react";
import { EMAIL_RE, PRIVACY_URL, notesRoles, rateLimited, subscribe, track, type NotesRole } from "@/lib/newsletter";

type State = "idle" | "sending" | "done" | "duplicate" | "server-error" | "spam";

/** The Notes from a Tuesday email collector (Website Revision Brief, section 6). Used on the homepage, /notes and the popup. */
export function NewsletterForm({ idPrefix = "nf", onDone }: { idPrefix?: string; onDone?: () => void }) {
  const [state, setState] = useState<State>("idle");
  const [emailError, setEmailError] = useState("");
  const [consentError, setConsentError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = formRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          track("newsletter_form_view", { place: idPrefix });
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [idPrefix]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "").trim();
    const firstName = String(fd.get("firstName") ?? "").trim() || undefined;
    const role = (String(fd.get("role") ?? "") || undefined) as NotesRole | undefined;
    const consent = !!fd.get("consent");
    const website = String(fd.get("website") ?? "");

    let bad = false;
    if (!EMAIL_RE.test(email)) {
      setEmailError("Please enter a valid email address.");
      bad = true;
    } else setEmailError("");
    if (!consent) {
      setConsentError("Please tick the box to agree before subscribing.");
      bad = true;
    } else setConsentError("");
    if (bad) {
      (EMAIL_RE.test(email) ? document.getElementById(`${idPrefix}-consent`) : emailRef.current)?.focus();
      return;
    }
    if (rateLimited()) {
      setState("spam");
      return;
    }
    setState("sending");
    track("newsletter_submit", { place: idPrefix });
    try {
      const result = await subscribe({ email, firstName, role, consent, website });
      if (result === "ok") {
        setState("done");
        onDone?.();
      } else setState(result);
    } catch {
      setState("server-error");
    }
  }

  if (state === "done")
    return (
      <div className="nf-status" role="status">
        <p className="nf-success">Thank you. Please check your inbox to confirm your subscription.</p>
        <p className="nf-note">
          <strong>Preview only:</strong> the newsletter service is not connected yet, so nothing was saved.
        </p>
      </div>
    );

  const message =
    state === "duplicate"
      ? "You’re already on the list."
      : state === "server-error"
        ? "Something went wrong on our side. Please try again."
        : state === "spam"
          ? "We couldn’t verify that request. Please wait a minute and try again."
          : "";

  return (
    <form ref={formRef} className="nf" onSubmit={onSubmit} noValidate>
      <div className="nf-grid">
        <div className="nf-field nf-wide">
          <label htmlFor={`${idPrefix}-email`}>Email</label>
          <input
            id={`${idPrefix}-email`}
            ref={emailRef}
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-required="true"
            aria-invalid={!!emailError}
            aria-describedby={emailError ? `${idPrefix}-email-error` : undefined}
          />
          {emailError && (
            <p id={`${idPrefix}-email-error`} className="nf-error" role="alert">
              {emailError}
            </p>
          )}
        </div>
        <div className="nf-field">
          <label htmlFor={`${idPrefix}-name`}>First name (optional)</label>
          <input id={`${idPrefix}-name`} name="firstName" type="text" autoComplete="given-name" />
        </div>
        <div className="nf-field">
          <label htmlFor={`${idPrefix}-role`}>I am a... (optional)</label>
          <select id={`${idPrefix}-role`} name="role" defaultValue="">
            <option value="">Choose one</option>
            {notesRoles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
      </div>
      {/* Honeypot: hidden from people, filled in by bots. */}
      <div className="nf-hp" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Website</label>
        <input id={`${idPrefix}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="nf-consent" htmlFor={`${idPrefix}-consent`}>
        <input id={`${idPrefix}-consent`} name="consent" type="checkbox" required aria-required="true" aria-invalid={!!consentError} />
        <span>
          I agree to receive Notes from a Tuesday by email. I can unsubscribe at any time. See our{" "}
          <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer">
            Privacy Policy
          </a>
          .
        </span>
      </label>
      {consentError && (
        <p className="nf-error" role="alert">
          {consentError}
        </p>
      )}
      <div className="nf-actions">
        <button type="submit" className="pill pill-light" disabled={state === "sending"}>
          {state === "sending" ? "Subscribing…" : "Subscribe"}
        </button>
        {state === "server-error" && (
          <button type="button" className="text-link" onClick={() => formRef.current?.requestSubmit()}>
            Retry
          </button>
        )}
      </div>
      <p className="nf-live" role="alert" aria-live="assertive">
        {message}
      </p>
    </form>
  );
}
