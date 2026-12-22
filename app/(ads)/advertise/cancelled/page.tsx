import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Payment cancelled", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <section className="section"><div className="container narrow">
      <h1>Payment not completed</h1>
      <p>No payment was taken. Your details were saved, so if you ran into a problem we may get in touch to help.</p>
      <div className="btn-row">
        <Link href="/advertise/#apply" className="btn btn--navy">Try again</Link>
        <Link href="/contact/" className="btn btn--ghost">Contact us</Link>
      </div>
    </div></section>
  );
}
