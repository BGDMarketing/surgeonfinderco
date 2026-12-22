import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { GUIDES, guideCard } from "@/lib/content";
import { CITIES, CITY_PAGES_INDEXABLE, CITY_TOPICS, cityPath, getTopicHub, hubPathTopic } from "@/lib/hubs-data";
import { REFERRAL_PARTNERS, referralPartnerPath } from "@/lib/referral-network";
import { SURGEONS, searchPath, surgeonPath } from "@/lib/site";
import { GuideCard } from "@/components/Cards";
import { ChecklistSignup } from "@/components/LeadBlocks";

type Props = { params: Promise<{ topic: string; city: string }> };
export function generateStaticParams() { return CITY_TOPICS.flatMap((t) => CITIES.map((c) => ({ topic: t.slug, city: c.slug }))); }
export const dynamicParams = false;

const find = async (params: Props["params"]) => {
  const p = await params;
  return { t: CITY_TOPICS.find((x) => x.slug === p.topic), c: CITIES.find((x) => x.slug === p.city) };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { t, c } = await find(params);
  if (!t || !c) return {};
  const title = `${t.plural} in ${c.name}, ${c.state}`;
  return {
    title, description: `Find a ${t.label} in ${c.name}: compare surgeons, understand public vs private costs in ${c.stateName}, referrals and workers' compensation.`,
    alternates: { canonical: cityPath(t.slug, c.slug) },
    robots: CITY_PAGES_INDEXABLE ? undefined : { index: false, follow: true },
  };
}

export default async function CityPage({ params }: Props) {
  const { t, c } = await find(params);
  if (!t || !c) notFound();
  const hub = getTopicHub(t.hub);
  const matchesScope = (scope: string[]) => !t.scopeWords.length || scope.some((s) => t.scopeWords.some((w) => s.toLowerCase().includes(w)));
  const listed = SURGEONS.filter((s) => s.spec === t.specialty && s.loc.startsWith(c.name) && matchesScope(s.scope));
  const partners = REFERRAL_PARTNERS.filter((p) => p.specialty === t.specialty && p.city === c.name && matchesScope(p.accepts));
  const guides = hub ? hub.groups.flatMap((g) => g.slugs).filter((s, i, a) => a.indexOf(s) === i).map((s) => GUIDES.find((x) => x.slug === s)).filter(Boolean).slice(0, 6) as typeof GUIDES : [];

  return (
    <section aria-labelledby="city-h">
      <div className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li><li><Link href="/find-a-surgeon/">Find a Surgeon</Link></li><li aria-current="page">{t.plural} in {c.name}</li></ol></nav>
          <h1 id="city-h">{t.plural} in {c.name}</h1>
          <p className="lead">How to find and choose a {t.label} in {c.name}, what it costs as a public or private patient in {c.stateName}, and what to bring to your first appointment.</p>
          <div className="btn-row"><Link className="btn btn--primary" href={searchPath({ specialty: t.specialty, location: `${c.name}, ${c.state}` })}>Search {t.plural.toLowerCase()} in {c.name}</Link></div>
        </div>
      </div>
      <section className="section"><div className="container">
        <h2>{t.plural} listed in {c.name}</h2>
        {listed.length + partners.length === 0 ? (
          <p>We&apos;re adding {t.label}s in {c.name} now. In the meantime, ask your GP for a referral, or <Link href={searchPath({ specialty: t.specialty })}>search all {t.specialty.toLowerCase()} listings</Link>.</p>
        ) : (
          <div className="grid grid--2">
            {partners.map((p) => (
              <article key={p.id} className="card"><div className="tags">{p.placeholder && <span className="tag tag--sample">Sample — fictional</span>}<span className="tag">Accepts referrals</span></div><h3><Link href={referralPartnerPath(p)}>{p.name}</Link></h3><p className="small">{p.title} · {p.city}</p><p className="small">{p.summary}</p></article>
            ))}
            {listed.map((s) => (
              <article key={s.id} className="card"><div className="tags"><span className="tag tag--sample">Sample — fictional</span></div><h3><Link href={surgeonPath(s)}>{s.name}</Link></h3><p className="small">{s.title} · {s.loc}</p><p className="small">{s.scope.join(" · ")}</p></article>
            ))}
          </div>
        )}

        <div className="grid grid--2" style={{ marginTop: "var(--s4)" }}>
          <div className="box">
            <h2 style={{ fontSize: "22px", marginTop: 0 }}>Public or private in {c.stateName}</h2>
            <p className="small">As a public patient in a public hospital, treatment is free under Medicare but you can&apos;t choose your surgeon and may wait for planned surgery. Compare median waits at {c.name} public hospitals on the <a href="https://www.aihw.gov.au/hospitals/dashboards/elective-surgery">AIHW elective surgery dashboard</a>.</p>
            <p className="small" style={{ marginBottom: 0 }}>As a private patient you choose your surgeon and hospital, and may pay a gap. See <Link href="/resources/patient-guides/surgery-gap-fees-explained/">gap fees explained</Link>.</p>
          </div>
          <div className="box">
            <h2 style={{ fontSize: "22px", marginTop: 0 }}>Referrals and work injuries</h2>
            <p className="small">You need a GP referral to claim Medicare rebates for a specialist. A GP referral usually lasts 12 months from your first appointment — see <Link href="/resources/patient-guides/do-i-need-a-referral-to-see-a-surgeon/">referral rules</Link>.</p>
            <p className="small" style={{ marginBottom: 0 }}>Injured at work in {c.stateName}? Surgery is usually approved by your insurer first under the <a href={c.wc.url}>{c.wc.name}</a> scheme.</p>
          </div>
        </div>

        {guides.length > 0 && <>
          <h2 style={{ marginTop: "var(--s4)" }}>Before you see a {t.label}</h2>
          <div className="grid grid--3">{guides.map((g) => <GuideCard key={g.slug} g={guideCard(g)} />)}</div>
          {hub && <p className="small"><Link href={hubPathTopic(hub.slug)}>All {hub.h1} guides →</Link></p>}
        </>}

        <div className="box" style={{ marginTop: "var(--s4)" }}>
          <h2 style={{ fontSize: "20px", marginTop: 0 }}>GPs and physios in {c.name}</h2>
          <p className="small">Send a referral notice to a surgeon in our <Link href="/referrals/network/">referral network</Link>.</p>
        </div>
        <ChecklistSignup topic={`${t.plural} — ${c.name}`} />
        <p className="small muted">Other cities: {CITIES.filter((x) => x.slug !== c.slug).map((x, i) => <span key={x.slug}>{i > 0 && " · "}<Link href={cityPath(t.slug, x.slug)}>{x.name}</Link></span>)}</p>
      </div></section>
    </section>
  );
}
