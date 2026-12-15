import { NextResponse } from "next/server";
import { dbConfigured, updateSubmission } from "@/lib/db";
import { emailConfigured, sendEmail } from "@/lib/email";
import { PLANS, isPlan, portalUrl, verifyWebhook } from "@/lib/stripe";
import { SITE_URL } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* Stripe webhook. In Stripe → Developers → Webhooks, add https://www.surgeonfinder.co/api/stripe-webhook/
   with these events: checkout.session.completed, invoice.payment_failed, customer.subscription.deleted.
   Put the endpoint's signing secret in STRIPE_WEBHOOK_SECRET. */

type Meta = Record<string, string | undefined>;

export async function POST(req: Request) {
  const raw = await req.text();
  const event = verifyWebhook(raw, req.headers.get("stripe-signature"));
  if (!event) return NextResponse.json({ error: "Invalid signature" }, { status: 400 });

  const obj = event.data.object;
  const admin = process.env.ADMIN_EMAIL;
  const mail = emailConfigured();
  const db = dbConfigured();

  try {
    if (event.type === "checkout.session.completed") {
      const meta: Meta = obj.metadata || {};
      const id = meta.submission_id || obj.client_reference_id || "";
      const plan = isPlan(meta.plan) ? PLANS[meta.plan] : null;
      const email: string = obj.customer_details?.email || obj.customer_email || "";
      const amount = typeof obj.amount_total === "number" ? `$${(obj.amount_total / 100).toFixed(2)} ${String(obj.currency || "").toUpperCase()}` : "";
      if (db && id) await updateSubmission(id, { stripeCustomer: obj.customer, stripeSubscription: obj.subscription, paidAt: new Date().toISOString() }, "paid");

      if (mail && admin) {
        await sendEmail({
          to: admin, replyTo: email || undefined,
          subject: `New paid listing${id ? ` #${id}` : ""} — ${meta.business || email} (${plan?.label || meta.plan})`,
          text: `Payment received for a SurgeonFinder listing.\n\nBusiness: ${meta.business}\nContact: ${meta.contact}\nEmail: ${email}\nType: ${meta.listing_type}\nCategory: ${meta.category}\nPlan: ${plan?.label || meta.plan}\nFirst payment: ${amount}\n\nReview the ad for Ahpra compliance, publish it, then set the status to "live".\nAdmin: ${SITE_URL}/admin/?kind=advertise`,
        });
      }
      if (mail && email) {
        await sendEmail({
          to: email, replyTo: admin,
          subject: "Your SurgeonFinder.co listing — payment received",
          text: `Hi ${meta.contact || "there"},\n\nThanks — your ${plan ? plan.label.toLowerCase() : ""} listing for ${meta.business} is paid${amount ? ` (${amount})` : ""}. Stripe will email your receipt separately.\n\nWhat happens next\n- We review your listing against the listing policy and Ahpra's advertising guidelines (usually within 2 business days).\n- We'll contact you if we need artwork, logos or wording changes.\n- Once it's live, we'll email you the link.\n\nIf we can't approve the listing, we'll refund you in full.\n${portalUrl() ? `\nManage your billing or cancel: ${portalUrl()}\n` : "\nTo change or cancel your plan, just reply to this email.\n"}\nSurgeonFinder.co — ${SITE_URL}`,
        });
      }
    } else if (event.type === "invoice.payment_failed") {
      const meta: Meta = obj.parent?.subscription_details?.metadata || obj.subscription_details?.metadata || {};
      if (db && meta.submission_id) await updateSubmission(meta.submission_id, { lastPaymentFailed: new Date().toISOString() }, "payment failed");
      if (mail && admin) await sendEmail({ to: admin, subject: `Listing payment failed — ${meta.business || obj.customer_email}`, text: `A renewal payment failed for ${meta.business || "an advertiser"} (${obj.customer_email}). Stripe will retry automatically.\n\nAdmin: ${SITE_URL}/admin/?kind=advertise` });
    } else if (event.type === "customer.subscription.deleted") {
      const meta: Meta = obj.metadata || {};
      if (db && meta.submission_id) await updateSubmission(meta.submission_id, { cancelledAt: new Date().toISOString() }, "cancelled");
      if (mail && admin) await sendEmail({ to: admin, subject: `Listing cancelled — ${meta.business || obj.id}`, text: `The subscription for ${meta.business || "an advertiser"} has ended. Take the listing down.\n\nAdmin: ${SITE_URL}/admin/?kind=advertise` });
    }
  } catch (e) {
    console.error("[stripe-webhook]", event.type, e);
    return NextResponse.json({ error: "Handler failed" }, { status: 500 }); // Stripe will retry
  }
  return NextResponse.json({ received: true });
}
