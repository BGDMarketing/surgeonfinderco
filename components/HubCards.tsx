import Link from "next/link";
import { HUBS } from "@/lib/content";
import { hubPath } from "@/lib/site";

export default function HubCards() {
  return (
    <>
      {HUBS.map((h) => (
        <Link className="card hub-card" href={hubPath(h.slug)} key={h.slug}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span className="region-ico" aria-hidden="true"><svg><use href={`#r-${h.icon}`} /></svg></span>
            <h2 style={{ fontSize: "20px", margin: 0 }}>{h.region}</h2>
          </div>
          <div className="stat__n" style={{ marginTop: "8px" }}>{h.hero.n}</div>
          <p className="small" style={{ margin: 0 }}>{h.hero.t}</p>
          <span className="textlink">View {h.region.toLowerCase()} stats</span>
        </Link>
      ))}
    </>
  );
}
