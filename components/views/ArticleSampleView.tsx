// Converted from the original prototype markup.
import Link from "next/link";

export default function ArticleSampleView() {
  return (
    <section aria-labelledby="ar-h">
      <article className="article">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/resources/">Resources</Link>
            </li>
            <li>Patient guides</li>
          </ol>
        </nav>
        <div className="tags" style={{ marginBottom: "12px" }}>
          <span className="tag">Patient guide</span>
          <span className="tag tag--sample">Sample content</span>
        </div>
        <h1 id="ar-h" style={{ fontSize: "clamp(30px,4vw,44px)" }}>
          How to choose a surgeon: questions to ask
        </h1>
        <div className="byline">
          <span>
            Written by <strong>Sample Author</strong>, health writer
          </span>
          <span>
            Medically reviewed by <strong>Sample Reviewer</strong>, FRACS (placeholder)
          </span>
          <span>Published 1 Nov 2026 · Updated 12 Nov 2026</span>
        </div>
        <p className="lead">
          Choosing a surgeon is a personal decision. This guide explains what information to look for and which questions can help you
          decide — it isn't a substitute for advice from your GP or specialist.
        </p>
        <h2>Start with your GP</h2>
        <p>
          Your GP knows your health history and can recommend specialists suited to your situation. In Australia, you generally need a
          referral to see a specialist and receive Medicare rebates.
        </p>
        <h2>Check registration</h2>
        <p>
          All surgeons practising in Australia must be registered. A <em>specialist registration</em> means the practitioner has met the
          requirements to be recognised in a particular specialty. You can check any practitioner on the public national register.
        </p>
        <h2>Questions to ask at your consultation</h2>
        <ul>
          <li>How often do you perform this procedure?</li>
          <li>What are the alternatives, including non-surgical options?</li>
          <li>What are the main risks, and how are they managed?</li>
          <li>What does recovery usually involve, and how long does it take?</li>
          <li>What are the expected costs, and what might I pay out of pocket?</li>
        </ul>
        <div className="notice notice--info">
          <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <use href="#i-info"></use>
          </svg>
          <p style={{ margin: "0" }}>
            This information is general and does not replace medical advice. If you have symptoms that worry you, talk to your doctor. In an
            emergency, call 000.
          </p>
        </div>
        <h2>Sources</h2>
        <ol className="refs">
          <li>[Placeholder] National practitioner register — public search guidance.</li>
          <li>[Placeholder] Specialist college patient information.</li>
          <li>[Placeholder] Government health information service.</li>
        </ol>
        <p className="small muted">
          Found an error? <Link href="/contact/">Report a correction</Link> · <Link href="/editorial-policy/">Editorial policy</Link>
        </p>
      </article>
    </section>
  );
}
