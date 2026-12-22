import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { REFERRAL_PARTNERS, getPartner, referralPartnerPath } from "@/lib/referral-network";
import { REFERRER_ROLES, URGENCY } from "@/lib/forms";
import { initials } from "@/lib/site";
import ValidatedForm from "@/components/ValidatedForm";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return REFERRAL_PARTNERS.map((p) => ({ slug: p.slug })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPartner((await params).slug);
  if (!p) return {};
  return {
    title: `Refer to ${p.name}, ${p.title} in ${p.city}`,
    description: `Referral requirements and an online referral notice for ${p.name}, ${p.title.toLowerCase()} in ${p.city}, ${p.state}.`,
    alternates: { canonical: referralPartnerPath(p) },
    robots: p.placeholder ? { index: false, follow: true } : undefined,
  };
}

export default async function PartnerPage({ params }: Props) {
  const p = getPartner((await params).slug);
  if (!p) notFound();
  return (
    <section aria-labelledby="rp-name">
      <div className="profile-head">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li><li><Link href="/referrals/">Referrals</Link></li><li><Link href="/referrals/network/">Referral network</Link></li><li aria-current="page">{p.name}</li></ol></nav>
          <div className="profile-head__grid">
            <div className="avatar" aria-hidden="true">{initials(p.name)}</div>
            <div>
              <div className="tags" style={{ marginBottom: "8px" }}>
                {p.placeholder && <span className="tag tag--sample">Sample — fictional</span>}
                <span className="tag tag--verified">Accepting referrals</span>
              </div>
              <h1 id="rp-name" style={{ fontSize: "clamp(28px,4vw,40px)", marginBottom: "4px" }}>{p.name}</h1>
              <p style={{ margin: 0, fontSize: "18px" }}>{p.title} · {p.city}, {p.state}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="container profile-layout">
        <div>
          <section className="box" aria-labelledby="rp-acc"><h2 id="rp-acc">Referrals accepted</h2><p className="small">{p.summary}</p><ul>{p.accepts.map((x) => <li key={x}>{x}</li>)}</ul></section>
          <section className="box" aria-labelledby="rp-req"><h2 id="rp-req">What the practice needs</h2><ul>{p.requirements.map((x) => <li key={x}>{x}</li>)}</ul>
            <dl className="dl">
              <dt>Secure messaging</dt><dd>{p.secureMessaging}</dd>
              <dt>Response</dt><dd>{p.responseTarget}</dd>
              <dt>Consultations</dt><dd>{p.consults.join(", ")}</dd>
              <dt>Hospitals</dt><dd>{p.hospitals.join(", ")}</dd>
              <dt>Medicare</dt><dd>A valid referral is needed for the patient to claim Medicare rebates for specialist consultations.</dd>
            </dl>
          </section>
          <div className="notice notice--warn small"><svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><use href="#i-info" /></svg><p style={{ margin: 0 }}>Not for emergencies. If your patient needs urgent care, send them to an emergency department or call 000.</p></div>
        </div>
        <aside className="sticky-col" aria-labelledby="rf-h">
          <div className="box" style={{ borderColor: "var(--sf-teal)", boxShadow: "var(--sf-shadow)" }}>
            <h2 id="rf-h">Send a referral notice</h2>
            <p className="small">For clinicians. Contact details and a reason only — <strong>please don&apos;t enter clinical history</strong>. Send the referral letter by secure messaging.</p>
            {p.placeholder && <p className="small"><span className="tag tag--sample">Sample surgeon</span> Referrals for sample surgeons go to the SurgeonFinder team, who will contact you.</p>}
            <ValidatedForm name="referralForm" target={p.slug} done={<p style={{ margin: 0 }}><strong>Referral notice sent.</strong> The practice has been notified and will contact you or your patient. Please send the referral letter through secure messaging now.</p>}>
              <form noValidate>
                <div className="form-grid">
                  <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
                    <legend className="small" style={{ fontWeight: 700, marginBottom: 8 }}>Your details</legend>
                    <div className="field" data-req=""><label htmlFor="rName">Your name</label><input id="rName" type="text" autoComplete="name" required /><span className="error-msg">Please enter your name.</span></div>
                    <div className="field" data-req=""><label htmlFor="rRole">Role</label><select id="rRole" required defaultValue=""><option value="">Select…</option>{REFERRER_ROLES.map((r) => <option key={r}>{r}</option>)}</select><span className="error-msg">Please choose your role.</span></div>
                    <div className="field" data-req=""><label htmlFor="rPractice">Practice or clinic</label><input id="rPractice" type="text" autoComplete="organization" required /><span className="error-msg">Please enter your practice.</span></div>
                    <div className="field"><label htmlFor="rProvider">Provider number <span className="muted">(optional)</span></label><input id="rProvider" type="text" /></div>
                    <div className="field" data-req=""><label htmlFor="rEmail">Work email</label><input id="rEmail" type="email" autoComplete="email" required /><span className="error-msg">Please enter a valid email address.</span></div>
                    <div className="field" data-req=""><label htmlFor="rPhone">Work phone</label><input id="rPhone" type="tel" autoComplete="tel" required /><span className="error-msg">Please enter a phone number.</span></div>
                  </fieldset>
                  <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
                    <legend className="small" style={{ fontWeight: 700, marginBottom: 8 }}>Patient</legend>
                    <div className="field" data-req=""><label htmlFor="pFirst">First name</label><input id="pFirst" type="text" required /><span className="error-msg">Please enter the patient&apos;s first name.</span></div>
                    <div className="field" data-req=""><label htmlFor="pLast">Last name</label><input id="pLast" type="text" required /><span className="error-msg">Please enter the patient&apos;s last name.</span></div>
                    <div className="field" data-req=""><label htmlFor="pPhone">Phone</label><input id="pPhone" type="tel" required /><span className="error-msg">Please enter the patient&apos;s phone.</span></div>
                    <div className="field" data-req=""><label htmlFor="pReason">Reason for referral</label><select id="pReason" required defaultValue=""><option value="">Select…</option>{p.accepts.map((a) => <option key={a}>{a}</option>)}</select><span className="error-msg">Please choose a reason.</span></div>
                    <div className="field" data-req=""><label htmlFor="pUrgency">Urgency</label><select id="pUrgency" required defaultValue=""><option value="">Select…</option>{URGENCY.map((u) => <option key={u}>{u}</option>)}</select><span className="error-msg">Please choose an urgency.</span></div>
                    <div className="field"><label htmlFor="pNote">Short note <span className="muted">(optional)</span></label><textarea id="pNote" maxLength={500} aria-describedby="pNoteHint" /><span className="hint" id="pNoteHint">Logistics only, e.g. best time to call or interpreter needed. No clinical details.</span></div>
                  </fieldset>
                  <div className="field" data-req=""><label className="check"><input type="checkbox" id="rConsent" required /> <span>My patient has agreed to their contact details being shared with this practice.</span></label><span className="error-msg">Patient consent is needed.</span></div>
                  <div className="field" data-req=""><label className="check"><input type="checkbox" id="rLetter" required /> <span>I will send the referral letter to the practice through secure messaging.</span></label><span className="error-msg">Please confirm.</span></div>
                  <p className="small muted" style={{ margin: 0 }}>Submitted details are stored securely and shared only with this practice. <Link href="/privacy/">Privacy policy</Link></p>
                  <button className="btn btn--primary" type="submit" style={{ width: "100%" }}>Send referral notice</button>
                </div>
              </form>
            </ValidatedForm>
          </div>
        </aside>
      </div>
    </section>
  );
}
