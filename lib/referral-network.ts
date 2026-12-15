/* Referral network: the surgeons who accept referrals submitted through SurgeonFinder.
   PLACEHOLDERS — replace with real surgeons once they have agreed to be listed.
   Each practice's referral inbox is set as an environment variable (never committed):
   REFERRAL_EMAIL_<ID>, e.g. REFERRAL_EMAIL_RN1=referrals@practice.com.au
   Without it, referrals still save to the database and go to ADMIN_EMAIL only. */

export type ReferralPartner = {
  id: string;
  slug: string;
  name: string;
  title: string;
  specialty: string;
  city: string;
  state: string;
  placeholder: boolean;
  summary: string;
  accepts: string[];
  requirements: string[];
  responseTarget: string;
  consults: string[];
  hospitals: string[];
  secureMessaging: string;
};

export const REFERRAL_PARTNERS: ReferralPartner[] = [
  {
    id: "rn1", slug: "dr-avery-sample-knee", name: "Dr Avery Sample", title: "Orthopaedic Surgeon — knee", specialty: "Orthopaedic surgery",
    city: "Brisbane", state: "QLD", placeholder: true,
    summary: "Knee surgery for sports injuries and arthritis, including ligament reconstruction, meniscus surgery and knee replacement.",
    accepts: ["ACL or other knee ligament injury", "Meniscus tear", "Kneecap instability / MPFL", "Knee osteoarthritis — joint replacement assessment", "Other knee problem"],
    requirements: ["GP or specialist referral letter (sent by secure messaging)", "Recent X-ray report; MRI report if already done", "Workers' compensation or CTP claim number, if applicable"],
    responseTarget: "Practice aims to contact the patient within 2 business days",
    consults: ["In person", "Telehealth for follow-up"], hospitals: ["Sample Private Hospital, Brisbane (fictional)"],
    secureMessaging: "Secure messaging ID provided by the practice (placeholder)",
  },
  {
    id: "rn2", slug: "dr-blake-example-shoulder", name: "Dr Blake Example", title: "Orthopaedic Surgeon — shoulder and elbow", specialty: "Orthopaedic surgery",
    city: "Gold Coast", state: "QLD", placeholder: true,
    summary: "Shoulder and elbow surgery, including rotator cuff repair, shoulder stabilisation and shoulder replacement.",
    accepts: ["Rotator cuff tear", "Shoulder dislocation / instability", "Shoulder bursitis or impingement not settling", "Shoulder arthritis — replacement assessment", "Other shoulder or elbow problem"],
    requirements: ["Referral letter (sent by secure messaging)", "Shoulder X-ray and ultrasound or MRI reports", "Workers' compensation claim number, if applicable"],
    responseTarget: "Practice aims to contact the patient within 2 business days",
    consults: ["In person", "Telehealth"], hospitals: ["Coastal Sample Hospital, Gold Coast (fictional)"],
    secureMessaging: "Secure messaging ID provided by the practice (placeholder)",
  },
  {
    id: "rn3", slug: "dr-casey-demo-neurosurgery", name: "Dr Casey Demo", title: "Neurosurgeon", specialty: "Neurosurgery",
    city: "Brisbane", state: "QLD", placeholder: true,
    summary: "Brain and spine surgery, including meningioma and other benign brain tumours, and degenerative spine conditions.",
    accepts: ["Meningioma or other brain tumour on imaging", "Spinal stenosis or disc problem", "Nerve compression", "Other neurosurgical problem"],
    requirements: ["Referral letter (sent by secure messaging)", "MRI or CT report (and images via the radiology portal link)", "List of current medications, including blood thinners"],
    responseTarget: "Practice aims to contact the patient within 2 business days; sooner for prompt referrals",
    consults: ["In person", "Telehealth"], hospitals: ["Sample Private Hospital, Brisbane (fictional)"],
    secureMessaging: "Secure messaging ID provided by the practice (placeholder)",
  },
  {
    id: "rn4", slug: "dr-drew-placeholder-general", name: "Dr Drew Placeholder", title: "General Surgeon", specialty: "General surgery",
    city: "Sydney", state: "NSW", placeholder: true,
    summary: "General surgery including hernia repair and gallbladder surgery, mostly by keyhole (laparoscopic) techniques.",
    accepts: ["Inguinal, umbilical or incisional hernia", "Gallstones / gallbladder disease", "Skin and soft tissue lumps", "Other general surgical problem"],
    requirements: ["Referral letter (sent by secure messaging)", "Ultrasound or CT report, if done", "Relevant blood test results"],
    responseTarget: "Practice aims to contact the patient within 3 business days",
    consults: ["In person"], hospitals: ["Harbour Demo Hospital, Sydney (fictional)"],
    secureMessaging: "Secure messaging ID provided by the practice (placeholder)",
  },
];

export const referralPartnerPath = (p: ReferralPartner) => `/referrals/network/${p.slug}/`;
export const getPartner = (slug: string) => REFERRAL_PARTNERS.find((p) => p.slug === slug);
export const partnerInbox = (p: ReferralPartner) => process.env[`REFERRAL_EMAIL_${p.id.toUpperCase()}`] || "";
