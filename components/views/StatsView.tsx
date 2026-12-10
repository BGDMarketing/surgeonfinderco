// Converted from the original prototype markup.
import HubCards from "@/components/HubCards";
import StatsDisclaimer from "@/components/StatsDisclaimer";

export default function StatsView() {
  return (
    <section aria-labelledby="st-h">
      <div className="page-hero page-hero--navy">
        <div className="container">
          <span className="eyebrow">Surgical statistics hubs</span>
          <h1 id="st-h">The numbers behind surgical care, by body region</h1>
          <p className="lead">
            Sourced, plain-English statistics on the injuries and conditions that most often lead people to a surgeon. Free to cite and
            share with a link back.
          </p>
          <p className="small" style={{ color: "#B9C8D8", margin: "0" }}>
            Every figure links to its original source · Sources checked 16 November 2026
          </p>
        </div>
      </div>
      <section className="section" style={{ paddingTop: "var(--s5)" }}>
        <div className="container">
          <div className="grid grid--3" id="hubCards">
            <HubCards />
          </div>
          <div className="sf-disclaimer-slot" style={{ marginTop: "var(--s6)" }}>
            <StatsDisclaimer idSuffix="0" />
          </div>
        </div>
      </section>
    </section>
  );
}
