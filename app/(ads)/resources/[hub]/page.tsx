import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { GUIDES, getGuide, guideCard } from "@/lib/content";
import { TOPIC_HUBS, getTopicHub, hubPathTopic } from "@/lib/hubs-data";
import { SITE_NAME, SITE_URL, guidePath } from "@/lib/site";
import { GuideCard } from "@/components/Cards";
import { ChecklistSignup, CityLeadBlock } from "@/components/LeadBlocks";

type Props = { params: Promise<{ hub: string }> };
export function generateStaticParams() { return TOPIC_HUBS.map((h) => ({ hub: h.slug })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const h = getTopicHub((await params).hub);
  if (!h) return {};
  return { title: h.title, description: h.description, alternates: { canonical: hubPathTopic(h.slug) }, openGraph: { title: h.title, description: h.description, url: hubPathTopic(h.slug) } };
}

export default async function HubPage({ params }: Props) {
  const h = getTopicHub((await params).hub);
  if (!h) notFound();
  const all = [...new Set(h.groups.flatMap((g) => g.slugs))].filter((s) => getGuide(s));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: h.title, description: h.description, inLanguage: "en-AU",
    url: SITE_URL + hubPathTopic(h.slug),
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    hasPart: all.map((s) => ({ "@type": "MedicalWebPage", name: getGuide(s)!.title, url: SITE_URL + guidePath(s) })),
  };
  return (
    <section aria-labelledby="hub-h">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li><li><Link href="/resources/">Resources</Link></li><li aria-current="page">{h.h1}</li></ol></nav>
          <span className="eyebrow">Patient guide hub</span>
          <h1 id="hub-h">{h.h1}</h1>
          <p className="lead">{h.intro}</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="box" aria-labelledby="kf-h">
            <h2 id="kf-h" style={{ fontSize: "22px", marginTop: 0 }}>Key facts</h2>
            <dl className="dl">{h.keyFacts.map(([k, v]) => <div key={k} style={{ display: "contents" }}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <p className="small muted" style={{ marginBottom: 0 }}>Figures and sources are in each guide below. General information only — not medical advice.</p>
          </div>
          {h.groups.map((g) => {
            const items = g.slugs.map((s) => GUIDES.find((x) => x.slug === s)).filter(Boolean) as typeof GUIDES;
            if (!items.length) return null;
            return (
              <div key={g.title} style={{ marginTop: "var(--s4)" }}>
                <h2>{g.title}</h2>
                <div className="grid grid--3">{items.map((x) => <GuideCard key={x.slug} g={guideCard(x)} />)}</div>
              </div>
            );
          })}
          <CityLeadBlock hub={h} />
          {h.related.length > 0 && (
            <p className="small">Related guides: {h.related.map((r, i) => { const rh = getTopicHub(r); return rh ? <span key={r}>{i > 0 && " · "}<Link href={hubPathTopic(r)}>{rh.h1}</Link></span> : null; })}</p>
          )}
          <ChecklistSignup topic={h.h1} />
          <aside className="disclaimer" style={{ marginTop: "var(--s4)" }}><h2>Medical disclaimer</h2><p>This page is general health information, not medical advice. Talk to your GP or surgeon about your own situation. In an emergency, call 000.</p></aside>
        </div>
      </section>
    </section>
  );
}
