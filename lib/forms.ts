/* Server-side rules for every public form. Fields are keyed by the input's id in the page markup.
   Only fields listed here are ever stored or emailed; anything else in a request is dropped. */

export type FieldRule = { label: string; max: number; required?: boolean; email?: boolean; bool?: boolean; options?: string[] };
export type FormKind = "referral" | "enquiry" | "claim" | "referrer_interest" | "checklist";

export const URGENCY = ["Routine (within 3 months)", "Soon (within 30 days)", "Prompt (within 7 days)"];
export const REFERRER_ROLES = ["General practitioner", "Specialist", "Physiotherapist", "Other allied health", "Practice manager", "Nurse practitioner"];

export const FORM_RULES: Record<FormKind, Record<string, FieldRule>> = {
  referral: {
    rName: { label: "Referrer name", max: 120, required: true },
    rRole: { label: "Referrer role", max: 60, required: true, options: REFERRER_ROLES },
    rPractice: { label: "Practice / clinic", max: 160, required: true },
    rProvider: { label: "Provider number", max: 20 },
    rEmail: { label: "Referrer work email", max: 160, required: true, email: true },
    rPhone: { label: "Referrer phone", max: 30, required: true },
    pFirst: { label: "Patient first name", max: 80, required: true },
    pLast: { label: "Patient last name", max: 80, required: true },
    pPhone: { label: "Patient phone", max: 30, required: true },
    pReason: { label: "Reason for referral", max: 120, required: true },
    pUrgency: { label: "Urgency", max: 40, required: true, options: URGENCY },
    pNote: { label: "Short note for the practice", max: 500 },
    rConsent: { label: "Patient consented to sharing contact details", max: 5, required: true, bool: true },
    rLetter: { label: "Referral letter will follow by secure messaging", max: 5, required: true, bool: true },
  },
  enquiry: {
    eName: { label: "Name", max: 120, required: true },
    eEmail: { label: "Email", max: 160, required: true, email: true },
    ePhone: { label: "Phone", max: 30 },
    eType: { label: "Enquiry about", max: 60 },
    eMsg: { label: "Message", max: 1000 },
    eConsent: { label: "Consent to share contact details", max: 5, required: true, bool: true },
  },
  claim: {
    cName: { label: "Full name as registered", max: 120, required: true },
    cReg: { label: "Registration number", max: 20, required: true },
    cSpec: { label: "Specialty", max: 60, required: true },
    cEmail: { label: "Work email", max: 160, required: true, email: true },
  },
  referrer_interest: {
    rfName: { label: "Full name", max: 120, required: true },
    rfRole: { label: "Role", max: 60, required: true },
    rfEmail: { label: "Work email", max: 160, required: true, email: true },
  },
  checklist: {
    clEmail: { label: "Email", max: 160, required: true, email: true },
    clTopic: { label: "Topic", max: 80 },
    clConsent: { label: "Agreed to receive the checklist and occasional guide updates", max: 5, required: true, bool: true },
  },
};

export const FORM_TITLES: Record<FormKind, string> = {
  referral: "Referral",
  enquiry: "Patient enquiry",
  claim: "Profile claim",
  referrer_interest: "Referrer registration",
  checklist: "Checklist sign-up",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Returns cleaned data or an error string. */
export function cleanForm(kind: FormKind, raw: Record<string, unknown>): { data: Record<string, string | boolean> } | { error: string } {
  const rules = FORM_RULES[kind];
  const data: Record<string, string | boolean> = {};
  for (const [key, r] of Object.entries(rules)) {
    const v = raw[key];
    if (r.bool) {
      const b = v === true || v === "true" || v === "on";
      if (r.required && !b) return { error: `${r.label} is required.` };
      data[key] = b;
      continue;
    }
    const s = typeof v === "string" ? v.trim().replace(/\s+/g, " ") : "";
    if (!s) { if (r.required) return { error: `${r.label} is required.` }; continue; }
    if (s.length > r.max) return { error: `${r.label} is too long.` };
    if (r.email && !EMAIL_RE.test(s)) return { error: `${r.label} is not a valid email address.` };
    if (r.options && !r.options.includes(s)) return { error: `${r.label} has an unexpected value.` };
    data[key] = s;
  }
  return { data };
}

export function formatForEmail(kind: FormKind, data: Record<string, string | boolean>) {
  return Object.entries(FORM_RULES[kind])
    .filter(([k]) => k in data)
    .map(([k, r]) => `${r.label}: ${typeof data[k] === "boolean" ? (data[k] ? "Yes" : "No") : data[k]}`)
    .join("\n");
}
