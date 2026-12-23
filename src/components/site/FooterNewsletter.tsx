import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { EMAIL_RE, PRIVACY_URL, rateLimited, subscribe, track } from "@/lib/newsletter";

type State = "idle" | "sending" | "done" | "duplicate" | "error";

/** Small email-only newsletter box in the footer, under the Get started links. */
export function FooterNewsletter() {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "").trim();
    const website = String(fd.get("website") ?? "");
    if (!EMAIL_RE.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    if (rateLimited()) {
      setError("Please wait a minute and try again.");
      return;
    }
    setState("sending");
    track("newsletter_submit", { place: "footer" });
    try {
      const result = await subscribe({ email, consent: true, website });
      setState(result === "ok" ? "done" : result === "duplicate" ? "duplicate" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <div className="footer-news">
      <p className="eyebrow" id="footer-news-title">Newsletter</p>
      <div className="footer-news-box">
        <p className="footer-news-lede">A short note, every Tuesday.</p>
        {state === "done" ? (
          <p className="footer-news-msg" role="status">
            Thank you. Please check your inbox to confirm.
          </p>
        ) : (
          <form className="footer-news-form" onSubmit={onSubmit} noValidate aria-labelledby="footer-news-title">
            <label className="footer-news-sr" htmlFor="footer-news-email">
              Email
            </label>
            <input
              id="footer-news-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Email me the Tuesday note"
              required
              aria-invalid={!!error}
              aria-describedby={error ? "footer-news-error" : undefined}
            />
            {/* Honeypot: hidden from people, filled in by bots. */}
            <input className="nf-hp" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button type="submit" aria-label="Subscribe" disabled={state === "sending"}>
              <ArrowRight aria-hidden="true" size={18} />
            </button>
          </form>
        )}
        {error && (
          <p id="footer-news-error" className="footer-news-msg" role="alert">
            {error}
          </p>
        )}
        {state === "duplicate" && <p className="footer-news-msg" role="status">You’re already on the list.</p>}
        {state === "error" && <p className="footer-news-msg" role="alert">Something went wrong. Please try again.</p>}
        {state !== "done" && (
          <p className="footer-news-fine">
            Unsubscribe anytime.{" "}
            <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer">
              Privacy
            </a>
          </p>
        )}
      </div>
    </div>
  );
}
