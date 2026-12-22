import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { CONTACT, CONTACT_EMAIL, type ContactTemplate } from "@/lib/contact";

type Props = {
  /** A key of CONTACT (the subject and the short outline for that button). */
  topic?: keyof typeof CONTACT;
  /** Use instead of a topic when the subject depends on the button, for example its card title. */
  template?: ContactTemplate;
  className?: string;
  children: ReactNode;
};

/**
 * A "write to us" button that works for everyone. A plain mailto link does nothing when no email app is set up
 * (most desktop browsers), so clicking opens a small menu: Gmail in a new tab, the email app, or copy the address.
 * Without JavaScript it is still a normal mailto link.
 */
export function ContactLink({ topic, template, className, children }: Props) {
  const t: ContactTemplate = template ?? CONTACT[topic ?? "general"];
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const trigger = useRef<HTMLAnchorElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const subject = encodeURIComponent(t.subject);
  const body = encodeURIComponent(t.body);
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}&su=${subject}&body=${body}`;

  const close = (refocus = false) => {
    setOpen(false);
    setPos(null);
    if (refocus) trigger.current?.focus();
  };

  // Place the menu under the button (or above it when there is no room), kept inside the screen.
  useEffect(() => {
    if (!open) return;
    const place = () => {
      const a = trigger.current?.getBoundingClientRect();
      const p = panel.current;
      if (!a || !p) return;
      if (a.bottom < 0 || a.top > window.innerHeight) return close(); // the button has scrolled out of view
      const w = p.offsetWidth;
      const h = p.offsetHeight;
      const left = Math.min(Math.max(12, a.left), window.innerWidth - w - 12);
      let top = a.bottom + 10;
      if (top + h > window.innerHeight - 12) top = Math.max(12, a.top - h - 10);
      setPos({ top, left });
    };
    place();
    panel.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onDown = (e: PointerEvent) => {
      const el = e.target as Node;
      if (!panel.current?.contains(el) && !trigger.current?.contains(el)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", place);
    const onScroll = () => place(); // the menu follows the button while the page scrolls
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", place);
    };
  }, [open]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const i = document.createElement("textarea");
      i.value = CONTACT_EMAIL;
      document.body.appendChild(i);
      i.select();
      document.execCommand("copy");
      i.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <>
      <a
        ref={trigger}
        href={mailto}
        className={className}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={(e) => {
          e.preventDefault();
          if (open) close();
          else setOpen(true);
        }}
      >
        {children}
      </a>
      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={panel}
            role="dialog"
            aria-label="Choose how to email us"
            className="contact-pop"
            style={{ top: pos?.top ?? 0, left: pos?.left ?? 0, visibility: pos ? "visible" : "hidden" }}
          >
            <p className="contact-pop-title">
              Write to us at <strong>{CONTACT_EMAIL}</strong>
            </p>
            <a className="contact-pop-opt" href={gmail} target="_blank" rel="noopener noreferrer" onClick={() => close()}>
              Open in Gmail
            </a>
            <a className="contact-pop-opt" href={mailto} onClick={() => close()}>
              Open in your email app
            </a>
            <button type="button" className="contact-pop-opt" onClick={copy}>
              {copied ? "Address copied ✓" : "Copy email address"}
            </button>
            <p className="contact-pop-note">
              The subject and a short outline are filled in for you. We use what you send only to reply.{" "}
              <Link to="/privacy" onClick={() => close()}>
                Privacy Policy
              </Link>
            </p>
          </div>,
          document.body,
        )}
    </>
  );
}
