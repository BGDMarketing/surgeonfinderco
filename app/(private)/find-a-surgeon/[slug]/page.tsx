import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SURGEONS, initials, slugify, surgeonPath } from "@/lib/site";
import ValidatedForm from "@/components/ValidatedForm";
import ProfileView from "@/components/ProfileView";

type Props = { params: Promise<{ slug: string }> };

const bySlug = (slug: string) => SURGEONS.find((s) => slugify(s.name) === slug);

export function generateStaticParams() {
  return SURGEONS.map((s) => ({ slug: slugify(s.name) }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = bySlug((await params).slug);
  if (!s) return {};
  return {
    title: `${s.name} — Sample profile`,
    robots: { index: false, follow: true },
    description: `${s.title} in ${s.loc}. Sample profile: registration status, scope of practice, consultation options and practice locations.`,
    alternates: { canonical: surgeonPath(s) },
  };
}

export default async function ProfilePage({ params }: Props) {
  const s = bySlug((await params).slug);
  if (!s) notFound();

  return (
    <section aria-labelledby="pf-name">
      <ProfileView id={s.id} />
      <div className="profile-head">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li><li><Link href="/find-a-surgeon/">Find a Surgeon</Link></li><li aria-current="page">{s.name}</li></ol></nav>
          <div className="profile-head__grid">
            <div className="avatar" aria-hidden="true">{initials(s.name)}</div>
            <div>
              <div className="tags" style={{ marginBottom: "8px" }}>
                <span className="tag tag--sample">Sample profile — fictional</span>
                <span>
                  {s.sponsored && <><span className="tag tag--sponsored">Sponsored listing</span>{" "}</>}
                  {s.verified ? <span className="tag tag--verified">✓ Registration verified</span> : <span className="tag tag--unverified">Not yet verified</span>}
                </span>
              </div>
              <h1 id="pf-name" style={{ fontSize: "clamp(28px,4vw,40px)", marginBottom: "4px" }}>{s.name}</h1>
              <p style={{ margin: 0, fontSize: "18px" }}>{s.title} · {s.loc}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="container profile-layout">
        <div>
          <section className="box" aria-labelledby="pf-reg-h"><h2 id="pf-reg-h">Registration</h2>
            <dl className="dl">
              {s.verified ? (
                <>
                  <dt>Registration type</dt><dd>Specialist registration — {s.spec} <span className="muted">(sample)</span></dd>
                  <dt>Registration no.</dt><dd>MED000000000 <span className="muted">(placeholder)</span></dd>
                  <dt>Checked against</dt><dd>Public national practitioner register</dd>
                  <dt>Date checked</dt><dd>{s.checked}</dd>
                </>
              ) : (
                <><dt>Status</dt><dd>Registration has not yet been verified by SurgeonFinder. You can check the public national register directly.</dd></>
              )}
            </dl>
            <details className="disclose" style={{ marginTop: "var(--s2)" }}><summary>What “verified” means</summary><p>We checked that the practitioner&apos;s registration and specialty listed here match the public national register on the date shown. Verification does not assess clinical skill, outcomes or suitability for your situation, and is not an endorsement.</p></details>
          </section>
          <section className="box" aria-labelledby="pf-scope-h"><h2 id="pf-scope-h">Scope of practice</h2><p className="muted small">Provided by the practice. Factual areas of practice only.</p><ul>{s.scope.map((x) => <li key={x}>{x}</li>)}</ul></section>
          <section className="box" aria-labelledby="pf-bio-h"><h2 id="pf-bio-h">About</h2>
            <p>This is a fictional sample biography. In the live site, {s.name}&apos;s practice would provide a short, factual professional summary — training pathway, areas of interest and practice approach — reviewed against our listing policy.</p>
            <dl className="dl">
              <dt>Languages</dt><dd>{s.langs.join(", ")}</dd>
              <dt>Consultations</dt><dd>{s.modes.join(", ")}</dd>
              <dt>Hospital affiliations</dt><dd>{s.hospitals.join(", ")}</dd>
              <dt>Qualifications</dt><dd className="muted">Shown only once substantiated</dd>
              <dt>Referral</dt><dd>GP referral required for Medicare rebates</dd>
            </dl>
          </section>
          <section className="box" aria-labelledby="pf-loc-h"><h2 id="pf-loc-h">Practice locations</h2>
            <div className="grid grid--2">
              <div className="card"><h4>Main rooms</h4><p className="small" style={{ margin: 0 }}>Suite 0, 123 Sample Street<br />{s.loc}</p></div>
              {s.modes.includes("Telehealth") && <div className="card"><h4>Telehealth</h4><p className="small" style={{ margin: 0 }}>Video consultations available for suitable appointments.</p></div>}
            </div>
          </section>
          <p className="small">Something wrong on this profile? <Link href="/contact/">Report a correction</Link>. Practitioners can <Link href="/for-surgeons/">claim and update their profile</Link>.</p>
        </div>
        <aside className="sticky-col" aria-labelledby="enq-h">
          <div className="box" style={{ borderColor: "var(--sf-teal)", boxShadow: "var(--sf-shadow)" }}>
            <h2 id="enq-h">Contact the practice</h2>
            <p className="small"><strong>This is a sample profile.</strong> Your enquiry goes to the SurgeonFinder team, who will help you find a suitable surgeon in your area — it is <strong>not a booking</strong>.</p>
            <ValidatedForm name="enquiryForm" profileId={s.id} done={<p style={{ margin: 0 }}><strong>Enquiry sent.</strong> Our team will be in touch by email. This is not a confirmed booking.</p>}>
              <form noValidate>
                <div className="form-grid">
                  <div className="field" data-req=""><label htmlFor="eName">Your name</label><input id="eName" name="name" type="text" autoComplete="name" required /><span className="error-msg">Please enter your name.</span></div>
                  <div className="field" data-req=""><label htmlFor="eEmail">Email</label><input id="eEmail" name="email" type="email" autoComplete="email" required /><span className="error-msg">Please enter a valid email address.</span></div>
                  <div className="field"><label htmlFor="ePhone">Phone <span className="muted">(optional)</span></label><input id="ePhone" name="phone" type="tel" autoComplete="tel" /></div>
                  <div className="field"><label htmlFor="eType">Enquiry about</label><select id="eType" name="type"><option>Booking a consultation</option><option>Referral requirements</option><option>Fees and payment options</option><option>Other practice question</option></select></div>
                  <div className="field"><label htmlFor="eMsg">Message <span className="muted">(optional)</span></label><textarea id="eMsg" name="msg" aria-describedby="eMsgHint" /><span className="hint" id="eMsgHint">Please don&apos;t include detailed medical history. The practice will ask for clinical information through their own secure process.</span></div>
                  <div className="field" data-req=""><label className="check"><input type="checkbox" id="eConsent" required /> <span>I agree that my contact details are shared with this practice so they can respond. <Link href="/privacy/">Privacy policy</Link></span></label><span className="error-msg">Consent is needed to send your enquiry.</span></div>
                  <button className="btn btn--primary" type="submit" style={{ width: "100%" }}>Send enquiry</button>
                </div>
              </form>
            </ValidatedForm>
            <p className="small muted" style={{ marginTop: "var(--s2)", marginBottom: 0 }}>Prefer to call? Practice phone: (00) 0000 0000 (placeholder)</p>
          </div>
          <div className="notice notice--info small"><svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><use href="#i-info" /></svg><p style={{ margin: 0 }}>SurgeonFinder does not provide medical advice and is not an emergency service. In an emergency call 000.</p></div>
        </aside>
      </div>
    </section>
  );
}
