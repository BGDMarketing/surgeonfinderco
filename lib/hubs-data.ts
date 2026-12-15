/* Topic hubs (pillar pages) and city landing pages from the December 2026 content plan. */

export type HubGroup = { title: string; slugs: string[] };
export type TopicHub = {
  slug: string; title: string; h1: string; description: string; intro: string;
  keyFacts: [string, string][]; groups: HubGroup[]; specialty: string; surgeonNoun: string; related: string[];
};

export const TOPIC_HUBS: TopicHub[] = [
  {
    slug: "knee-surgery", title: "Knee surgery in Australia: a patient guide", h1: "Knee surgery in Australia",
    description: "Plain-English guides to knee injuries and knee surgery in Australia: ACL, meniscus, kneecap instability and knee replacement, with costs, recovery and how to choose a surgeon.",
    intro: "Most knee problems get better without an operation. These guides explain the common knee injuries and conditions, when surgery helps, what it costs in Australia and what recovery looks like — so you can have a better conversation with your GP and surgeon.",
    keyFacts: [["Who treats it", "Orthopaedic surgeons, often with a knee focus; sport and exercise physicians and physiotherapists for non-surgical care"], ["First step", "Your GP — a referral is needed for Medicare rebates"], ["Common operations", "ACL reconstruction, meniscus repair or trimming, MPFL reconstruction, knee replacement"], ["Public or private", "Free as a public patient in a public hospital; private patients may pay a gap"]],
    groups: [
      { title: "Is my knee serious?", slugs: ["signs-you-need-knee-surgery", "knee-surgery-injuries", "knee-popped-out-of-place-and-back-in", "sore-knee-cap"] },
      { title: "ACL and ligament injuries", slugs: ["acl-tear-without-surgery", "acl-tear-surgery", "acl-graft-types", "acl-recovery-time", "acl-reconstruction-cost-australia", "posterolateral-corner-injury"] },
      { title: "Meniscus and arthroscopy", slugs: ["meniscus-repair-surgery", "arthroscopic-knee-surgery-cost-without-insurance"] },
      { title: "Kneecap instability", slugs: ["mpfl-reconstruction", "sore-knee-cap"] },
      { title: "Choosing a knee surgeon", slugs: ["orthopaedic-knee-surgeon", "how-to-check-a-surgeons-registration", "do-i-need-a-referral-to-see-a-surgeon"] },
    ],
    specialty: "Orthopaedic surgery", surgeonNoun: "knee surgeon", related: ["knee-replacement", "shoulder-surgery"],
  },
  {
    slug: "knee-replacement", title: "Knee replacement in Australia: costs, waiting times and recovery", h1: "Knee replacement in Australia",
    description: "Everything about knee replacement in Australia: total vs partial, costs with and without insurance, public waiting times, the operation, recovery and pain afterwards.",
    intro: "Knee replacement is one of the most common planned operations in Australia, and one of the longest public waiting lists. These guides cover deciding whether it's time, costs and waits, the operation itself and the months of recovery afterwards.",
    keyFacts: [["Who performs it", "Orthopaedic surgeons"], ["Public wait (2024–25)", "Half of non-Indigenous patients admitted within 242 days (AIHW)"], ["Typical private gap", "About $1,000 in specialists' fees in 2023–24, excluding excess and other costs"], ["Recovery", "Most daily activities in weeks; full recovery can take months"]],
    groups: [
      { title: "Deciding on surgery", slugs: ["signs-you-need-knee-surgery", "total-vs-partial-knee-replacement", "knee-replacement-materials", "best-time-of-year-for-knee-replacement"] },
      { title: "Costs and waiting times", slugs: ["knee-replacement-cost-australia", "knee-replacement-waiting-times-australia", "surgery-gap-fees-explained", "surgery-without-private-health-insurance"] },
      { title: "The operation", slugs: ["how-long-does-knee-replacement-surgery-take", "knee-replacement-infection"] },
      { title: "Recovery", slugs: ["knee-replacement-recovery", "exercises-after-knee-replacement", "pain-after-knee-replacement", "surgical-scar-tissue"] },
      { title: "Choosing a surgeon", slugs: ["orthopaedic-knee-surgeon", "how-to-check-a-surgeons-registration"] },
    ],
    specialty: "Orthopaedic surgery", surgeonNoun: "knee replacement surgeon", related: ["knee-surgery"],
  },
  {
    slug: "shoulder-surgery", title: "Shoulder surgery in Australia: a patient guide", h1: "Shoulder surgery in Australia",
    description: "Guides to shoulder bursitis, rotator cuff tears, dislocation and shoulder replacement in Australia, with recovery times, sling advice, costs and workers' compensation.",
    intro: "Shoulder pain is very common and most of it settles without surgery. These guides explain the main shoulder conditions, when an operation helps, and what recovery involves — including the weeks in a sling.",
    keyFacts: [["Who treats it", "Orthopaedic surgeons with a shoulder and elbow focus; physiotherapists for most non-surgical care"], ["Common operations", "Rotator cuff repair, stabilisation for dislocation, shoulder replacement"], ["Sling time", "Often 2–6 weeks depending on the operation"], ["Work injuries", "Workers' compensation insurers usually approve surgery first"]],
    groups: [
      { title: "Shoulder conditions", slugs: ["shoulder-bursitis", "rotator-cuff-surgery-or-physio", "shoulder-dislocation-surgery"] },
      { title: "Operations", slugs: ["rotator-cuff-repair", "failed-rotator-cuff-repair", "is-shoulder-replacement-surgery-right-for-you"] },
      { title: "Recovery", slugs: ["shoulder-surgery-recovery-time", "shoulder-replacement-recovery", "sling-after-shoulder-surgery"] },
      { title: "Costs, cover and choosing a surgeon", slugs: ["workers-compensation-shoulder-surgery", "surgery-gap-fees-explained", "orthopaedic-shoulder-surgeon", "do-i-need-a-referral-to-see-a-surgeon"] },
    ],
    specialty: "Orthopaedic surgery", surgeonNoun: "shoulder surgeon", related: ["knee-surgery"],
  },
  {
    slug: "meningioma", title: "Meningioma: the complete patient guide", h1: "Meningioma: the complete guide",
    description: "A complete, plain-English guide to meningioma: what it is, symptoms, grades, whether it's dangerous, when to remove it, surgery, radiosurgery and recovery.",
    intro: "A meningioma is the most common tumour that starts inside the skull, and most are slow-growing and not cancerous. Finding out you have one can still be frightening. These guides take you through it step by step, from diagnosis to treatment and recovery.",
    keyFacts: [["Who treats it", "Neurosurgeons, with radiation oncologists and a multidisciplinary team"], ["Most are", "WHO grade 1 (about 80%) and slow-growing"], ["Treatment options", "Monitoring with scans, surgery, or radiation including radiosurgery"], ["Urgent signs", "Sudden severe headache, first seizure, new weakness, speech or vision change — call 000"]],
    groups: [
      { title: "Understanding meningioma", slugs: ["what-is-a-meningioma", "meningioma-symptoms", "meningioma-grades-benign-or-malignant", "is-meningioma-dangerous"] },
      { title: "Treatment decisions", slugs: ["when-should-a-meningioma-be-removed", "meningioma-treatment-options", "meningioma-radiosurgery-vs-surgery"] },
      { title: "Surgery and recovery", slugs: ["meningioma-surgery", "meningioma-surgery-recovery"] },
      { title: "Seeing a specialist", slugs: ["do-i-need-a-referral-to-see-a-surgeon", "how-to-check-a-surgeons-registration"] },
    ],
    specialty: "Neurosurgery", surgeonNoun: "neurosurgeon", related: [],
  },
];

export const hubPathTopic = (slug: string) => `/resources/${slug}/`;
export const getTopicHub = (slug: string) => TOPIC_HUBS.find((h) => h.slug === slug);
/** The first hub that lists a guide, used for breadcrumbs and "part of" links. */
export const hubForGuide = (guideSlug: string) => TOPIC_HUBS.find((h) => h.groups.some((g) => g.slugs.includes(guideSlug)));

/* ---------- City landing pages ---------- */
export type City = { slug: string; name: string; state: string; stateName: string; wc: { name: string; url: string } };
export const CITIES: City[] = [
  { slug: "brisbane", name: "Brisbane", state: "QLD", stateName: "Queensland", wc: { name: "WorkCover Queensland", url: "https://www.worksafe.qld.gov.au/" } },
  { slug: "gold-coast", name: "Gold Coast", state: "QLD", stateName: "Queensland", wc: { name: "WorkCover Queensland", url: "https://www.worksafe.qld.gov.au/" } },
  { slug: "sydney", name: "Sydney", state: "NSW", stateName: "New South Wales", wc: { name: "SIRA (State Insurance Regulatory Authority)", url: "https://www.sira.nsw.gov.au/" } },
  { slug: "melbourne", name: "Melbourne", state: "VIC", stateName: "Victoria", wc: { name: "WorkSafe Victoria", url: "https://www.worksafe.vic.gov.au/" } },
  { slug: "perth", name: "Perth", state: "WA", stateName: "Western Australia", wc: { name: "WorkCover WA", url: "https://www.workcover.wa.gov.au/" } },
  { slug: "adelaide", name: "Adelaide", state: "SA", stateName: "South Australia", wc: { name: "ReturnToWorkSA", url: "https://www.rtwsa.com/" } },
];

export type CityTopic = { slug: string; label: string; plural: string; hub: string; specialty: string; scopeWords: string[] };
export const CITY_TOPICS: CityTopic[] = [
  { slug: "knee-surgeons", label: "knee surgeon", plural: "Knee surgeons", hub: "knee-surgery", specialty: "Orthopaedic surgery", scopeWords: ["knee"] },
  { slug: "shoulder-surgeons", label: "shoulder surgeon", plural: "Shoulder surgeons", hub: "shoulder-surgery", specialty: "Orthopaedic surgery", scopeWords: ["shoulder"] },
  { slug: "neurosurgeons", label: "neurosurgeon", plural: "Neurosurgeons", hub: "meningioma", specialty: "Neurosurgery", scopeWords: [] },
];

/* City pages stay out of Google until real surgeons are listed — thin, sample-only pages hurt rankings. Flip when ready. */
export const CITY_PAGES_INDEXABLE = false;
export const cityPath = (topic: string, city: string) => `/surgeons/${topic}/${city}/`;
