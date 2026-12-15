import type { Surgeon } from "./types";

export const SITE_URL = "https://www.surgeonfinder.co";
export const SITE_NAME = "SurgeonFinder.co";

/* ---------- Sample data (fictional) ---------- */
export const SPECIALTIES = ["Orthopaedic surgery", "General surgery", "Plastic & reconstructive surgery", "Cardiothoracic surgery", "Neurosurgery", "Urology", "Vascular surgery", "Ear, nose & throat (ENT)", "Paediatric surgery", "Ophthalmology"];
export const LOCATIONS = ["Brisbane, QLD", "Gold Coast, QLD", "Sydney, NSW", "Melbourne, VIC", "Perth, WA", "Adelaide, SA"];

export const SURGEONS: Surgeon[] = [
  { id: "s1", name: "Dr Alex Sample", title: "Orthopaedic Surgeon", spec: "Orthopaedic surgery", loc: "Brisbane, QLD", modes: ["In person", "Telehealth"], langs: ["English", "Mandarin"], verified: true, checked: "10 Nov 2026", scope: ["Hip and knee joint replacement", "Sports knee injuries", "Arthroscopic surgery"], hospitals: ["Sample Private Hospital (fictional)"], sponsored: false },
  { id: "s2", name: "Dr Jordan Example", title: "General Surgeon", spec: "General surgery", loc: "Brisbane, QLD", modes: ["In person"], langs: ["English"], verified: true, checked: "8 Nov 2026", scope: ["Hernia repair", "Gallbladder surgery", "Endoscopy"], hospitals: ["Example Day Hospital (fictional)"], sponsored: true },
  { id: "s3", name: "Dr Priya Placeholder", title: "Plastic & Reconstructive Surgeon", spec: "Plastic & reconstructive surgery", loc: "Gold Coast, QLD", modes: ["In person", "Telehealth"], langs: ["English", "Hindi"], verified: true, checked: "5 Nov 2026", scope: ["Skin cancer surgery", "Hand surgery", "Breast reconstruction"], hospitals: ["Coastal Sample Hospital (fictional)"], sponsored: false },
  { id: "s4", name: "Dr Sam Demo", title: "Urologist", spec: "Urology", loc: "Sydney, NSW", modes: ["In person"], langs: ["English", "Greek"], verified: false, checked: "", scope: ["Kidney stones", "Prostate conditions"], hospitals: ["Harbour Demo Hospital (fictional)"], sponsored: false },
  { id: "s5", name: "Dr Morgan Testcase", title: "Neurosurgeon", spec: "Neurosurgery", loc: "Melbourne, VIC", modes: ["In person", "Telehealth"], langs: ["English", "Vietnamese"], verified: true, checked: "2 Nov 2026", scope: ["Spinal surgery", "Peripheral nerve surgery"], hospitals: ["Southern Sample Hospital (fictional)"], sponsored: false },
  { id: "s6", name: "Dr Riley Mockup", title: "Vascular Surgeon", spec: "Vascular surgery", loc: "Perth, WA", modes: ["Telehealth"], langs: ["English"], verified: true, checked: "30 Oct 2026", scope: ["Varicose veins", "Carotid artery disease"], hospitals: ["Western Mock Hospital (fictional)"], sponsored: false },
  { id: "s7", name: "Dr Casey Prototype", title: "ENT Surgeon", spec: "Ear, nose & throat (ENT)", loc: "Brisbane, QLD", modes: ["In person"], langs: ["English", "Arabic"], verified: true, checked: "11 Nov 2026", scope: ["Tonsillectomy", "Sinus surgery", "Ear tubes"], hospitals: ["Sample Private Hospital (fictional)"], sponsored: false },
  { id: "s8", name: "Dr Taylor Specimen", title: "Ophthalmologist", spec: "Ophthalmology", loc: "Adelaide, SA", modes: ["In person"], langs: ["English", "Italian"], verified: true, checked: "1 Nov 2026", scope: ["Cataract surgery", "Glaucoma"], hospitals: ["Example Eye Centre (fictional)"], sponsored: false },
];

export const LANGS = [...new Set(SURGEONS.flatMap((s) => s.langs))].sort();

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const initials = (n: string) => n.replace(/^Dr\s+/, "").split(" ").map((w) => w[0]).join("").slice(0, 2);

/* ---------- URLs ---------- */
export const surgeonPath = (s: Surgeon) => `/find-a-surgeon/${slugify(s.name)}/`;
export const guidePath = (slug: string) => `/resources/patient-guides/${slug}/`;
export const hubPath = (slug: string) => `/stats/${slug}/`;
export const ARTICLE_SAMPLE_PATH = "/resources/patient-guides/how-to-choose-a-surgeon/";

export function searchPath(p: { specialty?: string; location?: string; q?: string } = {}) {
  const u = new URLSearchParams();
  if (p.specialty) u.set("specialty", p.specialty);
  if (p.location) u.set("location", p.location);
  if (p.q) u.set("q", p.q);
  const qs = u.toString();
  return "/find-a-surgeon/" + (qs ? "?" + qs : "");
}

/** Map an old prototype hash (e.g. "guide-acl-recovery-time") to its new path. */
export function legacyHashToPath(h: string): string | null {
  if (!h || h === "main") return null;
  if (h === "home") return "/";
  if (h.startsWith("profile-")) {
    const s = SURGEONS.find((x) => x.id === h.slice(8));
    return s ? surgeonPath(s) : "/find-a-surgeon/";
  }
  if (h.startsWith("guide-")) return guidePath(h.slice(6));
  if (h.startsWith("stats-")) return hubPath(h.slice(6));
  if (h === "article-sample") return ARTICLE_SAMPLE_PATH;
  if (h === "claim") return "/for-surgeons/#claim";
  if (h === "referral-interest") return "/referrals/#referral-interest";
  const pages = ["find-a-surgeon", "for-patients", "referrals", "for-surgeons", "education", "products", "lifestyle", "resources", "stats", "listing-policy", "editorial-policy", "privacy", "contact", "sign-in", "build-notes", "advertise"];
  return pages.includes(h) ? `/${h}/` : null;
}

/* ---------- Partner / commercial cards ---------- */
export type PartnerCardData = { id: string; cat: string; title: string; text: string; meta: string; tags: string[]; cta: string; href?: string };

export const EDU_CARDS: PartnerCardData[] = [
  { id: "e1", cat: "course", title: "Advanced Arthroplasty Skills Workshop", text: "Two-day practical workshop for orthopaedic surgeons and trainees.", meta: "Sample Provider Institute · Brisbane · CPD hours per provider", tags: ["Course", "Partner listing"], cta: "View on provider site" },
  { id: "e2", cat: "conference", title: "Surgical Leadership Summit 2027", text: "Leadership, workforce and wellbeing in surgical practice.", meta: "Example Events Co · Sydney · Mar 2027 (sample)", tags: ["Conference", "Sponsored"], cta: "Event details" },
  { id: "e3", cat: "cpd", title: "Online module: Shared decision-making", text: "Self-paced module on communicating risks and options with patients.", meta: "Demo Learning · Online · Self-paced", tags: ["CPD", "Affiliate link"], cta: "View module" },
];
export const PRODUCT_CARDS: PartnerCardData[] = [
  { id: "p1", cat: "equipment", title: "Sample Surgical Lighting System", text: "LED theatre lighting with adjustable colour temperature.", meta: "Supplied by: Example MedTech (fictional)", tags: ["Supplier listing"], cta: "Request supplier info" },
  { id: "p2", cat: "equipment", title: "Demo Arthroscopy Tower", text: "Integrated imaging and fluid management platform.", meta: "Supplied by: Placeholder Devices (fictional)", tags: ["Sponsored"], cta: "Request supplier info" },
  { id: "p3", cat: "equipment", title: "Prototype Instrument Tracking", text: "Sterilisation and instrument tracking for day hospitals.", meta: "Supplied by: Mock Systems (fictional)", tags: ["Supplier listing"], cta: "Request supplier info" },
];
export const SOLUTION_CARDS: PartnerCardData[] = [
  { id: "p4", cat: "practice", title: "Practice management software", text: "Scheduling, billing and secure messaging for specialist rooms.", meta: "Supplied by: Sample Practice Tech (fictional)", tags: ["Supplier listing"], cta: "Request a demo" },
  { id: "p5", cat: "practice", title: "Medical transcription service", text: "Dictation and letter turnaround for surgical practices.", meta: "Supplied by: Example Scribe (fictional)", tags: ["Partner listing"], cta: "Request info" },
  { id: "p6", cat: "practice", title: "Compliance advisory for practices", text: "Advertising and privacy compliance reviews for medical practices.", meta: "Supplied by: Demo Advisory (fictional)", tags: ["Sponsored"], cta: "Request info" },
];
export const LIFESTYLE_CARDS: PartnerCardData[] = [
  { id: "l1", cat: "travel", title: "Conference travel packages", text: "Flights and accommodation bundled for major surgical meetings.", meta: "Partner: Sample Travel Co (fictional)", tags: ["Travel", "Affiliate link"], cta: "View packages" },
  { id: "l2", cat: "retreat", title: "Clinician wellbeing retreat", text: "Three-day retreat focused on rest, reflection and burnout prevention.", meta: "Partner: Example Retreats (fictional) · Noosa, QLD", tags: ["Retreat", "Sponsored"], cta: "Retreat details" },
  { id: "l3", cat: "holiday", title: "Post-conference holiday ideas", text: "Short-break ideas near upcoming conference cities.", meta: "Editorial guide · No partner payment (sample)", tags: ["Holidays"], cta: "Read guide" },
];

export const SURGEON_INSIGHTS = [
  { tag: "Practice management", title: "Reducing enquiry response times", text: "Workflows that help practices respond quickly and consistently.", meta: "Professional article" },
  { tag: "Medical technology", title: "Evaluating new surgical technology", text: "A framework for assessing evidence, cost and training needs.", meta: "Professional article" },
  { tag: "Workforce & wellbeing", title: "Sustainable rostering for surgical teams", text: "Approaches to fatigue management and team wellbeing.", meta: "Professional article" },
];

export const SWATCHES: [string, string, string][] = [["Deep Navy", "#0B2545", "Headings, authority, footer"], ["Surgical Teal", "#00A8A8", "Accent, logo, decorative"], ["Teal Ink (added)", "#007474", "Buttons, links, small text"], ["Sky Blue", "#2EA8E0", "Diagrams, focus ring"], ["Ice Blue", "#E8F5FA", "Section backgrounds"], ["Ink", "#132238", "Strong text"], ["Body", "#34465B", "Body copy"], ["Border", "#D9E4EB", "Dividers, card borders"]];
