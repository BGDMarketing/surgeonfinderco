import type { PartnerCardData } from "@/lib/site";
import PartnerLink from "./PartnerLink";

export default function PartnerCards({ items }: { items: PartnerCardData[] }) {
  return (
    <>
      {items.map((c) => (
        <article className="card" key={c.id}>
          <div className="tags">
            {c.tags.map((t) => <span key={t} className={"tag" + (/Sponsored|Partner|Affiliate/.test(t) ? " tag--sponsored" : "")}>{t}</span>)}
            <span className="tag tag--sample">Sample</span>
          </div>
          <h3 style={{ fontSize: "20px" }}>{c.title}</h3>
          <p className="small">{c.text}</p>
          <p className="small muted" style={{ margin: 0 }}>{c.meta}</p>
          <PartnerLink href={c.href || "/build-notes/"} id={c.id} cat={c.cat}>{c.cta}</PartnerLink>
        </article>
      ))}
    </>
  );
}
