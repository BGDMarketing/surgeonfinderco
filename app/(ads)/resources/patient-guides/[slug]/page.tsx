import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { GUIDES, GUIDE_REFS, getGuide, guideCard } from "@/lib/content";
import { SITE_NAME, SITE_URL, guidePath, searchPath } from "@/lib/site";
import { GuideCard } from "@/components/Cards";
import { ChecklistSignup, CityLeadBlock, cityTopicFor } from "@/components/LeadBlocks";
import { hubForGuide, hubPathTopic } from "@/lib/hubs-data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return {
    title: g.title,
    description: g.sum,
    alternates: { canonical: guidePath(g.slug) },
    openGraph: { type: "article", title: g.title, description: g.sum, url: guidePath(g.slug) },
  };
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();

  const refs = g.refs || [];
  const hasRefs = refs.length > 0;
  // Replace [source_key] markers with numbered superscript links to the source list.
  const cite = (html: string) => html.replace(/ ?\[([a-z_]+)\]/g, (_m, k: string) => {
    const n = refs.indexOf(k) + 1;
    return n ? `<sup><a href="#gd-src-${n}" class="cite" aria-label="Source ${n}">[${n}]</a></sup>` : "";
  });
  const sections = g.s.map(([h, html]) => `<h2>${esc(h)}</h2>${cite(html)}`);
  const bodyFirst = sections.slice(0, 1).join("");
  const bodyRest = sections.slice(1).join("");
  const hub = hubForGuide(g.slug);
  const topic = cityTopicFor(hub);
  const related = GUIDES.filter((x) => x.cat === g.cat && x.slug !== g.slug).slice(0, 3);

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
      { "@type": "ListItem", position: 2, name: "Resources", item: SITE_URL + "/resources/" },
      ...(hub ? [{ "@type": "ListItem", position: 3, name: hub.h1, item: SITE_URL + hubPathTopic(hub.slug) }] : []),
      { "@type": "ListItem", position: hub ? 4 : 3, name: g.title, item: SITE_URL + guidePath(g.slug) },
    ],
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    audience: { "@type": "PeopleAudience", audienceType: "Patient" },
    inLanguage: "en-AU",
    about: { "@type": "MedicalCondition", name: g.kw || g.title },
    headline: g.title,
    description: g.sum,
    dateModified: g.updated ? "2026-12-15" : "2026-11-16",
    author: { "@type": "Organization", name: "SurgeonFinder editorial team" },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    mainEntityOfPage: SITE_URL + guidePath(g.slug),
    ...(hasRefs ? { citation: refs.filter((k) => GUIDE_REFS[k]).map((k) => ({ "@type": "CreativeWork", name: GUIDE_REFS[k].t, url: GUIDE_REFS[k].u })) } : {}),
  };

  return (
    <section aria-labelledby="gd-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <article className="article">
        <nav className="breadcrumb" aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li><li><Link href="/resources/">Resources</Link></li>{hub ? <li><Link href={hubPathTopic(hub.slug)}>{hub.h1}</Link></li> : <li>{g.cat}</li>}</ol></nav>
        <div className="tags" style={{ marginBottom: "12px" }}>
          <span className="tag">Patient guide · {g.cat}</span>
          {hasRefs ? <span className="tag">{refs.length} cited sources</span> : <span className="tag tag--sample">Draft — sources being added</span>}
        </div>
        <h1 id="gd-title" style={{ fontSize: "clamp(30px,4vw,44px)" }}>{g.title}</h1>
        <div className="byline">
          <span>Written by <strong>SurgeonFinder editorial team</strong></span>
          <span>{hasRefs ? `Sources checked ${g.updated || "16 Nov 2026"} · Clinical review pending` : "Clinical review pending"}</span>
          <span>Updated {g.updated || "16 Nov 2026"}</span>
          <span>{g.mins} min read</span>
        </div>
        <div className="notice notice--info" role="note" style={{ marginBottom: "var(--s3)" }}><svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><use href="#i-info" /></svg><p style={{ margin: 0 }}><strong>General information only.</strong> This article isn&apos;t medical advice. Please talk to your doctor or surgeon about your own situation before making any decisions about your health or treatment.</p></div>
        <p className="lead">{g.sum}</p>
        {g.urgent && (
          <div className="notice notice--warn" style={{ marginBottom: "var(--s3)" }} role="note"><svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><use href="#i-info" /></svg><p style={{ margin: 0 }}><strong>Get help quickly:</strong> {g.urgent}</p></div>
        )}
        <div dangerouslySetInnerHTML={{ __html: bodyFirst }} />
        <CityLeadBlock hub={hub} compact />
        <div dangerouslySetInnerHTML={{ __html: bodyRest }} />
        <div className="box" style={{ background: "var(--sf-ice)", borderColor: "#C4E3EF", marginTop: "var(--s4)" }}><h2 style={{ fontSize: "22px", marginTop: 0 }}>Questions to ask your doctor</h2><ul style={{ marginBottom: 0 }}>{g.q.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <aside className="disclaimer" aria-labelledby="gd-disc-h" style={{ marginTop: "var(--s4)" }}><h2 id="gd-disc-h">Medical disclaimer</h2>
          <ul>
            <li><strong>General information only.</strong> The content on this page is general health information. It is not medical advice and is not a substitute for a consultation, diagnosis or treatment from a qualified health professional.</li>
            <li><strong>Consult your doctor or surgeon.</strong> Everyone&apos;s situation is different. Always talk to your GP, specialist or surgeon about your symptoms, test results and treatment options, and before starting, stopping or changing any treatment.</li>
            <li><strong>Sources.</strong> Facts on this page are drawn from the published sources listed below. Figures describe groups of people and can&apos;t predict what will happen to any individual.</li>
            <li><strong>No endorsement.</strong> SurgeonFinder.co doesn&apos;t recommend or endorse any particular practitioner, treatment or product.</li>
            <li><strong>Emergencies.</strong> If you have a medical emergency, call 000 in Australia (or your local emergency number) or go to your nearest emergency department.</li>
          </ul>
        </aside>
        <div className="box" style={{ marginTop: "var(--s4)", display: "flex", flexWrap: "wrap", gap: "var(--s2)", alignItems: "center", justifyContent: "space-between" }}><div><h2 style={{ fontSize: "20px", margin: "0 0 4px" }}>Looking for a {topic.label}?</h2><p className="small muted" style={{ margin: 0 }}>Search by location, consultation options and languages.{hub && <> Or read the full <Link href={hubPathTopic(hub.slug)}>{hub.h1} guide</Link>.</>}</p></div><Link className="btn btn--primary" href={searchPath({ specialty: topic.specialty })}>Find a Surgeon</Link></div>
        <ChecklistSignup topic={hub ? hub.h1 : g.cat} />
        <h2 style={{ fontSize: "22px" }}>Sources</h2>
        <div>
          {hasRefs ? (
            <ol className="refs">{refs.map((k, i) => <li key={k} id={`gd-src-${i + 1}`}><a href={GUIDE_REFS[k]?.u}>{GUIDE_REFS[k]?.t}</a></li>)}</ol>
          ) : <p className="small muted">References will be added during clinical review.</p>}
        </div>
        <h2 style={{ fontSize: "22px" }}>Related guides</h2>
        <div className="grid grid--3">{related.map((x) => <GuideCard key={x.slug} g={guideCard(x)} />)}</div>
        <p className="small muted" style={{ marginTop: "var(--s4)" }}>Found an error? <Link href="/contact/">Report a correction</Link> · <Link href="/editorial-policy/">Editorial policy</Link></p>
      </article>
    </section>
  );
}
