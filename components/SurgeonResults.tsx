"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { LANGS, SURGEONS, initials, surgeonPath } from "@/lib/site";
import { bucket, track } from "@/lib/analytics";
import type { Surgeon } from "@/lib/types";

type Crit = { label: string; test: (s: Surgeon) => boolean };
type Match = { met: string[]; missed: string[]; total: number };

/* Match criteria: factual attributes only. Never ratings, reviews, outcomes or paid status. */
function buildCriteria(st: { specialty: string; location: string; q: string; modes: string[]; langs: string[]; verified: boolean }): Crit[] {
  const c: Crit[] = [];
  if (st.specialty) c.push({ label: st.specialty, test: (s) => s.spec === st.specialty });
  if (st.location) c.push({ label: st.location, test: (s) => s.loc === st.location });
  if (st.q) c.push({ label: `“${st.q}”`, test: (s) => { const hay = (s.spec + " " + s.title + " " + s.scope.join(" ")).toLowerCase(); return st.q.toLowerCase().split(/\s+/).every((w) => hay.includes(w)); } });
  st.modes.forEach((m) => c.push({ label: m, test: (s) => s.modes.includes(m) }));
  if (st.langs.length) c.push({ label: "Speaks " + st.langs.join(" or "), test: (s) => st.langs.some((l) => s.langs.includes(l)) });
  if (st.verified) c.push({ label: "Registration verified", test: (s) => s.verified });
  return c;
}
function evaluate(s: Surgeon, crit: Crit[]): Match {
  const met: string[] = [], missed: string[] = [];
  crit.forEach((c) => (c.test(s) ? met : missed).push(c.label));
  return { met, missed, total: crit.length };
}

function MatchBlock({ m }: { m: Match | null }) {
  if (!m || !m.total) return null;
  const full = !m.missed.length;
  const li = (ok: boolean, l: string) => (
    <li key={(ok ? "y" : "n") + l} className={ok ? "m-yes" : "m-no"}><span aria-hidden="true">{ok ? "✓" : "✕"}</span><span className="sr-only">{ok ? "Matches:" : "Does not match:"}</span> {l}</li>
  );
  return (
    <div className={"match " + (full ? "match--full" : "match--partial")}>
      <strong>{full ? "Matches your search" : `Matches ${m.met.length} of ${m.total} criteria`}</strong>
      <ul>{m.met.map((l) => li(true, l))}{m.missed.map((l) => li(false, l))}</ul>
    </div>
  );
}

function ResultCard({ s, m, sponsoredSlot }: { s: Surgeon; m: Match | null; sponsoredSlot: boolean }) {
  const href = surgeonPath(s);
  return (
    <article className={"result" + (sponsoredSlot ? " result--sponsored" : "")}>
      <div className="avatar" aria-hidden="true">{initials(s.name)}</div>
      <div>
        <div className="tags" style={{ marginBottom: "6px" }}>
          {sponsoredSlot && <span className="tag tag--sponsored">Sponsored</span>}
          {s.verified ? <span className="tag tag--verified">✓ Registration verified {s.checked}</span> : <span className="tag tag--unverified">Registration not yet verified</span>}
          <span className="tag tag--sample">Sample</span>
        </div>
        {sponsoredSlot ? <p className="small muted" style={{ margin: "0 0 6px" }}>Paid placement shown because it fits your search. Sponsored listings are never highlighted as matches.</p> : <MatchBlock m={m} />}
        <h3><Link href={href}>{s.name}</Link></h3>
        <div style={{ fontWeight: 600, color: "var(--sf-ink)" }}>{s.title}</div>
        <div className="result__meta"><span>📍 {s.loc}</span><span>{s.modes.join(" · ")}</span><span>Languages: {s.langs.join(", ")}</span></div>
        <p className="small" style={{ margin: 0 }}>Areas of practice: {s.scope.join(", ")}</p>
      </div>
      <div className="result__actions">
        <Link className="btn btn--primary btn--sm" href={href} onClick={() => track("practice_contact_click", { profile_id: s.id, channel: "form" })}>Contact practice</Link>
        <Link className="btn btn--ghost btn--sm" href={href}>View profile</Link>
      </div>
    </article>
  );
}

type Params = { get(name: string): string | null };
const EMPTY: Params = { get: () => null };

/** Static HTML renders the unfiltered list; the browser then applies any ?specialty=&location=&q= from the URL. */
export default function SurgeonResults() {
  return <Suspense fallback={<Results params={EMPTY} />}><WithParams /></Suspense>;
}

function WithParams() {
  return <Results params={useSearchParams()} />;
}

function Results({ params }: { params: Params }) {
  const router = useRouter();
  const specialty = params.get("specialty") || "";
  const location = params.get("location") || "";
  const q = params.get("q") || "";
  const [modes, setModes] = useState<string[]>([]);
  const [langs, setLangs] = useState<string[]>([]);
  const [verified, setVerified] = useState(false);
  const [sort, setSort] = useState("relevance");

  const crit = useMemo(() => buildCriteria({ specialty, location, q, modes, langs, verified }), [specialty, location, q, modes, langs, verified]);

  function toggle(list: string[], set: (v: string[]) => void, v: string, on: boolean, filterType: string) {
    const next = on ? [...list, v] : list.filter((x) => x !== v);
    set(next);
    const after = buildCriteria({ specialty, location, q, modes: filterType === "mode" ? next : modes, langs: filterType === "lang" ? next : langs, verified });
    track("search_filter_apply", { filter_type: filterType, result_count_bucket: bucket(SURGEONS.filter((s) => evaluate(s, after).missed.length === 0).length) });
  }
  function resetAll() {
    setModes([]); setLangs([]); setVerified(false);
    if (specialty || location || q) router.push("/find-a-surgeon/", { scroll: false });
  }

  const byName = (a: { s: Surgeon }, b: { s: Surgeon }) => a.s.name.localeCompare(b.s.name);
  const scored = SURGEONS.map((s) => ({ s, m: evaluate(s, crit) }));

  let count: string;
  let body: React.ReactNode;
  if (!crit.length) {
    const all = scored.slice();
    if (sort === "name") all.sort(byName);
    count = `${all.length} sample profiles — add a specialty, location or filter to see matches`;
    body = all.map((x) => <ResultCard key={x.s.id} s={x.s} m={null} sponsoredSlot={false} />);
  } else {
    const full = scored.filter((x) => !x.m.missed.length);
    const partial = scored.filter((x) => x.m.met.length && x.m.missed.length).sort((a, b) => b.m.met.length - a.m.met.length || byName(a, b));
    const sponsored = full.filter((x) => x.s.sponsored).slice(0, 1);
    const organic = full.filter((x) => !sponsored.includes(x));
    if (sort === "name") organic.sort(byName);
    count = full.length || partial.length ? `${full.length} full ${full.length === 1 ? "match" : "matches"} · ${partial.length} partial` : "No profiles match your search";
    if (!full.length && !partial.length) {
      body = (
        <div className="empty"><h3>No matching surgeons</h3><p>Try a different location, remove some filters, or search a broader specialty.</p>
          <button className="btn btn--navy" type="button" onClick={resetAll}>Clear search and filters</button></div>
      );
    } else {
      body = (
        <>
          {sponsored.length > 0 && (<><ResultCard s={sponsored[0].s} m={null} sponsoredSlot /><p className="small muted" style={{ margin: "-4px 0 var(--s2)" }}>Above: paid placement. Results below are ordered by match only.</p></>)}
          {organic.length > 0 ? (
            <><h2 className="results-group">Matches your search <span className="muted small">({organic.length})</span></h2>{organic.map((x) => <ResultCard key={x.s.id} s={x.s} m={x.m} sponsoredSlot={false} />)}</>
          ) : !sponsored.length ? (
            <div className="notice notice--info" style={{ marginBottom: "var(--s3)" }}><p style={{ margin: 0 }}>No profile meets every criterion. The closest partial matches are below — each card shows what&apos;s missing.</p></div>
          ) : null}
          {partial.length > 0 && (
            <><h2 className="results-group">Partial matches <span className="muted small">({partial.length})</span></h2><p className="small muted" style={{ marginTop: "-6px" }}>Ordered by number of criteria met, then name. Missing criteria are shown on each card.</p>{partial.map((x) => <ResultCard key={x.s.id} s={x.s} m={x.m} sponsoredSlot={false} />)}</>
          )}
        </>
      );
    }
  }

  return (
    <div className="results-layout">
      <aside className="filters" aria-label="Filters">
        <h2 style={{ fontSize: "19px" }}>Filters</h2>
        <fieldset><legend className="legend">Consultation options</legend>
          {["In person", "Telehealth"].map((m) => (
            <label className="check" key={m}><input type="checkbox" name="mode" value={m} checked={modes.includes(m)} onChange={(e) => toggle(modes, setModes, m, e.target.checked, "mode")} /> {m}</label>
          ))}
        </fieldset>
        <fieldset><legend className="legend">Languages spoken <span className="muted small">(where verified)</span></legend>
          <div>{LANGS.map((l) => (
            <label className="check" key={l}><input type="checkbox" name="lang" value={l} checked={langs.includes(l)} onChange={(e) => toggle(langs, setLangs, l, e.target.checked, "lang")} /> {l}</label>
          ))}</div>
        </fieldset>
        <fieldset><legend className="legend">Listing status</legend>
          <label className="check"><input type="checkbox" name="verified" value="1" checked={verified} onChange={(e) => { setVerified(e.target.checked); track("search_filter_apply", { filter_type: "verified" }); }} /> Registration verified</label>
        </fieldset>
        <button className="btn btn--ghost btn--sm" type="button" style={{ width: "100%" }} onClick={resetAll}>Reset all filters</button>
      </aside>
      <div>
        <div className="results-toolbar">
          <p aria-live="polite" style={{ margin: 0, fontWeight: 600, color: "var(--sf-ink)" }}>{count}</p>
          <div className="field" style={{ flexDirection: "row", alignItems: "center", gap: "10px" }}>
            <label htmlFor="sortBy" style={{ whiteSpace: "nowrap" }}>Sort by</label>
            <select id="sortBy" style={{ width: "auto" }} value={sort} onChange={(e) => setSort(e.target.value)}><option value="relevance">Relevance</option><option value="name">Name (A–Z)</option></select>
          </div>
        </div>
        <details className="disclose" style={{ marginBottom: "var(--s3)" }}><summary>How results are ordered</summary>
          <p>Profiles that meet every criterion you chose are highlighted as <strong>Matches your search</strong>, with the reasons listed. Profiles that meet some criteria appear under <strong>Partial matches</strong>, ordered by how many they meet, with the missing ones shown. Matching uses factual details only (specialty, procedures, location, consultation options, languages and verification status), never reviews, outcomes or payment. Up to one <strong>Sponsored</strong> listing may appear at the top; it is a paid placement, is always labelled, and must still match your search. Payment does not affect organic ordering and is not an indication of clinical quality. <Link href="/listing-policy/">Listing policy</Link></p>
        </details>
        <div>{body}</div>
        <div className="notice notice--warn small" style={{ marginTop: "var(--s3)" }}><svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><use href="#i-info" /></svg><p style={{ margin: 0 }}><strong>Prototype data.</strong> These are fictional sample profiles used to demonstrate the layout. A live build requires a verified practitioner data source (see build notes).</p></div>
      </div>
    </div>
  );
}
