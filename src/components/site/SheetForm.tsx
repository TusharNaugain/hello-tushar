import { useRef, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { newSubmissionId, sendForm, type FormValue } from "@/lib/forms";
import { useFormTracking } from "@/lib/useFormTracking";

/**
 * A form described as data: each field has a question, a sheet column title and a kind.
 * Answers go to the tab named `tab` in the shared "Auradeck Form Responses" Google Sheet
 * (see src/lib/forms.ts); the tab and its headings are created on the first submission.
 */
export type FieldDef = {
  /** Input name; also used to find the field when scrolling to an error. */
  id: string;
  /** Column heading in the sheet. */
  title: string;
  /** The question the visitor reads. */
  label: string;
  kind: "text" | "email" | "tel" | "url" | "textarea" | "radio" | "checkbox";
  options?: string[];
  required?: boolean;
  help?: string;
};

type Props = {
  tab: string;
  fields: FieldDef[];
  note?: string;
  doneTitle: string;
  doneText: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9][0-9\s-]{7,16}$/;

function check(f: FieldDef, values: string[]): string | undefined {
  const v = values[0] ?? "";
  if (f.required && values.length === 0) return f.kind === "radio" || f.kind === "checkbox" ? "Please choose an option." : "Please fill this in.";
  if (!v) return undefined;
  if (f.kind === "email" && !EMAIL.test(v)) return "Please enter a valid email address.";
  if (f.kind === "tel" && !PHONE.test(v)) return "Please enter your WhatsApp number with country code.";
  if (f.kind === "url" && !/^https?:\/\//i.test(v)) return "Please paste the full link, starting with https://";
  return undefined;
}

export function SheetForm({ tab, fields, note, doneTitle, doneText }: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "failed">("idle");
  const submissionId = useRef(newSubmissionId());
  const track = useFormTracking(tab);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const answers = (id: string) => fd.getAll(id).map((v) => String(v).trim()).filter(Boolean);
    const errs: Record<string, string> = {};
    for (const f of fields) {
      const m = check(f, answers(f.id));
      if (m) errs[f.id] = m;
    }
    setErrors(errs);
    const first = fields.find((f) => errs[f.id]);
    if (first) {
      track.validationError(fields.filter((f) => errs[f.id]).map((f) => f.id));
      document.getElementById(`field-${first.id}`)?.scrollIntoView({ block: "center" });
      return;
    }
    setState("sending");
    const data: Record<string, FormValue> = {};
    for (const f of fields) {
      const all = answers(f.id);
      data[f.title] = f.kind === "checkbox" && all.length !== 1 ? all : (all[0] ?? "");
    }
    const sent = await sendForm(tab, data, String(fd.get("website") ?? ""), submissionId.current);
    setState(sent ? "done" : "failed");
    if (sent) track.submitted();
    else track.failed();
  }

  if (state === "done")
    return (
      <div className="hf-done" role="status">
        <h2>{doneTitle}</h2>
        <p>{doneText}</p>
      </div>
    );

  return (
    <form className="hf-form" onSubmit={onSubmit} onFocus={track.onFocus} noValidate data-clarity-mask="True">
      {note && <p className="hf-note">{note}</p>}
      {fields.map((f) => {
        const err = errors[f.id];
        return (
          <div className="hf-field" id={`field-${f.id}`} key={f.id}>
            <p className="hf-label">
              {f.label}
              {f.required && <span aria-hidden="true"> *</span>}
            </p>
            {f.help && <p className="hf-help">{f.help}</p>}
            {f.kind === "textarea" ? (
              <textarea className="hf-input hf-area" name={f.id} rows={4} aria-label={f.label} />
            ) : f.kind === "radio" || f.kind === "checkbox" ? (
              <div className="hf-choices">
                {(f.options ?? []).map((o) => (
                  <label className="hf-choice" key={o}>
                    <input type={f.kind} name={f.id} value={o} />
                    <span>{o}</span>
                  </label>
                ))}
              </div>
            ) : (
              <input
                className="hf-input"
                name={f.id}
                type={f.kind}
                aria-label={f.label}
                autoComplete={f.kind === "email" ? "email" : f.kind === "tel" ? "tel" : f.id === "name" ? "name" : "off"}
              />
            )}
            {err && (
              <p className="hf-error" role="alert">
                {err}
              </p>
            )}
          </div>
        );
      })}

      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hf-hp" />

      {state === "failed" && (
        <p className="hf-error" role="alert">
          We couldn’t send this just now. Your answers are still here: please try again, or write to hello@getauradeck.com.
        </p>
      )}

      <button type="submit" className="hf-submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send"}
        <ArrowRight aria-hidden="true" size={18} />
      </button>
    </form>
  );
}
