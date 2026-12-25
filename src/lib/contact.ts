/**
 * Ready-made emails for the "Write to us" style buttons. The visitor picks Gmail, their email app, or copies the
 * address; the subject and the short outline below are filled in, so every message arrives with the details we need.
 */
export const CONTACT_EMAIL = "hello@getauradeck.com";

export type ContactTemplate = { subject: string; body: string };

const hi = "Hi Auradeck team,\n\n";

export const CONTACT = {
  general: {
    subject: "A note for the Auradeck team",
    body: `${hi}(Write your message here.)\n\nName:\nProfession (optional):\n`,
  },
  community: {
    subject: "House of Therapists",
    body: `${hi}I would like to know more about House of Therapists.\n\nName:\nProfession:\nCity:\nWhat I would like to ask:\n`,
  },
  idea: {
    subject: "An idea for Auradeck",
    body: `${hi}Here is an idea that would help my practice:\n\n\nName:\nProfession (optional):\n`,
  },
  supervision: {
    subject: "Looking for supervision",
    body: `${hi}I am looking for supervision.\n\nName:\nIndividual or group:\nOnline or in person (and city):\nLanguage(s):\nWhat I would like to focus on:\nPreferred days and times:\n`,
  },
  individual: {
    subject: "Individual supervision",
    body: `${hi}I would like to ask about individual supervision.\n\nName:\nOnline or in person (and city):\nLanguage(s):\nWhat I would like to focus on:\nPreferred days and times:\n`,
  },
  group: {
    subject: "Group supervision",
    body: `${hi}I would like to ask about group supervision.\n\nName:\nOnline or in person (and city):\nLanguage(s):\nWhat I would like to focus on:\nPreferred days and times:\n`,
  },
  supervisor: {
    subject: "Supervising with Auradeck",
    body: `${hi}I would like to supervise with Auradeck.\n\nName:\nProfession and registration number:\nYears of supervising:\nApproach / modalities:\nIndividual, group or both:\nLink to a profile (LinkedIn or website):\nAvailability:\n`,
  },
  trainee: {
    subject: "Supervision for trainees",
    body: `${hi}I am a trainee and would like to ask about supervision.\n\nName:\nCourse or programme and year:\nOnline or in person (and city):\nLanguage(s):\nWhat I would like help with:\nPreferred days and times:\n`,
  },
  workshop: {
    subject: "Workshop interest",
    body: `${hi}Please let me know when workshop places open.\n\nName:\nProfession:\nFormat I am interested in (online workshop, in person, online series):\nCity (for in person):\nTopics I would like:\n`,
  },
} satisfies Record<string, ContactTemplate>;
