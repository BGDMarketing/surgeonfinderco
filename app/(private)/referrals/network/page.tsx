import Link from "next/link";
import type { Metadata } from "next";
import { REFERRAL_PARTNERS, referralPartnerPath } from "@/lib/referral-network";
import { initials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Referral network: send a referral to a surgeon",
  description: "Surgeons in Brisbane, the Gold Coast and Sydney who accept referrals through SurgeonFinder. See each practice's referral requirements and send a referral notice in minutes.",
  alternates: { canonical: "/referrals/network/" },
  // Sample surgeons only for now — index once real practices are listed.
  robots: REFERRAL_PARTNERS.every((p) => p.placeholder) ? { index: false, follow: true } : undefined,
};

export default function ReferralNetworkPage() {
  const specialties = [...new Set(REFERRAL_PARTNERS.map((p) => p.specialty))];
  return (
    <section aria-labelledby="rn-h">
      <div className="page-hero page-hero--navy">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li><li><Link href="/referrals/">Referrals</Link></li><li aria-current="page">Referral network</li></ol></nav>
          <span className="eyebrow">For GPs, physios and referring clinicians</span>
          <h1 id="rn-h">Referral network</h1>
          <p className="lead">These surgeons accept referrals through SurgeonFinder. Check what each practice needs, send a referral notice with your patient&apos;s contact details, and the practice contacts your patient directly.</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="notice notice--info" role="note" style={{ marginBottom: "var(--s3)" }}>
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><use href="#i-info" /></svg>
            <p style={{ margin: 0 }}><strong>How it works:</strong> the form collects only contact details, a reason and urgency. The full referral letter and clinical information still go to the practice through your secure messaging system. For emergencies, send the patient to an emergency department or call 000.</p>
          </div>
          {specialties.map((sp) => (
            <div key={sp} style={{ marginBottom: "var(--s4)" }}>
              <h2>{sp}</h2>
              <div className="grid grid--2">
                {REFERRAL_PARTNERS.filter((p) => p.specialty === sp).map((p) => (
                  <article key={p.id} className="card">
                    <div style={{ display: "flex", gap: "14px", alignItems: "center", marginBottom: "10px" }}>
                      <div className="avatar" aria-hidden="true" style={{ width: 56, height: 56, fontSize: 20 }}>{initials(p.name)}</div>
                      <div>
                        <h3 style={{ margin: 0 }}><Link href={referralPartnerPath(p)}>{p.name}</Link></h3>
                        <p className="small" style={{ margin: 0 }}>{p.title} · {p.city}, {p.state}</p>
                      </div>
                    </div>
                    <div className="tags" style={{ marginBottom: "8px" }}>
                      {p.placeholder && <span className="tag tag--sample">Sample — fictional</span>}
                      <span className="tag">Accepting referrals</span>
                      {p.consults.includes("Telehealth") && <span className="tag">Telehealth</span>}
                    </div>
                    <p className="small">{p.summary}</p>
                    <p className="small muted">{p.responseTarget}.</p>
                    <Link className="btn btn--primary btn--sm" href={referralPartnerPath(p)}>Requirements and referral form</Link>
                  </article>
                ))}
              </div>
            </div>
          ))}
          <div className="box" style={{ marginTop: "var(--s4)" }}>
            <h2 style={{ fontSize: "22px", marginTop: 0 }}>Are you a surgeon who wants to receive referrals?</h2>
            <p className="small">We are adding a small number of practices in each city. Listing in the referral network is free while it launches.</p>
            <Link className="btn btn--navy" href="/for-surgeons/#claim">Join the referral network</Link>
          </div>
        </div>
      </section>
    </section>
  );
}
