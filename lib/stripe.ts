import crypto from "node:crypto";

/* Stripe Checkout for paid listings and ad space, through Stripe's REST API (no SDK needed).
   Env:
     STRIPE_SECRET_KEY       sk_live_… or sk_test_…
     STRIPE_WEBHOOK_SECRET   whsec_… from the webhook endpoint pointing at /api/stripe-webhook/
     STRIPE_PRICE_MONTHLY    optional — a Price ID (price_…) to use instead of the built-in $300/month
     STRIPE_PRICE_YEARLY     optional — a Price ID to use instead of the built-in $1,200/year
     STRIPE_CURRENCY         optional — defaults to "usd" (only used for the built-in prices)
     STRIPE_PORTAL_URL       optional — Stripe customer portal login link, shown to advertisers so they can manage or cancel */

export const stripeConfigured = () => !!process.env.STRIPE_SECRET_KEY;
export const CURRENCY = (process.env.STRIPE_CURRENCY || "usd").toLowerCase();
export const portalUrl = () => process.env.STRIPE_PORTAL_URL || "";

export type PlanId = "monthly" | "yearly";
export const PLANS: Record<PlanId, { label: string; amount: number; interval: "month" | "year"; priceEnv: string; blurb: string }> = {
  monthly: { label: "Monthly", amount: 300, interval: "month", priceEnv: "STRIPE_PRICE_MONTHLY", blurb: "US$300 / month · cancel any time" },
  yearly: { label: "Annual", amount: 1200, interval: "year", priceEnv: "STRIPE_PRICE_YEARLY", blurb: "US$1,200 / year · saves US$2,400 vs monthly" },
};
export const isPlan = (p: unknown): p is PlanId => p === "monthly" || p === "yearly";

async function stripe(path: string, params?: URLSearchParams, method: "GET" | "POST" = params ? "POST" : "GET") {
  const res = await fetch(`https://api.stripe.com/v1/${path}`, {
    method,
    headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`, ...(params ? { "Content-Type": "application/x-www-form-urlencoded" } : {}) },
    body: params?.toString(),
    cache: "no-store",
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Stripe ${res.status}: ${json?.error?.message || "unknown error"}`);
  return json;
}

export async function createCheckoutSession(opts: {
  plan: PlanId; email: string; submissionId: string; siteUrl: string; productName: string; metadata: Record<string, string>;
}): Promise<{ id: string; url: string }> {
  const plan = PLANS[opts.plan];
  const p = new URLSearchParams();
  p.set("mode", "subscription");
  p.set("customer_email", opts.email);
  if (opts.submissionId) p.set("client_reference_id", opts.submissionId);
  p.set("success_url", `${opts.siteUrl}/advertise/success/?session_id={CHECKOUT_SESSION_ID}`);
  p.set("cancel_url", `${opts.siteUrl}/advertise/cancelled/`);
  p.set("allow_promotion_codes", "true");
  p.set("billing_address_collection", "required");
  p.set("tax_id_collection[enabled]", "true"); // lets Australian businesses add their ABN to invoices

  const priceId = process.env[plan.priceEnv];
  if (priceId) {
    p.set("line_items[0][price]", priceId);
  } else {
    p.set("line_items[0][price_data][currency]", CURRENCY);
    p.set("line_items[0][price_data][unit_amount]", String(plan.amount * 100));
    p.set("line_items[0][price_data][recurring][interval]", plan.interval);
    p.set("line_items[0][price_data][product_data][name]", `${opts.productName} (${plan.label})`);
  }
  p.set("line_items[0][quantity]", "1");

  const meta = { ...opts.metadata, submission_id: opts.submissionId, plan: opts.plan };
  for (const [k, v] of Object.entries(meta)) {
    if (!v) continue;
    p.set(`metadata[${k}]`, v.slice(0, 480));
    p.set(`subscription_data[metadata][${k}]`, v.slice(0, 480));
  }
  const s = await stripe("checkout/sessions", p);
  return { id: s.id, url: s.url };
}

export async function getCheckoutSession(id: string) {
  return stripe(`checkout/sessions/${encodeURIComponent(id)}`);
}

/** Verifies the Stripe-Signature header and returns the parsed event, or null. */
export function verifyWebhook(rawBody: string, header: string | null, toleranceSec = 300): { type: string; data: { object: Record<string, any> } } | null {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !header) return null;
  const parts = header.split(",").map((x) => x.split("="));
  const t = parts.find(([k]) => k === "t")?.[1];
  const sigs = parts.filter(([k]) => k === "v1").map(([, v]) => v);
  if (!t || !sigs.length) return null;
  if (Math.abs(Date.now() / 1000 - Number(t)) > toleranceSec) return null;
  const expected = crypto.createHmac("sha256", secret).update(`${t}.${rawBody}`).digest("hex");
  const ok = sigs.some((s) => s.length === expected.length && crypto.timingSafeEqual(Buffer.from(s), Buffer.from(expected)));
  if (!ok) return null;
  try { return JSON.parse(rawBody); } catch { return null; }
}
