import Link from "next/link";
import ValidatedForm from "@/components/ValidatedForm";
import { CITIES, CITY_TOPICS, cityPath, type TopicHub } from "@/lib/hubs-data";

/** Which city-page topic a hub's readers should be sent to. */
export function cityTopicFor(hub?: TopicHub) {
  if (!hub) return CITY_TOPICS[0];
  return CITY_TOPICS.find((t) => t.hub === hub.slug) || (hub.slug.startsWith("knee") ? CITY_TOPICS[0] : CITY_TOPICS.find((t) => t.specialty === hub.specialty) || CITY_TOPICS[0]);
}

export function CityLeadBlock({ hub, compact = false }: { hub?: TopicHub; compact?: boolean }) {
  const topic = cityTopicFor(hub);
  return (
    <div className="box" style={{ background: "var(--sf-ice)", borderColor: "#C4E3EF", margin: "var(--s3) 0" }}>
      <h2 style={{ fontSize: compact ? "20px" : "22px", marginTop: 0 }}>Find a {topic.label} near you</h2>
      <p className="small" style={{ marginTop: 0 }}>Compare {topic.label}s by location, consultation options and languages. You&apos;ll need a GP referral for Medicare rebates.</p>
      <div className="btn-row" style={{ flexWrap: "wrap", gap: "8px" }}>
        {CITIES.map((c) => <Link key={c.slug} className="btn btn--ghost btn--sm" href={cityPath(topic.slug, c.slug)}>{c.name}</Link>)}
      </div>
    </div>
  );
}

export function ChecklistSignup({ topic }: { topic: string }) {
  return (
    <div className="box" style={{ marginTop: "var(--s4)" }}>
      <h2 style={{ fontSize: "20px", marginTop: 0 }}>Free checklist: questions to ask your surgeon</h2>
      <p className="small">A one-page list covering the diagnosis, the operation, recovery and costs (Medicare, gap fees and other bills). We&apos;ll email it to you.</p>
      <ValidatedForm name="checklistForm" target={topic} done={<p style={{ margin: 0 }}><strong>Check your inbox.</strong> The checklist is on its way.</p>}>
        <form noValidate>
          <div className="form-grid">
            <input type="hidden" id="clTopic" value={topic} />
            <div className="field" data-req=""><label htmlFor="clEmail">Email</label><input id="clEmail" type="email" autoComplete="email" required /><span className="error-msg">Please enter a valid email address.</span></div>
            <div className="field" data-req=""><label className="check"><input type="checkbox" id="clConsent" required /> <span>Email me the checklist and occasional guide updates. Unsubscribe any time. <Link href="/privacy/">Privacy policy</Link></span></label><span className="error-msg">Please tick to receive the checklist.</span></div>
            <button className="btn btn--navy" type="submit">Email me the checklist</button>
          </div>
        </form>
      </ValidatedForm>
    </div>
  );
}
