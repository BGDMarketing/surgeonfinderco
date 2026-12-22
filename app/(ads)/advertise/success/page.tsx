import type { Metadata } from "next";
import Link from "next/link";
import { getCheckoutSession, portalUrl, stripeConfigured } from "@/lib/stripe";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Thanks — listing payment received", robots: { index: false, follow: false } };

type Props = { searchParams: Promise<{ session_id?: string }> };

export default async function Page({ searchParams }: Props) {
  const { session_id } = await searchParams;
  let paid = false;
  let business = "";
  if (session_id && stripeConfigured()) {
    try {
      const s = await getCheckoutSession(session_id);
      paid = s.status === "complete" && (s.payment_status === "paid" || s.payment_status === "no_payment_required");
      business = s.metadata?.business || "";
    } catch (e) { console.error("[advertise/success]", e); }
  }
  return (
    <section className="section"><div className="container narrow">
      {paid ? (
        <>
          <h1>Thanks — you're booked in</h1>
          <div className="notice notice--success"><p style={{ margin: 0 }}>Payment received{business ? ` for ${business}` : ""}. Stripe will email your receipt.</p></div>
          <h2>What happens next</h2>
          <ul className="checklist">
            <li>We review your listing against our listing policy and Ahpra's advertising guidelines — usually within 2 business days.</li>
            <li>We'll email you if we need logos, images or wording changes.</li>
            <li>Once it's live, we'll send you the link. If we can't approve it, we'll refund you in full.</li>
          </ul>
          {portalUrl() && <p><a className="textlink" href={portalUrl()}>Manage billing or cancel</a></p>}
        </>
      ) : (
        <>
          <h1>We're confirming your payment</h1>
          <p>We couldn't confirm the payment on this page yet. If you completed checkout, you'll get a confirmation email shortly. If it doesn't arrive, please <Link href="/contact/">contact us</Link>.</p>
        </>
      )}
      <p><Link href="/" className="btn btn--ghost">Back to SurgeonFinder</Link></p>
    </div></section>
  );
}
