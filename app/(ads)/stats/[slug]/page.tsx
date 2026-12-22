import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { GUIDES, HUBS, SOURCES, getHub, guideCard } from "@/lib/content";
import { SITE_URL, hubPath } from "@/lib/site";
import { GuideCard } from "@/components/Cards";
import CopyButton from "@/components/CopyButton";
import StatsDisclaimer from "@/components/StatsDisclaimer";

type Props = { params: Promise<{ slug: string }> };
const PROD = SITE_URL + "/stats/";

export function generateStaticParams() {
  return HUBS.map((h) => ({ slug: h.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const h = getHub((await params).slug);
  if (!h) return {};
  return { title: `${h.title} (2026)`, description: h.intro, alternates: { canonical: hubPath(h.slug) } };
}

export default async function HubPage({ params }: Props) {
  const h = getHub((await params).slug);
  if (!h) notFound();

  // Number sources in order of first use on the page.
  const keys: string[] = [];
  const ref = (k: string) => { if (!keys.includes(k)) keys.push(k); return keys.indexOf(k) + 1; };
  const srcLink = (k: string) => SOURCES[k] ? <a href={SOURCES[k].u}>{SOURCES[k].t.split(".")[0]}</a> : null;

  const heroRef = ref(h.hero.src);
  const stats = h.stats.map((s) => ({ ...s, r: ref(s.src) }));
  const chart = h.chart ? { ...h.chart, r: ref(h.chart.src), max: Math.max(...h.chart.rows.map((r) => r[1])) } : null;
  const guides = (h.guides || []).map((s) => GUIDES.find((g) => g.slug === s)).filter((g): g is (typeof GUIDES)[number] => !!g);
  const url = `${PROD}${h.slug}/`;
  const citation = `SurgeonFinder.co. (2026, November 16). ${h.title}. ${url}`;
  const embed = `<p><strong>${h.hero.n}</strong> ${h.hero.t}. Source: <a href="${SOURCES[h.hero.src].u}">${SOURCES[h.hero.src].t.split(".")[0]}</a>, via <a href="${url}">SurgeonFinder.co ${h.region} statistics</a></p>`;

  return (
    <section aria-labelledby="sh-title">
      <div className="page-hero" style={{ paddingBottom: "var(--s4)" }}><div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li><li><Link href="/resources/">Resources</Link></li><li><Link href="/stats/">Stats hubs</Link></li><li aria-current="page">{h.region}</li></ol></nav>
        <span className="eyebrow">{h.region} · stats hub</span>
        <h1 id="sh-title" style={{ fontSize: "clamp(30px,4.4vw,48px)" }}>{h.title}</h1>
        <p className="lead">{h.intro}</p>
      </div></div>
      <div className="container" style={{ paddingBottom: "var(--s8)" }}>
        <figure className="stat-hero">
          <div className="stat-hero__n">{h.hero.n}</div>
          <figcaption><p className="stat-hero__t">{h.hero.t}</p><p className="small" style={{ margin: 0 }}>Source [{heroRef}]: {srcLink(h.hero.src)}</p></figcaption>
        </figure>
        <h2 style={{ fontSize: "24px", marginTop: "var(--s5)" }}>Key statistics</h2>
        <div className="grid grid--3">
          {stats.map((s, i) => (
            <div className="stat" key={i}>
              <div className="stat__n">{s.n}</div>
              <p className="stat__t">{s.t}</p>
              <div className="stat__src">Source [{s.r}]: {srcLink(s.src)}</div>
              <CopyButton className="stat__copy" label="Copy this stat" text={`${s.n} ${s.t} (Source: ${SOURCES[s.src].t}; via SurgeonFinder.co ${url})`} />
            </div>
          ))}
        </div>
        {chart && (
          <figure className="box" style={{ margin: "var(--s4) 0 0" }}>
            <figcaption><h2 style={{ fontSize: "20px", margin: "0 0 4px" }}>{chart.title}</h2></figcaption>
            <div className="bars" aria-hidden="true">
              {chart.rows.map(([l, v]) => (
                <div className="bar" key={l}><span>{l}</span><span className="bar__track"><span className="bar__fill" style={{ width: `${((v / chart.max) * 100).toFixed(1)}%`, display: "block" }} /></span><span className="bar__v">{chart.unit === "%" ? "+" : ""}{v.toLocaleString("en-AU")}{chart.unit}</span></div>
              ))}
            </div>
            <table className="sr-only"><caption>{chart.title}</caption><tbody>{chart.rows.map(([l, v]) => <tr key={l}><th scope="row">{l}</th><td>{v}{chart.unit}</td></tr>)}</tbody></table>
            <p className="small muted" style={{ margin: 0 }}>Source [{chart.r}]: {srcLink(chart.src)}{chart.note ? " · " + chart.note : ""}</p>
          </figure>
        )}
        <div className="box" style={{ background: "var(--sf-ice)", borderColor: "#C4E3EF", marginTop: "var(--s4)" }}><h2 style={{ fontSize: "20px", margin: "0 0 8px" }}>What this means</h2><p style={{ margin: 0 }}>{h.context}</p></div>
        {guides.length > 0 && (
          <div><h2 style={{ fontSize: "20px", marginTop: "var(--s4)" }}>Related patient guides</h2><div className="grid grid--3">{guides.map((g) => <GuideCard key={g.slug} g={guideCard(g)} />)}</div></div>
        )}
        <section className="box" aria-labelledby="use-h" style={{ marginTop: "var(--s4)" }}>
          <h2 id="use-h" style={{ fontSize: "20px", margin: "0 0 6px" }}>Use this data</h2>
          <p className="small muted">Journalists, educators and health writers are welcome to cite these statistics. Please link to this page and to the original source.</p>
          <div className="form-grid form-grid--2">
            <div className="field"><label htmlFor="sh-cite">Citation</label><textarea id="sh-cite" readOnly rows={3} value={citation} /><CopyButton label="Copy citation" text={citation} /></div>
            <div className="field"><label htmlFor="sh-embed">Embed the headline stat (HTML)</label><textarea id="sh-embed" readOnly rows={3} value={embed} /><CopyButton label="Copy embed code" text={embed} /></div>
          </div>
        </section>
        <section aria-labelledby="src-h" style={{ marginTop: "var(--s4)" }}><h2 id="src-h" style={{ fontSize: "20px" }}>Sources</h2>
          <ol className="refs">{keys.map((k) => <li key={k}><a href={SOURCES[k].u}>{SOURCES[k].t}</a></li>)}</ol>
          <p className="small muted">Figures are reported as published by each source. Studies use different definitions, populations and time periods, so numbers from different sources shouldn&apos;t be directly compared.</p>
        </section>
        <div style={{ marginTop: "var(--s4)" }}><StatsDisclaimer idSuffix="0" /></div>
        <div className="box" style={{ marginTop: "var(--s4)", display: "flex", flexWrap: "wrap", gap: "var(--s2)", alignItems: "center", justifyContent: "space-between" }}>
          <div><h2 style={{ fontSize: "20px", margin: "0 0 4px" }}>Explore other body regions</h2>
            <p className="small muted" style={{ margin: 0 }}>{HUBS.filter((x) => x.slug !== h.slug).map((x, i) => <span key={x.slug}>{i > 0 && " · "}<Link href={hubPath(x.slug)}>{x.region}</Link></span>)}</p></div>
          <Link className="btn btn--navy" href="/stats/">All stats hubs</Link>
        </div>
      </div>
    </section>
  );
}
