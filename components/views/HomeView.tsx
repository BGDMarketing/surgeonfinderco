// Converted from the original prototype markup.
import Link from "next/link";
import SearchForm from "@/components/SearchForm";
import { SpecialtyChips, LocationChips } from "@/components/Chips";

export default function HomeView() {
  return (
    <section aria-label="Home">
      <div className="hero">
        <div className="container hero__grid">
          <div>
            <span className="eyebrow">Surgical expertise, connected</span>
            <h1>Find the right surgeon. Connect with confidence.</h1>
            <p className="lead">
              Explore surgical specialists, useful information, professional referrals and resources in one connected platform.
            </p>
            <div className="btn-row">
              <Link href="/find-a-surgeon/" className="btn btn--primary">
                Find a Surgeon
              </Link>
              <Link href="/for-surgeons/" className="btn btn--ghost">
                For Surgeons
              </Link>
            </div>
            <SearchForm variant="home" />
            <p className="small muted" style={{ marginTop: "12px" }}>
              Not for emergencies. If you need urgent care, call 000 (Australia) or your local emergency number.
            </p>
          </div>
          <div
            className="hero__visual"
            role="img"
            aria-label="Illustration: a consultation between a specialist and a patient, connected by a pathway"
          >
            <svg viewBox="0 0 500 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#0B2545"></stop>
                  <stop offset="1" stopColor="#123A66"></stop>
                </linearGradient>
              </defs>
              <rect width="500" height="400" fill="url(#hg)"></rect>
              <g opacity=".18" stroke="#2EA8E0" strokeWidth="1">
                <path d="M0 80h500M0 160h500M0 240h500M0 320h500M100 0v400M200 0v400M300 0v400M400 0v400"></path>
              </g>
              <path
                d="M120 300 C120 200, 380 220, 380 110"
                fill="none"
                stroke="#00A8A8"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray="2 14"
              ></path>
              <g>
                <circle cx="120" cy="300" r="46" fill="#E8F5FA"></circle>
                <circle cx="120" cy="288" r="15" fill="#0B2545"></circle>
                <path d="M94 326c6-16 16-22 26-22s20 6 26 22" fill="#0B2545"></path>
              </g>
              <g>
                <circle cx="380" cy="110" r="46" fill="#E8F5FA"></circle>
                <circle cx="380" cy="98" r="15" fill="#0B2545"></circle>
                <path d="M354 136c6-16 16-22 26-22s20 6 26 22" fill="#00A8A8"></path>
                <path d="M372 120l8 10 8-10" fill="none" stroke="#fff" strokeWidth="2"></path>
              </g>
              <circle cx="250" cy="208" r="12" fill="#2EA8E0" stroke="#fff" strokeWidth="3"></circle>
              <g fontFamily="Open Sans,Arial" fontSize="14" fontWeight="600" fill="#fff">
                <text x="62" y="372">
                  Patient or referrer
                </text>
                <text x="330" y="186">
                  Specialist
                </text>
              </g>
              <rect x="300" y="250" width="170" height="74" rx="12" fill="#fff"></rect>
              <text x="316" y="278" fontFamily="Open Sans,Arial" fontSize="13" fontWeight="700" fill="#0B2545">
                Registration checked
              </text>
              <text x="316" y="300" fontFamily="Open Sans,Arial" fontSize="12" fill="#5A6C7F">
                Source and date shown
              </text>
              <circle cx="452" cy="273" r="8" fill="#157347"></circle>
              <path d="M448 273l3 3 5-6" stroke="#fff" strokeWidth="2" fill="none"></path>
            </svg>
            <span className="img-note">Placeholder illustration — replace with licensed photography</span>
          </div>
        </div>
      </div>
      <section className="section" aria-labelledby="paths-h">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">One platform, distinct pathways</span>
            <h2 id="paths-h">Where would you like to start?</h2>
          </div>
          <div className="grid grid--4">
            <Link href="/for-patients/" className="card" style={{ textDecoration: "none", color: "inherit" }}>
              <div className="icon">
                <svg>
                  <use href="#i-user"></use>
                </svg>
              </div>
              <h3>For Patients</h3>
              <p>Find surgical expertise with confidence, and learn what to expect from a consultation.</p>
              <span className="textlink">Patient pathway</span>
            </Link>
            <Link href="/for-surgeons/" className="card" style={{ textDecoration: "none", color: "inherit" }}>
              <div className="icon">
                <svg>
                  <use href="#i-scope"></use>
                </svg>
              </div>
              <h3>For Surgeons</h3>
              <p>Connect. Develop. Advance. Claim your profile and access education and practice resources.</p>
              <span className="textlink">Surgeon pathway</span>
            </Link>
            <Link href="/referrals/" className="card" style={{ textDecoration: "none", color: "inherit" }}>
              <div className="icon">
                <svg>
                  <use href="#i-link"></use>
                </svg>
              </div>
              <h3>For Referrers</h3>
              <p>Better connections for informed referrals — find suitable specialists and referral requirements.</p>
              <span className="textlink">Referrer pathway</span>
            </Link>
            <Link href="/lifestyle/" className="card" style={{ textDecoration: "none", color: "inherit" }}>
              <div className="icon">
                <svg>
                  <use href="#i-plane"></use>
                </svg>
              </div>
              <h3>Lifestyle &amp; Travel</h3>
              <p>Conferences, retreats and wellbeing opportunities for the surgical community.</p>
              <span className="textlink">Explore lifestyle</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="section section--ice" aria-labelledby="spec-h">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Specialty discovery</span>
            <h2 id="spec-h">Browse by specialty</h2>
            <p className="lead">
              Start with the area of surgery you're interested in. Each specialty page explains what the specialists do and what to ask at a
              consultation.
            </p>
          </div>
          <ul className="chip-list" id="specChips">
            <SpecialtyChips />
          </ul>
          <h3 style={{ marginTop: "var(--s5)", fontSize: "20px" }}>Browse by location</h3>
          <ul className="chip-list" id="locChips">
            <LocationChips />
          </ul>
        </div>
      </section>
      <section className="section" aria-labelledby="how-h">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How SurgeonFinder works</span>
            <h2 id="how-h">Discover. Evaluate. Contact or refer.</h2>
          </div>
          <div className="steps">
            <div className="step">
              <h3>Discover</h3>
              <p>
                Search by specialty, procedure and location. Filters cover factual details only — such as consultation options and
                languages.
              </p>
            </div>
            <div className="step">
              <h3>Evaluate</h3>
              <p>
                Review a profile's registration details, the source and date they were checked, practice locations and scope of practice.
              </p>
            </div>
            <div className="step">
              <h3>Contact or refer</h3>
              <p>Send an enquiry to the practice, or follow the referral pathway. The practice responds directly to you.</p>
            </div>
          </div>
          <div className="notice notice--info" style={{ marginTop: "var(--s4)" }}>
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <use href="#i-info"></use>
            </svg>
            <p style={{ margin: "0" }}>
              <strong>An enquiry is not a confirmed booking.</strong> The practice will contact you to discuss next steps, availability and
              fees. Most specialist consultations in Australia require a referral from your GP.
            </p>
          </div>
        </div>
      </section>
      <section className="section section--navy" aria-labelledby="trust-h">
        <div className="container split">
          <div>
            <span className="eyebrow" style={{ color: "#7FE0E0" }}>
              Trust and transparency
            </span>
            <h2 id="trust-h">How we keep listings honest</h2>
            <p>
              Being listed on SurgeonFinder is not an endorsement, and paying for visibility never changes a surgeon's clinical standing.
              Here's what we do instead.
            </p>
            <Link href="/listing-policy/" className="btn btn--onnavy">
              Read our listing policy
            </Link>
          </div>
          <ul className="checklist">
            <li>
              <span>
                <strong style={{ color: "#fff" }}>Registration checks where available.</strong> We show what was verified, against which
                public register, and when.
              </span>
            </li>
            <li>
              <span>
                <strong style={{ color: "#fff" }}>Clear listing standards.</strong> Profiles show factual information only — no superiority
                claims or unsupported ratings.
              </span>
            </li>
            <li>
              <span>
                <strong style={{ color: "#fff" }}>Sponsored means labelled.</strong> Paid placements are always marked and we explain how
                results are ordered.
              </span>
            </li>
            <li>
              <span>
                <strong style={{ color: "#fff" }}>Reviewed information.</strong> Patient guides are written in plain English and reviewed by
                qualified clinicians.
              </span>
            </li>
            <li>
              <span>
                <strong style={{ color: "#fff" }}>Easy corrections.</strong> Every profile and article has a way to report an error.
              </span>
            </li>
          </ul>
        </div>
      </section>
      <section className="section" aria-labelledby="net-h">
        <div className="container split">
          <div className="panel-illus" role="img" aria-label="Illustration of a surgeon profile dashboard">
            <svg viewBox="0 0 400 300" aria-hidden="true">
              <rect width="400" height="300" fill="#E8F5FA"></rect>
              <rect x="40" y="40" width="320" height="220" rx="14" fill="#fff" stroke="#D9E4EB"></rect>
              <rect x="40" y="40" width="320" height="40" rx="14" fill="#0B2545"></rect>
              <rect x="40" y="66" width="320" height="14" fill="#0B2545"></rect>
              <circle cx="66" cy="60" r="8" fill="#00A8A8"></circle>
              <rect x="84" y="55" width="90" height="10" rx="5" fill="#fff" opacity=".7"></rect>
              <circle cx="86" cy="124" r="24" fill="#E8F5FA"></circle>
              <rect x="124" y="110" width="120" height="12" rx="6" fill="#0B2545"></rect>
              <rect x="124" y="130" width="80" height="10" rx="5" fill="#D9E4EB"></rect>
              <rect x="262" y="112" width="74" height="24" rx="12" fill="#E3F4EA"></rect>
              <text x="273" y="128" fontSize="11" fontFamily="Open Sans,Arial" fontWeight="700" fill="#0F5132">
                Verified
              </text>
              <rect x="62" y="170" width="130" height="64" rx="10" fill="#F7FAFC" stroke="#D9E4EB"></rect>
              <rect x="74" y="184" width="60" height="8" rx="4" fill="#617386"></rect>
              <rect x="74" y="202" width="90" height="16" rx="4" fill="#00A8A8"></rect>
              <rect x="206" y="170" width="130" height="64" rx="10" fill="#F7FAFC" stroke="#D9E4EB"></rect>
              <rect x="218" y="184" width="70" height="8" rx="4" fill="#617386"></rect>
              <rect x="218" y="202" width="60" height="16" rx="4" fill="#2EA8E0"></rect>
            </svg>
          </div>
          <div>
            <span className="eyebrow">Professional network</span>
            <h2 id="net-h">A professional destination for surgeons</h2>
            <ul className="checklist">
              <li>Claim your free profile and keep practice details accurate</li>
              <li>Manage enquiries and referral information in one place</li>
              <li>Find CPD, courses and conferences</li>
              <li>Connect with surgical technology and practice service providers</li>
            </ul>
            <div className="btn-row">
              <Link href="/for-surgeons/" className="btn btn--navy">
                Claim your profile
              </Link>
              <Link href="/education/" className="btn btn--ghost">
                Browse education
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section section--surface" aria-labelledby="res-h">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Education &amp; resources</span>
            <h2 id="res-h">Guides for patients, insights for professionals</h2>
          </div>
          <div className="grid grid--4">
            <article className="card">
              <div className="tags">
                <span className="tag">Patient guide</span>
              </div>
              <h3 style={{ fontSize: "20px" }}>
                <Link href="/resources/patient-guides/how-to-choose-a-surgeon/">How to choose a surgeon: questions to ask</Link>
              </h3>
              <p className="small muted">Sample article · Reviewed by a qualified clinician</p>
            </article>
            <article className="card">
              <div className="tags">
                <span className="tag">Sports injuries</span>
              </div>
              <h3 style={{ fontSize: "20px" }}>
                <Link href="/resources/patient-guides/acl-tear-without-surgery/">Can an ACL tear heal without surgery?</Link>
              </h3>
              <p className="small muted">Patient guide · Draft</p>
            </article>
            <article className="card">
              <div className="tags">
                <span className="tag">Recovery &amp; aftercare</span>
              </div>
              <h3 style={{ fontSize: "20px" }}>
                <Link href="/resources/patient-guides/knee-replacement-recovery/">Knee replacement recovery timeline</Link>
              </h3>
              <p className="small muted">Patient guide · Draft</p>
            </article>
            <article className="card">
              <div className="tags">
                <span className="tag">Stats hub</span>
              </div>
              <h3 style={{ fontSize: "20px" }}>
                <Link href="/stats/">The numbers behind surgical care, by body region</Link>
              </h3>
              <p className="small muted">9 sourced stats hubs · Free to cite</p>
            </article>
            <article className="card" hidden>
              <div className="tags">
                <span className="tag">Surgeon insights</span>
              </div>
              <h3 style={{ fontSize: "20px" }}>
                <Link href="/resources/">Practice management: reducing enquiry response times</Link>
              </h3>
              <p className="small muted">Sample professional article</p>
            </article>
            <article className="card" hidden>
              <div className="tags">
                <span className="tag">CPD &amp; events</span>
              </div>
              <h3 style={{ fontSize: "20px" }}>
                <Link href="/education/">Planning your CPD year</Link>
              </h3>
              <p className="small muted">Sample · Courses, conferences, workshops</p>
            </article>
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="com-h">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Products &amp; lifestyle</span>
            <h2 id="com-h">For the surgical community</h2>
            <p className="muted">
              These sections include commercial partners. Partner content is always labelled and kept separate from patient information and
              editorial content.
            </p>
          </div>
          <div className="grid grid--2">
            <div className="card card--feature">
              <p className="ad-label">Commercial section</p>
              <div className="icon">
                <svg>
                  <use href="#i-box"></use>
                </svg>
              </div>
              <h3>Products &amp; Solutions</h3>
              <p>Surgical equipment, technology and practice-management services from listed suppliers.</p>
              <Link href="/products/" className="textlink">
                Explore products
              </Link>
            </div>
            <div className="card card--feature">
              <p className="ad-label">Commercial section</p>
              <div className="icon">
                <svg>
                  <use href="#i-plane"></use>
                </svg>
              </div>
              <h3>Lifestyle &amp; Wellbeing</h3>
              <p>Conference travel, retreats and wellbeing resources. Leisure content — not clinical advice.</p>
              <Link href="/lifestyle/" className="textlink">
                Explore lifestyle
              </Link>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
