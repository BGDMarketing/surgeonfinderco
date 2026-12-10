// Converted from the original prototype markup.
import Link from "next/link";
import Swatches from "@/components/Swatches";

export default function BuildNotesView() {
  return (
    <section aria-labelledby="bn-h">
      <div className="page-hero">
        <div className="container">
          <span className="eyebrow">For the build team</span>
          <h1 id="bn-h">Build notes &amp; design system</h1>
          <p className="lead">Logo, tokens, components, analytics events, and what's needed before launch.</p>
        </div>
      </div>
      <section className="section" style={{ paddingTop: "var(--s4)" }}>
        <div className="container">
          <h2>Logo — Connected Pathway</h2>
          <p>
            Original mark: an S-shaped path joining two balanced nodes (patient and specialist), with a junction point at the centre. Built
            on a 40px grid; tested at 24, 32 and 48px.
          </p>
          <div className="grid grid--4" style={{ marginBottom: "var(--s3)" }}>
            <div className="logo-tile">
              <span className="logo">
                <svg width="40" height="40" aria-hidden="true">
                  <use href="#sf-mark"></use>
                </svg>
                <span className="logo__word">
                  SurgeonFinder<span>.co</span>
                </span>
              </span>
            </div>
            <div className="logo-tile" style={{ background: "var(--sf-navy)" }}>
              <span className="logo" style={{ color: "#fff" }}>
                <svg width="40" height="40" aria-hidden="true">
                  <use href="#sf-mark-rev"></use>
                </svg>
                <span className="logo__word" style={{ color: "#fff" }}>
                  SurgeonFinder<span style={{ color: "#7FE0E0" }}>.co</span>
                </span>
              </span>
            </div>
            <div className="logo-tile" style={{ flexDirection: "column", gap: "10px" }}>
              <svg width="56" height="56" aria-hidden="true">
                <use href="#sf-mark"></use>
              </svg>
              <span className="logo__word" style={{ color: "var(--sf-navy)", font: "700 18px var(--sf-head)" }}>
                SurgeonFinder.co
              </span>
            </div>
            <div className="logo-tile" style={{ gap: "18px", color: "var(--sf-navy)" }}>
              <svg width="24" height="24" aria-hidden="true">
                <use href="#sf-mark"></use>
              </svg>
              <svg width="32" height="32" aria-hidden="true">
                <use href="#sf-mark"></use>
              </svg>
              <svg width="48" height="48" aria-hidden="true">
                <use href="#sf-mark-mono"></use>
              </svg>
            </div>
          </div>
          <p className="small muted">
            Horizontal · Reverse on navy · Stacked · Symbol at 24/32/48px and monochrome. Precision Monogram and Network Locator
            explorations to follow as separate concepts.
          </p>
          <h2 style={{ marginTop: "var(--s6)" }}>Colour tokens</h2>
          <div className="grid grid--4" id="swatches">
            <Swatches />
          </div>
          <div className="notice notice--info" style={{ marginTop: "var(--s3)" }}>
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <use href="#i-info"></use>
            </svg>
            <p style={{ margin: "0" }}>
              <strong>Accessibility change:</strong> brand teal <code>#00A8A8</code> on white is about 2.9:1 — below WCAG AA for text. This
              build adds <code>--sf-teal-ink: #007474</code> (about 5.4:1 on white) for buttons, links and small text; bright teal stays for
              decorative accents and the logo. Muted text is <code>#5A6C7F</code> (5.5:1) rather than the proposed #617386 (4.9:1) for extra
              margin on Ice Blue backgrounds.
            </p>
          </div>
          <h2 style={{ marginTop: "var(--s6)" }}>Components</h2>
          <div className="box">
            <div className="btn-row" style={{ marginBottom: "var(--s2)" }}>
              <button className="btn btn--primary" type="button">
                Primary
              </button>
              <button className="btn btn--navy" type="button">
                Navy
              </button>
              <button className="btn btn--ghost" type="button">
                Secondary
              </button>
              <button className="btn btn--primary" type="button" disabled>
                Disabled
              </button>
            </div>
            <div className="tags">
              <span className="tag tag--verified">✓ Registration verified</span>
              <span className="tag tag--unverified">Not yet verified</span>
              <span className="tag tag--sponsored">Sponsored</span>
              <span className="tag">Patient guide</span>
              <span className="tag tag--sample">Sample</span>
            </div>
          </div>
          <h2 style={{ marginTop: "var(--s6)" }}>Privacy-respecting analytics events</h2>
          <p>
            Events carry only allow-listed, non-identifying properties. Free text, names, emails, phone numbers, messages and procedure
            searches tied to a person are never sent. Procedure search terms are reported only as aggregate category IDs, server-side.
          </p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Event</th>
                  <th>Allowed properties</th>
                  <th>Never sent</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <code>surgeon_search</code>
                  </td>
                  <td>specialty_id, location_region, has_query (true/false)</td>
                  <td>Query text</td>
                </tr>
                <tr>
                  <td>
                    <code>search_filter_apply</code>
                  </td>
                  <td>filter_type, result_count_bucket</td>
                  <td>—</td>
                </tr>
                <tr>
                  <td>
                    <code>surgeon_profile_view</code>
                  </td>
                  <td>profile_id, specialty_id, is_sponsored</td>
                  <td>Visitor identity</td>
                </tr>
                <tr>
                  <td>
                    <code>practice_contact_click</code>
                  </td>
                  <td>profile_id, channel (form/phone)</td>
                  <td>—</td>
                </tr>
                <tr>
                  <td>
                    <code>enquiry_submit_success</code>
                  </td>
                  <td>profile_id, enquiry_type</td>
                  <td>Name, email, phone, message</td>
                </tr>
                <tr>
                  <td>
                    <code>referral_handoff_success</code>
                  </td>
                  <td>practice_id, status</td>
                  <td>Patient or referral details</td>
                </tr>
                <tr>
                  <td>
                    <code>profile_claim_start</code> / <code>_complete</code>
                  </td>
                  <td>specialty_id</td>
                  <td>Registration number, name</td>
                </tr>
                <tr>
                  <td>
                    <code>course_partner_click</code> / <code>supplier_lead_submit</code>
                  </td>
                  <td>partner_id, category</td>
                  <td>Contact details</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="small muted" style={{ marginTop: "8px" }}>
            In this prototype, events are logged to the browser console only. Open the console to see them.
          </p>
          <h2 style={{ marginTop: "var(--s6)" }}>Integrations and missing data</h2>
          <div className="grid grid--2">
            <div className="box">
              <h3 style={{ fontSize: "19px" }}>Required integrations</h3>
              <ul>
                <li>Practitioner data source and registration verification (e.g. public register lookup, with check date stored)</li>
                <li>Search index (specialty/procedure taxonomy, location geocoding)</li>
                <li>Enquiry delivery to practices (email + dashboard) with consent logging</li>
                <li>Identity provider with MFA for surgeon and referrer accounts</li>
                <li>Identity document verification for profile claims</li>
                <li>Secure clinical messaging for referrals (separate, reviewed workflow)</li>
                <li>Headless CMS with author/reviewer/date fields and review schedule</li>
                <li>Consent-aware, first-party analytics; no ad pixels on enquiry or referral pages</li>
                <li>Payments for optional tools and sponsored listings</li>
                <li>Optional accessible map (with a list alternative)</li>
              </ul>
            </div>
            <div className="box">
              <h3 style={{ fontSize: "19px" }}>Missing data &amp; assumptions</h3>
              <ul>
                <li>Real surgeon data — all profiles here are fictional</li>
                <li>
                  38 patient guides now cite their sources (OrthoInfo/AAOS, ACSQHC, NHS, WorkCover, peer-reviewed studies), but each still
                  needs a named clinical reviewer and its own crawlable URL (e.g. <code>/resources/patient-guides/acl-recovery-time/</code>)
                  with valid article schema before publishing
                </li>
                <li>Licensed photography — illustrations are placeholders</li>
                <li>Final specialty and procedure taxonomy</li>
                <li>Pricing for optional tools and sponsored placements</li>
                <li>Final policy wording (listing, editorial, privacy, terms)</li>
                <li>Assumed Australia-first launch (000 emergency number, AU spelling, GP referral norms)</li>
                <li>Fonts load from Google Fonts; self-host for production performance and privacy</li>
              </ul>
            </div>
          </div>
          <h2 style={{ marginTop: "var(--s6)" }}>SEO: meningioma keyword clusters</h2>
          <p>
            1,000 Search Console queries grouped by intent. Each blog cluster has one post targeting its main keyword; spelling variants
            (e.g. "menigioma", "meningoma") are covered by the main post rather than separate pages.
          </p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Cluster</th>
                  <th>Post</th>
                  <th>Queries</th>
                  <th>Clicks</th>
                  <th>Impressions</th>
                  <th>Main keywords</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>What is a meningioma?</td>
                  <td>
                    <Link href="/resources/patient-guides/what-is-a-meningioma/">What is a meningioma?</Link>
                  </td>
                  <td>312</td>
                  <td>58</td>
                  <td>13,409</td>
                  <td>meningioma; meningioma brain; what is a meningioma</td>
                </tr>
                <tr>
                  <td>Recovery &amp; life after</td>
                  <td>
                    <Link href="/resources/patient-guides/meningioma-surgery-recovery/">Recovery and life after surgery</Link>
                  </td>
                  <td>66</td>
                  <td>16</td>
                  <td>2,488</td>
                  <td>life after benign meningioma surgery; meningioma recovery</td>
                </tr>
                <tr>
                  <td>Grades: benign or malignant?</td>
                  <td>
                    <Link href="/resources/patient-guides/meningioma-grades-benign-or-malignant/">Meningioma grades</Link>
                  </td>
                  <td>133</td>
                  <td>6</td>
                  <td>1,985</td>
                  <td>benign meningioma; meningioma benign or malignant; is meningioma cancer</td>
                </tr>
                <tr>
                  <td>Dangerous / life expectancy</td>
                  <td>
                    <Link href="/resources/patient-guides/is-meningioma-dangerous/">Is a meningioma dangerous?</Link>
                  </td>
                  <td>44</td>
                  <td>21</td>
                  <td>1,736</td>
                  <td>can you die from a benign meningioma; benign meningioma life expectancy</td>
                </tr>
                <tr>
                  <td>Symptoms</td>
                  <td>
                    <Link href="/resources/patient-guides/meningioma-symptoms/">Meningioma symptoms</Link>
                  </td>
                  <td>166</td>
                  <td>10</td>
                  <td>1,587</td>
                  <td>meningioma symptoms; can a meningioma cause a stroke</td>
                </tr>
                <tr>
                  <td>Surgery</td>
                  <td>
                    <Link href="/resources/patient-guides/meningioma-surgery/">Meningioma surgery</Link>
                  </td>
                  <td>90</td>
                  <td>12</td>
                  <td>1,560</td>
                  <td>meningioma surgery; how long does meningioma surgery take</td>
                </tr>
                <tr>
                  <td>When to remove</td>
                  <td>
                    <Link href="/resources/patient-guides/when-should-a-meningioma-be-removed/">When should it be removed?</Link>
                  </td>
                  <td>65</td>
                  <td>12</td>
                  <td>1,155</td>
                  <td>at what size should a meningioma be removed; treatment without surgery</td>
                </tr>
                <tr>
                  <td>Treatment options</td>
                  <td>
                    <Link href="/resources/patient-guides/meningioma-treatment-options/">Treatment options</Link>
                  </td>
                  <td>37</td>
                  <td>9</td>
                  <td>1,152</td>
                  <td>meningioma treatment; benign meningioma treatment</td>
                </tr>
                <tr>
                  <td>Local &amp; navigational</td>
                  <td>Neurosurgery landing pages (to build)</td>
                  <td>46</td>
                  <td>4</td>
                  <td>1,313</td>
                  <td>meningioma specialist; brain surgeon brisbane; meningioma central coast</td>
                </tr>
                <tr>
                  <td>Excluded</td>
                  <td>Not targeted</td>
                  <td>41</td>
                  <td>0</td>
                  <td>48</td>
                  <td>Off-topic, foreign-language and named-doctor queries</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="small muted" style={{ marginTop: "8px" }}>
            Queries naming a specific practitioner aren't targeted. Local terms suit Find a Surgeon location pages (e.g. neurosurgery in
            Brisbane) once real, verified listings exist.
          </p>
          <h2 style={{ marginTop: "var(--s6)" }}>Pre-launch compliance checkpoints</h2>
          <p className="small muted">Design and governance checkpoints — not legal advice.</p>
          <ol>
            <li>
              AHPRA / National Law advertising review of all surgeon-facing and profile content (no testimonials, no unsubstantiated claims)
            </li>
            <li>Australian Consumer Law review of sponsored-placement labelling and ranking disclosure</li>
            <li>Privacy Act / APPs assessment: privacy impact assessment, consent flows, retention, breach response</li>
            <li>Referral and inducement rules reviewed before any monetisation linked to referrals</li>
            <li>Security review and penetration test before authentication, referrals or payments go live</li>
            <li>Clinical governance sign-off for patient guides and the referral workflow</li>
            <li>WCAG 2.2 AA audit: contrast, keyboard, screen reader, focus, touch targets</li>
            <li>Analytics audit confirming no health information reaches third parties</li>
            <li>Jurisdiction-specific review before any international expansion</li>
          </ol>
        </div>
      </section>
    </section>
  );
}
