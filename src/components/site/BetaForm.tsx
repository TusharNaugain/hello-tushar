import { useState, type FormEvent } from "react";
import { z } from "zod";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().trim().min(2, "Please share your name"),
  email: z.string().trim().email("Please enter a valid email"),
  role: z.string().min(1, "Please choose one"),
  interest: z.array(z.string()).min(1, "Pick at least one"),
  message: z.string().max(800).optional(),
});

type Props = { kind?: "beta" | "community"; className?: string };

/**
 * PROTOTYPE PLACEHOLDER: no beta registration backend has been connected.
 * Submissions are validated and then discarded; wire `submit` to the real endpoint before launch.
 */
async function submit(_: unknown) {
  await new Promise((r) => setTimeout(r, 900));
}

export function BetaForm({ kind = "beta", className }: Props) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const interests = ["Practice Management", "House of Therapists", "Professional Development"];

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      name: fd.get("name"),
      email: fd.get("email"),
      role: fd.get("role") ?? "",
      interest: fd.getAll("interest"),
      message: (fd.get("message") as string) || undefined,
    });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) errs[String(i.path[0])] ??= i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setState("sending");
    try {
      await submit(parsed.data);
      setState("done");
    } catch {
      setState("error");
    }
  }

  if (state === "done")
    return (
      <div role="status" className={cn("border-t border-current/20 pt-10", className)} style={{ animation: "rise .8s both" }}>
        <p className="font-display text-5xl">The door is open.</p>
        <p className="mt-4 max-w-md opacity-75">Thank you — your details passed validation. <b>This is a review prototype:</b> nothing was sent or stored yet.</p>
        <button onClick={() => setState("idle")} className="mt-6 text-sm underline underline-offset-4">Send another</button>
      </div>
    );

  const field = "w-full border-0 border-b border-current/30 bg-transparent px-0 py-3 text-lg outline-hidden placeholder:opacity-40 focus:border-current";
  return (
    <form onSubmit={onSubmit} noValidate className={cn("space-y-8", className)}>
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className="eyebrow opacity-60">Name</label>
          <input id="f-name" name="name" autoComplete="name" className={field} aria-invalid={!!errors["name"]} />
          {errors["name"] && <p className="mt-2 text-sm text-clay">{errors["name"]}</p>}
        </div>
        <div>
          <label htmlFor="f-email" className="eyebrow opacity-60">Email</label>
          <input id="f-email" name="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors["email"]} />
          {errors["email"] && <p className="mt-2 text-sm text-clay">{errors["email"]}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="f-role" className="eyebrow opacity-60">You are</label>
        <select id="f-role" name="role" defaultValue="" className={cn(field, "appearance-none")}>
          <option value="" disabled>Choose one</option>
          <option>Therapist in private practice</option>
          <option>Therapist in an organisation</option>
          <option>Trainee or early career</option>
          <option>Supervisor or trainer</option>
          <option>Other</option>
        </select>
        {errors["role"] && <p className="mt-2 text-sm text-clay">{errors["role"]}</p>}
      </div>
      <fieldset>
        <legend className="eyebrow opacity-60">Interested in</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {interests.map((i) => (
            <label key={i} className="cursor-pointer">
              <input type="checkbox" name="interest" value={i} className="peer sr-only" defaultChecked={kind === "community" && i === "House of Therapists"} />
              <span className="block rounded-full border border-current/30 px-4 py-2 text-sm transition peer-checked:border-mulberry peer-checked:bg-mulberry peer-checked:text-linen peer-focus-visible:outline-2">{i}</span>
            </label>
          ))}
        </div>
        {errors["interest"] && <p className="mt-2 text-sm text-clay">{errors["interest"]}</p>}
      </fieldset>
      <div>
        <label htmlFor="f-msg" className="eyebrow opacity-60">Anything you'd like us to know (optional)</label>
        <textarea id="f-msg" name="message" rows={3} className={cn(field, "resize-none")} />
      </div>
      {state === "error" && <p role="alert" className="text-clay">Something went wrong. Please try again.</p>}
      <div className="flex flex-wrap items-center gap-6">
        <button disabled={state === "sending"} className="rounded-full bg-mulberry px-8 py-4 text-sm font-semibold text-linen transition hover:bg-mulberry-deep disabled:opacity-60">
          {state === "sending" ? "Opening…" : "Get early access"}
        </button>
        <p className="max-w-xs text-xs opacity-60">Prototype form — not yet connected to Auradeck's registration system.</p>
      </div>
    </form>
  );
}
