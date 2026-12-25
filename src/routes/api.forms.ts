import { createFileRoute } from "@tanstack/react-router";

/**
 * Receives a form from the website and appends it to the Google Sheet through an Apps Script web app.
 * The script address and the shared secret live in the environment (FORMS_SCRIPT_URL, FORMS_SECRET),
 * never in the browser or the repository. Answers only count as sent when the sheet confirms the row.
 */
const MAX_BODY = 60_000;
const MAX_KEYS = 80;
const MAX_VALUE = 2_000;
const FORM_NAME = /^[A-Za-z0-9][A-Za-z0-9 \-]{0,59}$/;

const hits = new Map<string, number[]>();
/** Submission ids already saved (or being saved): a retry or double click with the same id writes one row. */
const recent = new Map<string, { at: number; done: Promise<boolean> }>();
function claim(id: string, work: () => Promise<boolean>): Promise<boolean> {
  const now = Date.now();
  for (const [k, v] of recent) if (now - v.at > 10 * 60_000) recent.delete(k);
  const seen = recent.get(id);
  if (seen) return seen.done;
  const done = work().then((ok) => {
    if (!ok) recent.delete(id); // a failed save may be tried again
    return ok;
  });
  recent.set(id, { at: now, done });
  return done;
}

/** True when the request comes from this site (or has no Origin, like a plain server-to-server call). */
function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const host = request.headers.get("x-forwarded-host") ?? new URL(request.url).host;
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** One structured log line per submission. Never log answers or personal details. */
function log(entry: Record<string, unknown>) {
  console.log(JSON.stringify({ evt: "form_submit", ...entry }));
}
function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5_000) hits.clear();
  return recent.length > 6;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

async function writeToSheet(url: string, secret: string, form: string, data: Record<string, string>): Promise<boolean> {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ secret, form, data }),
        redirect: "follow",
        signal: AbortSignal.timeout(20_000),
      });
      if (res.ok) {
        const out = (await res.json()) as { ok?: boolean };
        if (out.ok === true) return true;
      }
    } catch {
      /* try again */
    }
    await new Promise((r) => setTimeout(r, 600 * (attempt + 1)));
  }
  return false;
}

export const Route = createFileRoute("/api/forms")({
  server: {
    handlers: {
      POST: async ({ request }: { request: Request }) => {
        const started = Date.now();
        const url = process.env["FORMS_SCRIPT_URL"];
        const secret = process.env["FORMS_SECRET"];
        if (!url || !secret) return json({ ok: false, error: "not-configured" }, 503);

        if (!sameOrigin(request)) return json({ ok: false, error: "forbidden" }, 403);
        if (!(request.headers.get("content-type") ?? "").includes("application/json")) return json({ ok: false, error: "bad-request" }, 415);

        const ip = (request.headers.get("x-forwarded-for") ?? "unknown").split(",")[0]?.trim() ?? "unknown";
        if (limited(ip)) return json({ ok: false, error: "slow-down" }, 429);

        const raw = await request.text();
        if (raw.length > MAX_BODY) return json({ ok: false, error: "too-large" }, 413);
        let body: { form?: unknown; data?: unknown; website?: unknown; id?: unknown };
        try {
          body = JSON.parse(raw);
        } catch {
          return json({ ok: false, error: "bad-request" }, 400);
        }

        // Hidden field that only bots fill in: pretend it worked, store nothing.
        if (typeof body.website === "string" && body.website.trim() !== "") return json({ ok: true });

        const form = typeof body.form === "string" ? body.form : "";
        if (!FORM_NAME.test(form)) return json({ ok: false, error: "bad-form" }, 400);
        if (!body.data || typeof body.data !== "object" || Array.isArray(body.data)) return json({ ok: false, error: "bad-data" }, 400);

        const entries = Object.entries(body.data as Record<string, unknown>);
        if (entries.length === 0 || entries.length > MAX_KEYS) return json({ ok: false, error: "bad-data" }, 400);
        const data: Record<string, string> = {};
        for (const [k, v] of entries) {
          if (k.length > 120) return json({ ok: false, error: "bad-data" }, 400);
          const text = Array.isArray(v) ? v.map(String).join(", ") : v == null ? "" : String(v);
          data[k] = text.slice(0, MAX_VALUE);
        }

        const id = typeof body.id === "string" && /^[\w-]{8,64}$/.test(body.id) ? body.id : "";
        const stored = id ? await claim(id, () => writeToSheet(url, secret, form, data)) : await writeToSheet(url, secret, form, data);
        log({ form, ok: stored, ms: Date.now() - started, fields: entries.length });
        return stored ? json({ ok: true }) : json({ ok: false, error: "not-saved" }, 502);
      },
    },
  },
});
