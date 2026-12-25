import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { newSubmissionId, sendForm, type FormValue } from "@/lib/forms";
import { useFormTracking } from "@/lib/useFormTracking";

/**
 * "Join the House of Therapists" application, from the team's doc
 * (House of Therapists - Application Form & Room-Specific Questions).
 * Part 1 is for everyone; Part 2 shows only the questions for the rooms the applicant picks.
 *
 * Answers go to the "House Join" tab of the shared Google Sheet (see src/lib/forms.ts). The sheet column
 * titles come from COLUMNS below, in this order.
 */
const FORM_NAME = "House Join";
const COLUMNS: Array<[field: string, title: string]> = [
  ["name", "Full name"],
  ["whatsapp", "WhatsApp"],
  ["qualification", "Highest qualification"],
  ["qualificationOther", "Qualification (other)"],
  ["role", "Current role"],
  ["roleOther", "Role (other)"],
  ["years", "Years of experience"],
  ["rooms", "Rooms"],
  ["verify", "Referral Circle: how to verify"],
  ["verifyLink", "Referral Circle: profile link"],
  ["referralAreas", "Referral Circle: areas of practice"],
  ["referralAreasOther", "Referral Circle: areas (other)"],
  ["referralLanguages", "Referral Circle: languages"],
  ["referralMode", "Referral Circle: session mode"],
  ["referralTaking", "Referral Circle: taking referrals"],
  ["loungeYears", "Lounge: years in practice"],
  ["loungeInterests", "Lounge: areas of interest"],
  ["loungeInterestsOther", "Lounge: interests (other)"],
  ["roundtableTopic", "Roundtable: topic"],
  ["courtyardEvents", "Courtyard: events"],
  ["courtyardHost", "Courtyard: open to hosting"],
  ["earlyYears", "Early Career: years in practice"],
  ["earlyChallenge", "Early Career: biggest challenge"],
  ["visibility", "Phone number visible OK"],
  ["beta", "Practice management beta interest"],
];

const QUALIFICATIONS = [
  "Diploma / Post-Graduate Diploma in Counselling or Psychology",
  "B.A. / B.Sc. in Psychology",
  "M.A. / M.Sc. in Psychology or Counselling",
  "M.Phil. in Clinical Psychology (or equivalent)",
  "Ph.D. / Psy.D. in Psychology",
  "Currently pursuing a degree or diploma",
  "Other (please specify)",
];
const ROLES = [
  "Practising Therapist",
  "Psychologist or Counsellor not currently practising",
  "Psychology or counselling trainee",
  "Other (please specify)",
];
const ROOMS = [
  { id: "roundtable", label: "The Roundtable", note: "all stages, including 5 to 7 years" },
  { id: "early", label: "The Early Career Studio", note: "0 to 4 years" },
  { id: "lounge", label: "The Practitioners’ Lounge", note: "8+ years" },
  { id: "referral", label: "The Referral Circle", note: "verified practising therapists" },
  { id: "courtyard", label: "The Events Courtyard", note: "all members" },
  { id: "help", label: "Help me choose", note: "" },
] as const;
const VERIFY = [
  "LinkedIn profile link",
  "Professional website link",
  "Degree certificate or CV (shared privately with an admin)",
];

type Errors = Partial<Record<"name" | "whatsapp" | "qualification" | "role" | "years" | "rooms" | "visibility", string>>;

function Choice({
  type,
  name,
  value,
  label,
  checked,
  onChange,
}: {
  type: "radio" | "checkbox";
  name: string;
  value: string;
  label: string;
  checked?: boolean | undefined;
  onChange?: ((checked: boolean) => void) | undefined;
}) {
  return (
    <label className="hf-choice">
      <input
        type={type}
        name={name}
        value={value}
        checked={checked}
        onChange={onChange ? (e) => onChange(e.currentTarget.checked) : undefined}
      />
      <span>{label}</span>
    </label>
  );
}

function Field({
  id,
  label,
  required,
  help,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  help?: string | undefined;
  error?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div className="hf-field" id={`field-${id}`}>
      <p className="hf-label">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </p>
      {help && <p className="hf-help">{help}</p>}
      {children}
      {error && (
        <p className="hf-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function HouseJoinForm() {
  const [rooms, setRooms] = useState<string[]>([]);
  const [qualification, setQualification] = useState("");
  const [role, setRole] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "failed">("idle");
  const submissionId = useRef(newSubmissionId());
  const track = useFormTracking(FORM_NAME);

  const has = (id: string) => rooms.includes(id);
  const toggleRoom = (id: string, on: boolean) =>
    setRooms((r) => (on ? [...r, id] : r.filter((x) => x !== id)));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const text = (k: string) => String(fd.get(k) ?? "").trim();
    const errs: Errors = {};
    if (text("name").length < 2) errs.name = "Please enter your full name.";
    if (!/^\+?[0-9][0-9\s-]{7,16}$/.test(text("whatsapp"))) errs.whatsapp = "Please enter your WhatsApp number with country code.";
    if (!qualification) errs.qualification = "Please choose one.";
    else if (qualification.startsWith("Other") && !text("qualificationOther")) errs.qualification = "Please tell us your qualification.";
    if (!role) errs.role = "Please choose one.";
    else if (role.startsWith("Other") && !text("roleOther")) errs.role = "Please tell us your role.";
    if (!/^\d{1,2}$/.test(text("years"))) errs.years = "Please enter completed years as a number (0 if you’re just starting out).";
    if (rooms.length === 0) errs.rooms = "Please choose at least one room.";
    if (!fd.get("visibility")) errs.visibility = "Please confirm this to continue.";
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      track.validationError(Object.keys(errs));
      document.getElementById(`field-${first}`)?.scrollIntoView({ block: "center" });
      return;
    }
    setState("sending");
    const data: Record<string, FormValue> = {};
    for (const [field, title] of COLUMNS) {
      const all = fd.getAll(field).map((v) => String(v).trim()).filter(Boolean);
      data[title] = field === "rooms" || all.length > 1 ? all : (all[0] ?? "");
    }
    const sent = await sendForm(FORM_NAME, data, text("website"), submissionId.current);
    setState(sent ? "done" : "failed");
    if (sent) track.submitted();
    else track.failed();
  }

  if (state === "done")
    return (
      <div className="hf-done" role="status">
        <h2>Thank you.</h2>
        <p>
          Once we’ve reviewed your application, we’ll send your joining details on WhatsApp.
        </p>
      </div>
    );

  return (
    <form className="hf-form" onSubmit={onSubmit} onFocus={track.onFocus} noValidate data-clarity-mask="True">
      <p className="hf-note">Please do not share any client information.</p>

      <Field id="name" label="What’s your full name?" required error={errors.name}>
        <input className="hf-input" name="name" autoComplete="name" aria-label="Full name" />
      </Field>

      <Field
        id="whatsapp"
        label="What’s your WhatsApp number, including country code?"
        required
        help="Example: +91 followed by your 10-digit mobile number."
        error={errors.whatsapp}
      >
        <input className="hf-input" name="whatsapp" type="tel" autoComplete="tel" aria-label="WhatsApp number" />
      </Field>

      <Field id="qualification" label="What is your highest qualification?" required error={errors.qualification}>
        <div className="hf-choices">
          {QUALIFICATIONS.map((q) => (
            <Choice key={q} type="radio" name="qualification" value={q} label={q} checked={qualification === q} onChange={() => setQualification(q)} />
          ))}
        </div>
        {qualification.startsWith("Other") && (
          <input className="hf-input hf-other" name="qualificationOther" placeholder="Please specify" aria-label="Other qualification" />
        )}
      </Field>

      <Field id="role" label="Which best describes your current role?" required error={errors.role}>
        <div className="hf-choices">
          {ROLES.map((r) => (
            <Choice key={r} type="radio" name="role" value={r} label={r} checked={role === r} onChange={() => setRole(r)} />
          ))}
        </div>
        {role.startsWith("Other") && (
          <input className="hf-input hf-other" name="roleOther" placeholder="Please specify" aria-label="Other role" />
        )}
      </Field>

      <Field
        id="years"
        label="How many years of professional experience do you have?"
        required
        help="Enter completed years. Enter 0 if you’re just starting out."
        error={errors.years}
      >
        <input className="hf-input hf-short" name="years" inputMode="numeric" aria-label="Years of experience" />
      </Field>

      <Field
        id="rooms"
        label="Which rooms would you like to join?"
        required
        help="All members receive Announcements."
        error={errors.rooms}
      >
        <div className="hf-choices">
          {ROOMS.map((r) => (
            <Choice
              key={r.id}
              type="checkbox"
              name="rooms"
              value={r.label}
              label={r.note ? `${r.label} (${r.note})` : r.label}
              checked={has(r.id)}
              onChange={(on) => toggleRoom(r.id, on)}
            />
          ))}
        </div>
      </Field>

      {has("referral") && (
        <>
          <Field id="verify" label="Only if you chose The Referral Circle: how would you like us to verify your professional profile?">
            <div className="hf-choices">
              {VERIFY.map((v) => (
                <Choice key={v} type="radio" name="verify" value={v} label={v} />
              ))}
            </div>
          </Field>
          <Field
            id="verifyLink"
            label="If you chose a LinkedIn or website link, paste it here."
            help="If you chose a degree certificate or CV, leave this blank. An admin will contact you privately to request it."
          >
            <input className="hf-input" name="verifyLink" type="url" aria-label="Profile link" />
          </Field>
        </>
      )}

      {/* Part 2: questions for the rooms chosen above, one group per room. */}
      {has("referral") && (
        <fieldset className="hf-room">
          <legend>The Referral Circle</legend>
          <p className="hf-room-note">Manual approval, within 2 days.</p>
          <Field id="referralAreas" label="Areas of practice / specializations">
            <div className="hf-choices">
              {["Anxiety & Stress", "Depression & Mood", "Trauma & PTSD", "Couples & Family Therapy", "Grief & Loss", "Children & Adolescents", "Neurodivergence (ADHD, Autism, etc.)", "Addictions", "Other (please specify)"].map((a) => (
                <Choice key={a} type="checkbox" name="referralAreas" value={a} label={a} />
              ))}
            </div>
            <input className="hf-input hf-other" name="referralAreasOther" placeholder="Other (please specify)" aria-label="Other area of practice" />
          </Field>
          <Field id="referralLanguages" label="Languages you practise in" help="Example: English, Hindi, Marathi">
            <input className="hf-input" name="referralLanguages" aria-label="Languages" />
          </Field>
          <Field id="referralMode" label="Session mode">
            <div className="hf-choices">
              {["Online", "In-person", "Both online and in-person"].map((m) => (
                <Choice key={m} type="radio" name="referralMode" value={m} label={m} />
              ))}
            </div>
          </Field>
          <Field id="referralTaking" label="Are you taking new referrals right now?">
            <div className="hf-choices">
              {["Yes, accepting referrals", "Waitlist only", "Not taking referrals right now"].map((m) => (
                <Choice key={m} type="radio" name="referralTaking" value={m} label={m} />
              ))}
            </div>
          </Field>
        </fieldset>
      )}

      {has("lounge") && (
        <fieldset className="hf-room">
          <legend>The Practitioners’ Lounge</legend>
          <p className="hf-room-note">Manual approval, within 2 days.</p>
          <Field id="loungeYears" label="Years in practice">
            <div className="hf-choices">
              {["8–10 years", "11–15 years", "15+ years"].map((m) => (
                <Choice key={m} type="radio" name="loungeYears" value={m} label={m} />
              ))}
            </div>
          </Field>
          <Field id="loungeInterests" label="Areas of interest">
            <div className="hf-choices">
              {["Supervision & Mentoring", "Private Practice Growth & Sustainability", "Complex/High Risk Cases", "Teaching & Training", "Ethics & Boundaries", "Peer Support", "Other (please specify)"].map((a) => (
                <Choice key={a} type="checkbox" name="loungeInterests" value={a} label={a} />
              ))}
            </div>
            <input className="hf-input hf-other" name="loungeInterestsOther" placeholder="Other (please specify)" aria-label="Other area of interest" />
          </Field>
        </fieldset>
      )}

      {has("roundtable") && (
        <fieldset className="hf-room">
          <legend>The Roundtable</legend>
          <p className="hf-room-note">Open room, automatic invite.</p>
          <Field
            id="roundtableTopic"
            label="What is a topic you want to discuss with peers?"
            help="Example: Managing client boundaries on WhatsApp, navigating burnout, or handling difficult sessions."
          >
            <input className="hf-input" name="roundtableTopic" aria-label="Topic" />
          </Field>
        </fieldset>
      )}

      {has("courtyard") && (
        <fieldset className="hf-room">
          <legend>The Events Courtyard</legend>
          <p className="hf-room-note">Open room, automatic invite.</p>
          <Field id="courtyardEvents" label="What kinds of events would you attend?">
            <div className="hf-choices">
              {["Workshops", "Case Panels", "Q&A Sessions", "Networking Meetups", "Conferences"].map((a) => (
                <Choice key={a} type="checkbox" name="courtyardEvents" value={a} label={a} />
              ))}
            </div>
          </Field>
          <Field id="courtyardHost" label="Would you be open to hosting or speaking at an event?">
            <div className="hf-choices">
              {["Yes, I’d love to host", "Maybe later", "Just attending for now"].map((m) => (
                <Choice key={m} type="radio" name="courtyardHost" value={m} label={m} />
              ))}
            </div>
          </Field>
        </fieldset>
      )}

      {has("early") && (
        <fieldset className="hf-room">
          <legend>The Early Career Studio</legend>
          <p className="hf-room-note">Open room, automatic invite.</p>
          <Field id="earlyYears" label="Years in practice">
            <div className="hf-choices">
              {["Student / Trainee (0 years)", "0–1 year", "2–4 years"].map((m) => (
                <Choice key={m} type="radio" name="earlyYears" value={m} label={m} />
              ))}
            </div>
          </Field>
          <Field
            id="earlyChallenge"
            label="What is your biggest challenge right now as an early-career therapist?"
            help="Example: Setting session fees, finding good supervision, or building a caseload."
          >
            <input className="hf-input" name="earlyChallenge" aria-label="Biggest challenge" />
          </Field>
        </fieldset>
      )}

      <Field id="visibility" label="Phone number visibility" required error={errors.visibility}>
        <Choice type="checkbox" name="visibility" value="yes" label="I understand that my phone number may be visible to other members in WhatsApp groups I join." />
      </Field>

      <Field id="beta" label="Auradeck practice management beta">
        <Choice type="checkbox" name="beta" value="yes" label="I’d like Auradeck to contact me about its practice management beta." />
      </Field>

      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hf-hp" />

      {state === "failed" && (
        <p className="hf-error" role="alert">
          We couldn’t send your application just now. Your answers are still here: please try again, or write to
          hello@getauradeck.com.
        </p>
      )}

      <button type="submit" className="hf-submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send application"}
        <ArrowRight aria-hidden="true" size={18} />
      </button>
    </form>
  );
}
