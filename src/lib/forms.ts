/**
 * Sending a form to the shared "Auradeck Form Responses" Google Sheet.
 * Every form uses its own name; the sheet keeps one tab per form name, and creates the tab and its
 * column headings the first time a new form name arrives. See src/routes/api.forms.ts for the server side.
 */
export type FormValue = string | string[];

/** Returns true only when the answers were really written to the sheet. */
export function newSubmissionId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

/** `id` makes a retry or a double click safe: the server stores one submission per id. */
export async function sendForm(form: string, data: Record<string, FormValue>, website = "", id = newSubmissionId()): Promise<boolean> {
  try {
    const res = await fetch("/api/forms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ form, data, website, id }),
    });
    if (!res.ok) return false;
    const json = (await res.json()) as { ok?: boolean };
    return json.ok === true;
  } catch {
    return false;
  }
}
