// Converted from the original prototype markup.
import Link from "next/link";
import PartnerCards from "@/components/PartnerCards";
import { EDU_CARDS } from "@/lib/site";

export default function EducationView() {
  return (
    <section aria-labelledby="ed-h">
      <div className="page-hero">
        <div className="container">
          <span className="eyebrow">Learn &amp; Train</span>
          <h1 id="ed-h">CPD, courses and conferences</h1>
          <p className="lead">Professional development opportunities for surgeons and surgical teams, from accredited providers.</p>
        </div>
      </div>
      <section className="section" style={{ paddingTop: "var(--s4)" }}>
        <div className="container">
          <ul className="chip-list" style={{ marginBottom: "var(--s4)" }} aria-label="Categories">
            <li>
              <Link href="/education/" className="chip">
                Courses
              </Link>
            </li>
            <li>
              <Link href="/education/" className="chip">
                CPD activities
              </Link>
            </li>
            <li>
              <Link href="/education/" className="chip">
                Conferences
              </Link>
            </li>
            <li>
              <Link href="/education/" className="chip">
                Workshops
              </Link>
            </li>
          </ul>
          <div className="grid grid--3" id="eduCards">
            <PartnerCards items={EDU_CARDS} />
          </div>
          <p className="small muted" style={{ marginTop: "var(--s3)" }}>
            Listings are provided by education partners. Where a provider pays for listing or we earn a referral fee, it's disclosed on the
            card. CPD accreditation is confirmed by the provider — check with your college.
          </p>
        </div>
      </section>
    </section>
  );
}
