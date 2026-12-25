import { SheetForm, type FieldDef } from "./SheetForm";

/**
 * The two Clinical supervision forms, rebuilt from the team's Google Forms:
 *  - "Clinical Supervisors Network: Expression of Interest" (for supervisors)  -> sheet tab "Supervisor Network"
 *  - "Find Your Supervisor" (for trainees and therapists looking for support)  -> sheet tab "Find Supervisor"
 */
const SUPERVISOR_FIELDS: FieldDef[] = [
  { id: "name", title: "Full name", label: "Full name", kind: "text", required: true },
  { id: "whatsapp", title: "WhatsApp", label: "WhatsApp number", kind: "tel", required: true, help: "Include the country code, for example +91." },
  { id: "email", title: "Email", label: "Email", kind: "email", required: true },
  { id: "city", title: "City", label: "City", kind: "text", required: true },
  { id: "mode", title: "Preferred mode of supervision", label: "Preferred mode of supervision", kind: "checkbox", options: ["Online", "Offline"], required: true },
  {
    id: "offers",
    title: "Currently offers supervision",
    label: "Do you currently offer clinical supervision?",
    kind: "radio",
    options: ["Yes, I currently supervise", "I have supervised in the past", "Not yet, but I am open to starting"],
    required: true,
  },
  {
    id: "years",
    title: "Years of practice since qualification",
    label: "Years of practice since qualification",
    kind: "radio",
    options: ["Less than 3", "3 to 5", "5 to 10", "More than 10"],
    required: true,
  },
  { id: "qualification", title: "Highest qualification and institution", label: "Highest qualification and institution", kind: "text", required: true },
  { id: "availability", title: "Weekly availability", label: "Your typical weekly availability (days and time slots)", kind: "text" },
  { id: "linkedin", title: "LinkedIn", label: "LinkedIn profile link", kind: "url" },
];

const FIND_FIELDS: FieldDef[] = [
  { id: "name", title: "Full name", label: "Full name", kind: "text", required: true },
  { id: "email", title: "Email", label: "Email address", kind: "email", required: true },
  { id: "whatsapp", title: "WhatsApp", label: "WhatsApp number (with country code)", kind: "tel", required: true },
  { id: "based", title: "Based in", label: "Where are you currently based?", kind: "text", required: true },
  {
    id: "journey",
    title: "Professional journey",
    label: "Where are you in your professional journey?",
    kind: "radio",
    options: [
      "Psychology student",
      "Intern / Trainee therapist",
      "Early-career therapist (0-2 years)",
      "Practicing therapist (2-5 years)",
      "Experienced therapist (5+ years)",
      "Other mental health professional",
    ],
    required: true,
  },
  {
    id: "support",
    title: "Support sought",
    label: "What kind of professional support are you seeking?",
    kind: "checkbox",
    options: [
      "Ongoing clinical supervision",
      "Case consultation",
      "Training in a specific therapeutic modality",
      "Clinical skills development",
      "Professional mentorship",
      "Starting or managing a private practice",
      "Personal and professional development as a therapist",
    ],
    required: true,
  },
  { id: "specifics", title: "Modalities, population or area", label: "Are there any specific modalities, population or area you would like support with?", kind: "textarea" },
  {
    id: "preference",
    title: "Supervisor preference",
    label: "Do you have a preference for your supervisor or trainer?",
    kind: "radio",
    options: ["India-based professional", "International professional", "Open to both"],
    required: true,
  },
  { id: "format", title: "Preferred format", label: "Which format would you prefer?", kind: "radio", options: ["Individual (1:1)", "Small group", "Open to both"], required: true },
  { id: "meet", title: "How to meet", label: "How would you prefer to meet?", kind: "radio", options: ["Online", "In person", "Either"], required: true },
  {
    id: "frequency",
    title: "How often",
    label: "How frequently would you prefer to meet?",
    kind: "radio",
    options: ["Weekly", "Fortnightly", "Monthly", "As and when needed", "Flexible"],
    required: true,
  },
  {
    id: "budget",
    title: "Budget per session",
    label: "What would be a comfortable budget per session, per person?",
    kind: "checkbox",
    options: [
      "Under ₹1,000",
      "₹1,000 - ₹5,000",
      "₹1,500 - ₹2,500",
      "₹2,500 - ₹4,000",
      "₹4,000 - ₹6,000",
      "₹6,000 - ₹10,000",
      "Above ₹10,000",
      "Flexible depending on the professional",
      "Not sure yet",
    ],
    required: true,
  },
  {
    id: "begin",
    title: "When to begin",
    label: "When would you ideally like to begin?",
    kind: "radio",
    options: ["As soon as possible", "Within the next month", "Within the next 2-3 months", "Just exploring my options"],
    required: true,
  },
  {
    id: "more",
    title: "Anything else",
    label: "Is there anything else you would like us to know?",
    help: "Language, availability, supervisor credentials, accreditation, or an exact fee in INR or USD.",
    kind: "textarea",
  },
  {
    id: "consent",
    title: "Agreed to be contacted",
    label: "Contact",
    kind: "checkbox",
    options: ["I agree to be contacted by Auradeck about supervision and training that may fit."],
    required: true,
  },
];

export function SupervisorNetworkForm() {
  return (
    <SheetForm
      tab="Supervisor Network"
      fields={SUPERVISOR_FIELDS}
      doneTitle="Thank you."
      doneText="We’ve received your details and will be in touch about clinical supervision."
    />
  );
}

export function FindSupervisorForm() {
  return (
    <SheetForm
      tab="Find Supervisor"
      fields={FIND_FIELDS}
      doneTitle="Thank you."
      doneText="We’ll use this to explore supervisors and trainers that may fit, and get in touch."
    />
  );
}
