// Converted from the original prototype markup.
import Link from "next/link";
import ResourceTabs from "@/components/ResourceTabs";
import { TOPIC_HUBS, hubPathTopic } from "@/lib/hubs-data";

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
          <h2>Start with a topic</h2>
          <div className="grid grid--2" style={{ marginBottom: "var(--s4)" }}>
            {TOPIC_HUBS.map((h) => (
              <article key={h.slug} className="card">
                <h3 style={{ marginTop: 0 }}><Link href={hubPathTopic(h.slug)}>{h.h1}</Link></h3>
                <p className="small" style={{ marginBottom: 0 }}>{h.description}</p>
              </article>
            ))}
          </div>
          <ResourceTabs />
        </div>
      </section>
    </section>
  );
}
