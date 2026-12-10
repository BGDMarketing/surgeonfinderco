// Converted from the original prototype markup.
import Link from "next/link";

export default function ForPatientsView() {
  return (
    <section aria-labelledby="pt-h">
      <div className="page-hero">
        <div className="container">
          <span className="eyebrow">For patients</span>
          <h1 id="pt-h">Find surgical expertise with confidence.</h1>
          <p className="lead">
            Clear information about surgical specialties, what to look for in a surgeon, and how to contact a practice — in plain English.
          </p>
          <div className="btn-row">
            <Link href="/find-a-surgeon/" className="btn btn--primary">
              Find a Surgeon
            </Link>
            <Link href="/resources/" className="btn btn--ghost">
              Read patient guides
            </Link>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Before you search</h2>
          </div>
          <div className="grid grid--3">
            <div className="card">
              <div className="icon">
                <svg>
                  <use href="#i-user"></use>
                </svg>
              </div>
              <h3>Talk to your GP</h3>
              <p>
                In Australia, a GP referral is usually needed to see a specialist and claim Medicare rebates. Your GP can also suggest
                suitable specialists.
              </p>
            </div>
            <div className="card">
              <div className="icon">
                <svg>
                  <use href="#i-shield"></use>
                </svg>
              </div>
              <h3>Check registration</h3>
              <p>
                Every profile shows whether registration was verified, against which public register and when. You can also check the
                register yourself.
              </p>
            </div>
            <div className="card">
              <div className="icon">
                <svg>
                  <use href="#i-book"></use>
                </svg>
              </div>
              <h3>Prepare questions</h3>
              <p>Ask about experience with your procedure, alternatives, risks, recovery and costs. Our guides include question lists.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section section--ice">
        <div className="container narrow">
          <h2>What SurgeonFinder is — and isn't</h2>
          <ul className="checklist">
            <li>A way to discover surgeons and practices and understand the information they've provided</li>
            <li>Not a recommendation engine — we don't rank surgeons by clinical quality</li>
            <li>Not a booking service — practices confirm appointments directly with you</li>
            <li>Not medical advice or an emergency service</li>
          </ul>
        </div>
      </section>
    </section>
  );
}
