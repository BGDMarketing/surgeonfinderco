"use client";

import { useEffect, useState } from "react";

/* Two radio cards that fill the hidden #aPlan field read by the advertise form.
   Links such as /advertise/?plan=yearly#apply preselect a plan. */
export default function PlanPicker() {
  const [plan, setPlan] = useState<"monthly" | "yearly">("monthly");
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("plan");
    if (p === "monthly" || p === "yearly") setPlan(p);
  }, []);
  const opt = (id: "monthly" | "yearly", title: string, price: string, note: string) => (
    <label className="card" style={{ cursor: "pointer", outline: plan === id ? "3px solid var(--sf-teal-ink)" : undefined, display: "flex", gap: 12, alignItems: "flex-start" }}>
      <input type="radio" name="aPlanPick" value={id} checked={plan === id} onChange={() => setPlan(id)} style={{ width: 20, height: 20, marginTop: 4, accentColor: "var(--sf-teal-ink)" }} />
      <span>
        <strong>{title}</strong>
        <span style={{ display: "block", fontSize: 22, fontWeight: 700 }}>{price}</span>
        <span className="small muted">{note}</span>
      </span>
    </label>
  );
  return (
    <fieldset className="field" data-req="" style={{ border: 0, padding: 0, margin: 0 }}>
      <legend style={{ fontWeight: 600, marginBottom: 8 }}>Billing plan</legend>
      <input type="hidden" id="aPlan" value={plan} readOnly />
      <div className="grid grid--2">
        {opt("monthly", "Monthly", "US$300 / month", "Billed monthly · cancel any time")}
        {opt("yearly", "Annual", "US$1,200 / year", "Billed yearly · works out at US$100 / month")}
      </div>
    </fieldset>
  );
}
