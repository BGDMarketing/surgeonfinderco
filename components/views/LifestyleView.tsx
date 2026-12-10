// Converted from the original prototype markup.
import PartnerCards from "@/components/PartnerCards";
import { LIFESTYLE_CARDS } from "@/lib/site";

export default function LifestyleView() {
  return (
    <section aria-labelledby="ls-h">
      <div className="page-hero">
        <div className="container">
          <p className="ad-label">Commercial section · Travel &amp; wellbeing partners</p>
          <h1 id="ls-h">Lifestyle &amp; Wellbeing</h1>
          <p className="lead">Conference travel, retreats and wellbeing resources for surgeons and surgical teams.</p>
        </div>
      </div>
      <section className="section" style={{ paddingTop: "var(--s4)" }}>
        <div className="container">
          <div className="notice notice--warn" style={{ marginBottom: "var(--s4)" }}>
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <use href="#i-info"></use>
            </svg>
            <p style={{ margin: "0" }}>
              Lifestyle listings are leisure and professional travel content from partners. They are not medical or clinical advice, and are
              not offers of medical treatment abroad.
            </p>
          </div>
          <div className="grid grid--3" id="lifeCards">
            <PartnerCards items={LIFESTYLE_CARDS} />
          </div>
        </div>
      </section>
    </section>
  );
}
