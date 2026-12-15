// Converted from the original prototype markup.
import Link from "next/link";
import ValidatedForm from "@/components/ValidatedForm";

export default function ReferralsView() {
  return (
    <section aria-labelledby="ref-h">
      <div className="page-hero page-hero--navy">
        <div className="container">
          <span className="eyebrow">For GPs and referring clinicians</span>
          <h1 id="ref-h">Better connections for informed referrals.</h1>
          <p className="lead">
            Find suitable specialists, see each practice's referral requirements, and hand off referrals through a secure clinical pathway.
          </p>
          <div className="btn-row">
            <Link href="/referrals/network/" className="btn btn--primary">
              Send a referral
            </Link>
            <Link href="/referrals/#referral-interest" className="btn btn--onnavy">
              Register as a referrer
            </Link>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>How the referral pathway works</h2>
          </div>
          <div className="steps">
            <div className="step">
              <h3>Find a suitable specialist</h3>
              <p>
                Search by specialty, procedure and location. Profiles show consultation options, hospital affiliations and practice-specific
                referral requirements.
              </p>
            </div>
            <div className="step">
              <h3>Verify the clinical pathway</h3>
              <p>
                Check what the practice needs — referral letter, imaging, investigations — and confirm referrer identity where required.
              </p>
            </div>
            <div className="step">
              <h3>Secure handoff</h3>
              <p>
                Referral details are sent only via a secure, reviewed clinical channel. You can track non-sensitive status: received,
                acknowledged, contacted.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section section--surface">
        <div className="container split">
          <div>
            <h2>Clinical details stay in clinical systems</h2>
            <p>
              Referral letters and clinical details contain sensitive health information. They are never collected through web forms or shared with analytics or advertising tools — only the patient's name, phone number, a reason category and urgency are sent, with the patient's agreement.</p>
            <div className="notice notice--warn">
              <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <use href="#i-lock"></use>
              </svg>
              <p style={{ margin: "0" }}>
                <strong>Referral notices are now open</strong> for surgeons in our <Link href="/referrals/network/">referral network</Link>. The form shares only contact details, a reason and urgency; please keep sending the referral letter itself through your secure messaging system.</p>
            </div>
          </div>
          <div className="box" id="referral-interest" style={{ margin: "0" }}>
            <h3>Register as a referrer</h3>
            <p className="small">
              We'll let you know when new surgeons join the referral network. Professional contact details only — <strong>no patient information</strong>.
            </p>
            <ValidatedForm
              name="refForm"
              doneClassName="notice notice--success"
              done={
                <>
                  <p style={{ margin: "0" }}>
                    <strong>Thanks — you're registered.</strong> We'll be in touch about the referral network and new surgeons as they join.
                  </p>
                </>
              }
            >
              <form id="refForm" noValidate>
                <div className="form-grid">
                  <div className="field" data-req="">
                    <label htmlFor="rfName">Full name</label>
                    <input id="rfName" type="text" autoComplete="name" required />
                    <span className="error-msg">Please enter your name.</span>
                  </div>
                  <div className="field" data-req="">
                    <label htmlFor="rfRole">Role</label>
                    <select id="rfRole" required>
                      <option value="">Select…</option>
                      <option>General practitioner</option>
                      <option>Specialist</option>
                      <option>Allied health</option>
                      <option>Practice manager</option>
                    </select>
                    <span className="error-msg">Please choose your role.</span>
                  </div>
                  <div className="field" data-req="">
                    <label htmlFor="rfEmail">Work email</label>
                    <input id="rfEmail" type="email" autoComplete="email" required />
                    <span className="error-msg">Please enter a valid email address.</span>
                  </div>
                  <button className="btn btn--navy" type="submit">
                    Register interest
                  </button>
                </div>
              </form>
            </ValidatedForm>
          </div>
        </div>
      </section>
    </section>
  );
}
