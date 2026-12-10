"use client";

import { useRef, useState } from "react";
import { ALL_GUIDE_CARDS, GUIDE_CATS } from "@/lib/content";
import { SURGEON_INSIGHTS } from "@/lib/site";
import { GuideCard } from "./Cards";

export default function ResourceTabs() {
  const [tab, setTab] = useState<"pat" | "sur">("pat");
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const refs = { pat: useRef<HTMLButtonElement>(null), sur: useRef<HTMLButtonElement>(null) };

  const select = (t: "pat" | "sur") => { setTab(t); refs[t].current?.focus(); };
  const onKey = (e: React.KeyboardEvent) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") select(tab === "pat" ? "sur" : "pat"); };

  const term = q.trim().toLowerCase();
  const list = ALL_GUIDE_CARDS.filter((g) => (cat === "All" || g.cat === cat) && (!term || (g.title + " " + g.sum + " " + g.cat).toLowerCase().includes(term)));

  return (
    <>
      <div className="tabs" role="tablist" aria-label="Audience">
        <button ref={refs.pat} role="tab" id="tab-pat" aria-selected={tab === "pat"} aria-controls="panel-pat" tabIndex={tab === "pat" ? 0 : -1} onClick={() => select("pat")} onKeyDown={onKey}>Patient guides</button>
        <button ref={refs.sur} role="tab" id="tab-sur" aria-selected={tab === "sur"} aria-controls="panel-sur" tabIndex={tab === "sur" ? 0 : -1} onClick={() => select("sur")} onKeyDown={onKey}>Surgeon insights</button>
      </div>
      <div role="tabpanel" id="panel-pat" aria-labelledby="tab-pat" hidden={tab !== "pat"}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--s2)", alignItems: "end", marginBottom: "var(--s3)" }}>
          <div className="field" style={{ flex: "1 1 260px" }}>
            <label htmlFor="guideQ">Search patient guides</label>
            <input id="guideQ" type="search" placeholder="e.g. ACL, rotator cuff, recovery" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
        </div>
        <div className="chip-list" role="group" aria-label="Filter by topic" style={{ marginBottom: "var(--s3)" }}>
          {GUIDE_CATS.map((c) => <button key={c} type="button" className="chip" aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <p className="small muted" aria-live="polite">{list.length} {list.length === 1 ? "guide" : "guides"}</p>
        <div className="grid grid--3">
          {list.length ? list.map((g) => <GuideCard key={g.href} g={g} />) : <div className="empty" style={{ gridColumn: "1/-1" }}><h3>No guides found</h3><p>Try another word or topic.</p></div>}
        </div>
      </div>
      <div role="tabpanel" id="panel-sur" aria-labelledby="tab-sur" hidden={tab !== "sur"}>
        <div className="grid grid--3">
          {SURGEON_INSIGHTS.map((g) => (
            <article className="card" key={g.title}>
              <div className="tags"><span className="tag">{g.tag}</span><span className="tag tag--sample">Sample</span></div>
              <h3 style={{ fontSize: "20px" }}>{g.title}</h3>
              <p className="small">{g.text}</p>
              <p className="small muted" style={{ margin: 0 }}>{g.meta}</p>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
