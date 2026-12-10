import { SWATCHES } from "@/lib/site";

export default function Swatches() {
  return (
    <>
      {SWATCHES.map(([n, h, u]) => (
        <div className="swatch" key={h}>
          <div className="swatch__c" style={{ background: h }} />
          <div className="swatch__l"><strong>{n}</strong><br /><code>{h}</code><br /><span className="muted">{u}</span></div>
        </div>
      ))}
    </>
  );
}
