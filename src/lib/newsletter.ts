/**
 * Notes from a Tuesday: signup plumbing (Website Revision Brief, sections 5 and 6).
 *
 * PROTOTYPE PLACEHOLDER: no email service is connected yet (Buttondown, Brevo or Mailchimp, to be confirmed by
 * the team). `subscribe` validates the answers and then discards them. When the service is chosen, replace the
 * body of `subscribe` with a call to a server route that: validates again, blocks duplicates (return "duplicate"),
 * sends the double opt-in confirmation email, and adds the person only after they confirm.
 */
export type NotesRole = "Therapist" | "Counsellor" | "Student or trainee" | "Other";
export const notesRoles: NotesRole[] = ["Therapist", "Counsellor", "Student or trainee", "Other"];

export type NotesSignup = { email: string; firstName?: string | undefined; role?: NotesRole | undefined; consent: boolean; website?: string | undefined };
export type SubscribeResult = "ok" | "duplicate" | "server-error" | "spam";

export const PRIVACY_URL = "https://www.getauradeck.com/privacy";
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const RATE_KEY = "auradeck-notes-attempts";

/** Client-side rate limit: at most 3 attempts a minute. The server must enforce its own as well. */
export function rateLimited(): boolean {
  try {
    const now = Date.now();
    const recent = (JSON.parse(sessionStorage.getItem(RATE_KEY) ?? "[]") as number[]).filter((t) => now - t < 60_000);
    recent.push(now);
    sessionStorage.setItem(RATE_KEY, JSON.stringify(recent));
    return recent.length > 3;
  } catch {
    return false;
  }
}

/** Analytics hook: forwards to dataLayer if a tag manager is present and always emits a DOM event. */
export function track(event: "newsletter_form_view" | "newsletter_submit" | "newsletter_confirmed", detail: Record<string, unknown> = {}) {
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer?.push({ event, ...detail });
  window.dispatchEvent(new CustomEvent("auradeck:track", { detail: { event, ...detail } }));
}

export async function subscribe(signup: NotesSignup): Promise<SubscribeResult> {
  if (signup.website) return "spam"; // honeypot field was filled in
  await new Promise((r) => setTimeout(r, 800));
  return "ok";
}
