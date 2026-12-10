// Converted from the original prototype markup.
import PartnerCards from "@/components/PartnerCards";
import { PRODUCT_CARDS, SOLUTION_CARDS } from "@/lib/site";

export default function ProductsView() {
  return (
    <section aria-labelledby="pr-h">
      <div className="page-hero">
        <div className="container">
          <p className="ad-label">Commercial section · Supplier listings</p>
          <h1 id="pr-h">Products &amp; Solutions</h1>
          <p className="lead">
            Surgical technology, equipment, services and practice resources from listed suppliers. For healthcare professionals.
          </p>
        </div>
      </div>
      <section className="section" style={{ paddingTop: "var(--s4)" }}>
        <div className="container">
          <div className="notice notice--info" style={{ marginBottom: "var(--s4)" }}>
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <use href="#i-info"></use>
            </svg>
            <p style={{ margin: "0" }}>
              Suppliers pay to list here. SurgeonFinder does not test or endorse products. Product information is supplied by the vendor.
            </p>
          </div>
          <h2 style={{ fontSize: "24px" }}>Surgical equipment</h2>
          <div className="grid grid--3" style={{ marginBottom: "var(--s6)" }} id="prodCards">
            <PartnerCards items={PRODUCT_CARDS} />
          </div>
          <h2 style={{ fontSize: "24px" }}>Practice solutions</h2>
          <div className="grid grid--3" id="solCards">
            <PartnerCards items={SOLUTION_CARDS} />
          </div>
        </div>
      </section>
    </section>
  );
}
