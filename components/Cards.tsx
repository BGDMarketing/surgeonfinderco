import Link from "next/link";
import type { GuideCardData } from "@/lib/content";

export function GuideCard({ g }: { g: GuideCardData }) {
  return (
    <article className="card">
      <div className="tags">
        <span className="tag">{g.cat}</span>
        {g.badge === "cited" ? <span className="tag">Sources cited</span> : <span className="tag tag--sample">{g.badge === "draft" ? "Draft" : "Sample"}</span>}
      </div>
      <h3 style={{ fontSize: "19px" }}><Link href={g.href}>{g.title}</Link></h3>
      <p className="small">{g.sum}</p>
      <p className="small muted" style={{ margin: 0 }}>{g.mins} min read</p>
    </article>
  );
}
