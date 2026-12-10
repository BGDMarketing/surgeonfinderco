// Converted from the original prototype markup.
import Link from "next/link";
import ResourceTabs from "@/components/ResourceTabs";

export default function ResourcesView() {
  return (
    <section aria-labelledby="rs-h">
      <div className="page-hero">
        <div className="container">
          <span className="eyebrow">Resource hub</span>
          <h1 id="rs-h">Guides and insights</h1>
          <p className="lead">
            Plain-English patient guides, and professional editorial for surgeons — kept separate so each audience finds what's meant for
            them.
          </p>
          <Link href="/stats/" className="btn btn--navy">
            Explore the surgical stats hubs
          </Link>
        </div>
      </div>
      <section className="section" style={{ paddingTop: "var(--s4)" }}>
        <div className="container">
          <ResourceTabs />
        </div>
      </section>
    </section>
  );
}
