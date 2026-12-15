import { NextResponse } from "next/server";
import { cleanForm, formatForEmail } from "@/lib/forms";
import { dbConfigured, insertSubmission, updateSubmission } from "@/lib/db";
import { emailConfigured, sendEmail } from "@/lib/email";
import { createCheckoutSession, isPlan, stripeConfigured } from "@/lib/stripe";
import { SITE_URL } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* Saves the advertiser's application, then hands them to Stripe Checkout to start the subscription.
   The listing is marked "paid" by /api/stripe-webhook/ once Stripe confirms payment. */

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 6;
}

function siteUrl(req: Request) {
  // Use the request's own origin on preview deployments so test checkouts come back to the same build.
  return process.env.VERCEL_ENV === "production" ? SITE_URL : new URL(req.url).origin;
}

export async function POST(req: Request) {
  let body: { fields?: Record<string, unknown>; hp?: string };
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 }); }
  if (body.hp) return NextResponse.json({ ok: false, error: "Please try again." }, { status: 400 });

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "Too many attempts. Please try again in a few minutes." }, { status: 429 });

  if (!stripeConfigured()) {
    console.error("[checkout] STRIPE_SECRET_KEY is not set.");
    return NextResponse.json({ ok: false, error: "Online payment isn't switched on yet. Please contact us and we'll invoice you directly." }, { status: 503 });
  }

  const cleaned = cleanForm("advertise", body.fields || {});
  if ("error" in cleaned) return NextResponse.json({ ok: false, error: cleaned.error }, { status: 422 });
  const data = cleaned.data;
  const plan = data.aPlan;
  if (!isPlan(plan)) return NextResponse.json({ ok: false, error: "Please choose a billing plan." }, { status: 422 });

  let id = "";
  if (dbConfigured()) {
    try { id = await insertSubmission("advertise", plan, data); await updateSubmission(id, {}, "awaiting payment"); }
    catch (e) { console.error("[checkout] DB insert failed", e); }
  }

  try {
    const session = await createCheckoutSession({
      plan,
      email: String(data.aEmail),
      submissionId: id,
      siteUrl: siteUrl(req),
      productName: "SurgeonFinder.co listing & ad space",
      metadata: {
        business: String(data.aBusiness),
        contact: String(data.aName),
        listing_type: String(data.aType),
        category: String(data.aCategory),
      },
    });
    if (id) await updateSubmission(id, { stripeSession: session.id }).catch(() => {});
    return NextResponse.json({ ok: true, url: session.url });
  } catch (e) {
    console.error("[checkout] Stripe session failed", e);
    // Don't lose the lead: tell the admin so they can follow up by invoice.
    if (emailConfigured() && process.env.ADMIN_EMAIL) {
      await sendEmail({
        to: process.env.ADMIN_EMAIL,
        replyTo: String(data.aEmail),
        subject: `Advertiser checkout failed${id ? ` #${id}` : ""} — ${data.aBusiness}`,
        text: `Stripe couldn't start checkout for this advertiser. Follow up and invoice manually.\n\n${formatForEmail("advertise", data)}\n\nError: ${(e as Error).message}`,
      }).catch(() => {});
    }
    return NextResponse.json({ ok: false, error: "We couldn't open the payment page. We've been notified and will contact you." }, { status: 502 });
  }
}
