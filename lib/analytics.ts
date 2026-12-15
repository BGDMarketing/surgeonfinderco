/* Privacy-respecting analytics stub (unchanged rules from the prototype).
   Only allow-listed, non-identifying properties are ever passed on. Logs to the console for now. */
const ALLOWED: Record<string, string[]> = {
  surgeon_search: ["specialty_id", "location_region", "has_query"],
  search_filter_apply: ["filter_type", "result_count_bucket"],
  surgeon_profile_view: ["profile_id", "specialty_id", "is_sponsored"],
  practice_contact_click: ["profile_id", "channel"],
  enquiry_submit_success: ["profile_id", "enquiry_type"],
  profile_claim_start: ["specialty_id"],
  profile_claim_complete: ["specialty_id"],
  course_partner_click: ["partner_id", "category"],
  supplier_lead_submit: ["partner_id", "category"],
  referral_handoff_success: ["practice_id", "status"],
  advertise_checkout_start: ["plan"],
};

export function track(ev: string, props: Record<string, unknown> = {}) {
  const keys = ALLOWED[ev];
  if (!keys) return;
  const clean: Record<string, unknown> = {};
  keys.forEach((k) => { if (k in props) clean[k] = props[k]; });
  console.info("[sf-analytics prototype]", ev, clean);
}

export const bucket = (n: number) => (n === 0 ? "0" : n < 5 ? "1-4" : n < 20 ? "5-19" : "20+");
