import Link from "next/link";
import ValidatedForm from "@/components/ValidatedForm";
import PlanPicker from "@/components/PlanPicker";
import { AD_TYPES } from "@/lib/forms";

export default function AdvertiseView() {
  return (
    <section aria-labelledby="ad-h">
      <div className="page-hero page-hero--navy">
        <div className="container">
          <span className="eyebrow">Advertise</span>
          <h1 id="ad-h">List your practice or surgical business</h1>
          <p className="lead">
            Reach patients researching surgery and the GPs, physios and surgeons who refer them. Paid listings and ad space for surgeons,
            surgical practices and businesses offering surgical products, services and solutions.
          </p>
          <div className="btn-row">
            <Link href="/advertise/?plan=monthly#apply" className="btn btn--primary">Get listed — US$300/month</Link>
            <Link href="/advertise/?plan=yearly#apply" className="btn btn--onnavy">Pay yearly — US$1,200/year</Link>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Who it's for</h2>
          </div>
          <div className="grid grid--2">
            <div className="card">
              <div className="icon"><svg><use href="#i-shield"></use></svg></div>
              <h3>Surgeons and surgical practices</h3>
              <ul className="checklist">
                <li>Sponsored placement above matching Find a Surgeon results for your specialty and locations</li>
                <li>Enhanced profile with practice details, hospitals, languages and consultation options</li>
                <li>Featured in relevant topic hubs and city pages</li>
                <li>Enquiries sent straight to your practice inbox</li>
              </ul>
            </div>
            <div className="card">
              <div className="icon"><svg><use href="#i-search"></use></svg></div>
              <h3>Surgical products, services and solutions</h3>
              <ul className="checklist">
                <li>Partner listing on Products, Learn &amp; Train or Lifestyle — device suppliers, practice software, education providers, rehab and recovery services</li>
                <li>Ad space alongside relevant guides and stats hubs</li>
                <li>Lead requests from surgeons and practice managers sent to you</li>
                <li>Link to your website</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--ice">
        <div className="container">
          <div className="section-head">
            <h2>Pricing</h2>
            <p className="muted">One plan, two ways to pay. All prices are in US dollars (USD).</p>
          </div>
          <div className="grid grid--2">
            <div className="card">
              <h3>Monthly</h3>
              <p style={{ fontSize: 34, fontWeight: 700, margin: "8px 0" }}>US$300<span className="muted" style={{ fontSize: 16, fontWeight: 400 }}> / month</span></p>
              <p className="muted">Billed monthly. Cancel any time; your listing stays live until the end of the paid month.</p>
              <Link href="/advertise/?plan=monthly#apply" className="btn btn--navy">Choose monthly</Link>
            </div>
            <div className="card card--feature">
              <span className="tag">Best value — save US$2,400</span>
              <h3>Annual</h3>
              <p style={{ fontSize: 34, fontWeight: 700, margin: "8px 0" }}>US$1,200<span className="muted" style={{ fontSize: 16, fontWeight: 400 }}> / year</span></p>
              <p className="muted">Billed once a year — works out at US$100 a month.</p>
              <Link href="/advertise/?plan=yearly#apply" className="btn btn--primary">Choose annual</Link>
            </div>
          </div>
          <div className="notice notice--info" style={{ marginTop: "var(--s3)" }}>
            <p style={{ margin: 0 }}>
              <strong>Paid placement never buys ranking or endorsement.</strong> Every paid listing and ad is clearly labelled “Sponsored”,
              organic results are ordered by relevance only, and payment doesn't change anyone's verification status. We don't offer
              pay-per-referral or fee-sharing arrangements.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head"><h2>How it works</h2></div>
          <div className="grid grid--4">
            <div className="card"><h4>1. Apply</h4><p>Tell us about your practice or business and what you'd like to promote.</p></div>
            <div className="card"><h4>2. Pay securely</h4><p>Checkout is handled by Stripe. We never see or store your card details.</p></div>
            <div className="card"><h4>3. Review</h4><p>We check your listing against our listing policy and Ahpra's advertising guidelines, usually within 2 business days.</p></div>
            <div className="card"><h4>4. Go live</h4><p>We publish your listing and email you the link. If we can't approve it, you get a full refund.</p></div>
          </div>
        </div>
      </section>

      <section className="section section--ice" id="apply" aria-labelledby="apply-h">
        <div className="container narrow">
          <h2 id="apply-h">Apply and pay</h2>
          <p>Takes about 3 minutes. You'll be taken to Stripe's secure payment page to finish.</p>
          <ValidatedForm name="advertiseForm" done={<p style={{ margin: 0 }}>Opening the payment page…</p>}>
            <form id="advertiseForm" noValidate className="box">
              <PlanPicker />
              <div className="form-grid form-grid--2" style={{ marginTop: "var(--s3)" }}>
                <div className="field" data-req="">
                  <label htmlFor="aType">Listing type</label>
                  <select id="aType" required defaultValue="">
                    <option value="">Select…</option>
                    {AD_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <span className="error-msg">Please choose a listing type.</span>
                </div>
                <div className="field" data-req="">
                  <label htmlFor="aBusiness">Business or practice name</label>
                  <input id="aBusiness" type="text" autoComplete="organization" required />
                  <span className="error-msg">Please enter the business or practice name.</span>
                </div>
                <div className="field" data-req="">
                  <label htmlFor="aName">Contact name</label>
                  <input id="aName" type="text" autoComplete="name" required />
                  <span className="error-msg">Please enter a contact name.</span>
                </div>
                <div className="field" data-req="">
                  <label htmlFor="aEmail">Billing email</label>
                  <input id="aEmail" type="email" autoComplete="email" required />
                  <span className="error-msg">Please enter a valid email address.</span>
                </div>
                <div className="field">
                  <label htmlFor="aPhone">Phone <span className="muted">(optional)</span></label>
                  <input id="aPhone" type="tel" autoComplete="tel" />
                </div>
                <div className="field">
                  <label htmlFor="aWebsite">Website <span className="muted">(optional)</span></label>
                  <input id="aWebsite" type="url" autoComplete="url" placeholder="https://" />
                </div>
                <div className="field" data-req="">
                  <label htmlFor="aCategory">Specialty or category</label>
                  <input id="aCategory" type="text" required aria-describedby="aCategoryHint" />
                  <span className="hint" id="aCategoryHint">e.g. Orthopaedic surgery, or Practice software</span>
                  <span className="error-msg">Please enter a specialty or category.</span>
                </div>
                <div className="field">
                  <label htmlFor="aReg">Ahpra registration number <span className="muted">(surgeons)</span></label>
                  <input id="aReg" type="text" aria-describedby="aRegHint" />
                  <span className="hint" id="aRegHint">We check it against the public register before publishing.</span>
                </div>
              </div>
              <div className="field" style={{ marginTop: "var(--s2)" }}>
                <label htmlFor="aLocations">Locations served <span className="muted">(optional)</span></label>
                <input id="aLocations" type="text" placeholder="e.g. Brisbane and Gold Coast, or Australia-wide" />
              </div>
              <div className="field" data-req="" style={{ marginTop: "var(--s2)" }}>
                <label htmlFor="aDetails">What would you like to promote?</label>
                <textarea id="aDetails" rows={4} maxLength={1000} required />
                <span className="error-msg">Please tell us what you'd like to promote.</span>
              </div>
              <div className="field" data-req="" style={{ marginTop: "var(--s2)" }}>
                <label className="check">
                  <input id="aCompliance" type="checkbox" required />{" "}
                  <span>
                    I confirm the listing will comply with Ahpra's guidelines for advertising regulated health services (no testimonials,
                    no misleading claims) and the <Link href="/listing-policy/">listing policy</Link>, and I'm authorised to buy it for this
                    business. Plans renew automatically until cancelled.
                  </span>
                </label>
                <span className="error-msg">Please confirm to continue.</span>
              </div>
              <button className="btn btn--navy" type="submit" style={{ marginTop: "var(--s3)" }}>
                Continue to secure payment
              </button>
              <p className="small muted" style={{ marginTop: 8 }}>Payments processed by Stripe and charged in USD. Have a promo code? Add it on the payment page.</p>
            </form>
          </ValidatedForm>
        </div>
      </section>
    </section>
  );
}
