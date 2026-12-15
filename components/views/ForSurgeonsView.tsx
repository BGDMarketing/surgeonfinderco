// Converted from the original prototype markup.
import Link from "next/link";
import ValidatedForm from "@/components/ValidatedForm";

export default function ForSurgeonsView() {
  return (
    <section aria-labelledby="fs-h">
      <div className="page-hero page-hero--navy">
        <div className="container">
          <span className="eyebrow">For surgeons</span>
          <h1 id="fs-h">Connect. Develop. Advance.</h1>
          <p className="lead">
            Claim your free profile, keep your practice information accurate, and access education, events and practice resources — all in
            one professional destination.
          </p>
          <div className="btn-row">
            <Link href="/for-surgeons/#claim" className="btn btn--primary">
              Claim your profile
            </Link>
            <Link href="/education/" className="btn btn--onnavy">
              Explore education
            </Link>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>How claiming works</h2>
          </div>
          <div className="grid grid--4">
            <div className="card">
              <div className="icon">
                <svg>
                  <use href="#i-search"></use>
                </svg>
              </div>
              <h4>1. Find or create</h4>
              <p>Search for your existing listing or start a new one.</p>
            </div>
            <div className="card">
              <div className="icon">
                <svg>
                  <use href="#i-shield"></use>
                </svg>
              </div>
              <h4>2. Verify</h4>
              <p>Confirm your identity and we check your registration against the public register.</p>
            </div>
            <div className="card">
              <div className="icon">
                <svg>
                  <use href="#i-edit"></use>
                </svg>
              </div>
              <h4>3. Complete</h4>
              <p>Add practice locations, consultation options, languages and scope of practice.</p>
            </div>
            <div className="card">
              <div className="icon">
                <svg>
                  <use href="#i-cal"></use>
                </svg>
              </div>
              <h4>4. Manage</h4>
              <p>Receive enquiries, update details and access professional resources.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section section--ice">
        <div className="container">
          <div className="section-head">
            <h2>Free listing and optional tools</h2>
            <p className="muted">
              Paid tools and sponsored visibility are optional. Neither is an endorsement or an indicator of clinical quality, and neither
              changes your verification status.
            </p>
          </div>
          <div className="table-wrap">
            <table>
              <caption className="sr-only">Comparison of free profile, practice tools and sponsored placement</caption>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">Free profile</th>
                  <th scope="col">
                    Practice tools <span className="muted">(optional, paid)</span>
                  </th>
                  <th scope="col">
                    Sponsored placement <span className="muted">(optional, paid)</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Verified registration display</th>
                  <td>✓ Included</td>
                  <td>✓ Included</td>
                  <td>✓ Included</td>
                </tr>
                <tr>
                  <th scope="row">Practice locations, languages, consultation options</th>
                  <td>✓</td>
                  <td>✓</td>
                  <td>✓</td>
                </tr>
                <tr>
                  <th scope="row">Enquiry notifications</th>
                  <td>Email</td>
                  <td>Dashboard, team inbox, response tracking</td>
                  <td>—</td>
                </tr>
                <tr>
                  <th scope="row">Practice analytics (aggregate)</th>
                  <td>—</td>
                  <td>✓</td>
                  <td>—</td>
                </tr>
                <tr>
                  <th scope="row">Labelled placement above matching results</th>
                  <td>—</td>
                  <td>—</td>
                  <td>✓ Always marked “Sponsored”</td>
                </tr>
                <tr>
                  <th scope="row">Effect on organic ranking</th>
                  <td colSpan={3}>None. Organic ordering is based on search relevance only.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="small muted" style={{ marginTop: "12px" }}>
            Sponsored placement is US$300/month or US$1,200/year — <Link href="/advertise/">see advertising options</Link>. Pay-per-referral or fee-sharing arrangements are not offered.
          </p>
        </div>
      </section>
      <section className="section" id="claim" aria-labelledby="claim-h">
        <div className="container narrow">
          <h2 id="claim-h">Start your claim</h2>
          <p>Takes about 5 minutes. You'll verify your identity in the next step.</p>
          <ValidatedForm
            name="claimForm"
            doneClassName="notice notice--success"
            done={
              <>
                <p style={{ margin: "0" }}>
                  <strong>Claim request received.</strong> We'll check your details against the Ahpra public register and email you to confirm ownership of the profile.</p>
              </>
            }
          >
            <form id="claimForm" noValidate className="box">
              <div className="form-grid form-grid--2">
                <div className="field" data-req="">
                  <label htmlFor="cName">Full name as registered</label>
                  <input id="cName" type="text" autoComplete="name" required />
                  <span className="error-msg">Please enter your name.</span>
                </div>
                <div className="field" data-req="">
                  <label htmlFor="cReg">Registration number</label>
                  <input id="cReg" type="text" required aria-describedby="cRegHint" />
                  <span className="hint" id="cRegHint">
                    e.g. your national practitioner registration number
                  </span>
                  <span className="error-msg">Please enter your registration number.</span>
                </div>
                <div className="field" data-req="">
                  <label htmlFor="cSpec">Specialty</label>
                  <select id="cSpec" required>
                    <option value="">Select…</option>
                    <option value="Orthopaedic surgery">Orthopaedic surgery</option>
                    <option value="General surgery">General surgery</option>
                    <option value="Plastic & reconstructive surgery">Plastic &amp; reconstructive surgery</option>
                    <option value="Cardiothoracic surgery">Cardiothoracic surgery</option>
                    <option value="Neurosurgery">Neurosurgery</option>
                    <option value="Urology">Urology</option>
                    <option value="Vascular surgery">Vascular surgery</option>
                    <option value="Ear, nose & throat (ENT)">Ear, nose &amp; throat (ENT)</option>
                    <option value="Paediatric surgery">Paediatric surgery</option>
                    <option value="Ophthalmology">Ophthalmology</option>
                  </select>
                  <span className="error-msg">Please choose a specialty.</span>
                </div>
                <div className="field" data-req="">
                  <label htmlFor="cEmail">Work email</label>
                  <input id="cEmail" type="email" autoComplete="email" required />
                  <span className="error-msg">Please enter a valid email address.</span>
                </div>
              </div>
              <div className="field" data-req="" style={{ marginTop: "var(--s2)" }}>
                <label className="check">
                  <input type="checkbox" required />{" "}
                  <span>
                    I confirm I am the practitioner named, or authorised to act for them, and agree to the{" "}
                    <Link href="/listing-policy/">listing policy</Link>.
                  </span>
                </label>
                <span className="error-msg">Please confirm to continue.</span>
              </div>
              <button className="btn btn--navy" type="submit" style={{ marginTop: "var(--s3)" }}>
                Continue to verification
              </button>
            </form>
          </ValidatedForm>
        </div>
      </section>
    </section>
  );
}
