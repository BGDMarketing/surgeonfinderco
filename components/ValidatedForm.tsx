"use client";

import { useEffect, useRef, useState } from "react";
import { slugify } from "@/lib/site";
import { track } from "@/lib/analytics";

/* Validates fields marked data-req (checkbox checked, email well-formed), then posts the form to /api/submit.
   Fields are sent keyed by their id; the server keeps only the fields it expects for that form. */
function validate(form: HTMLFormElement) {
  let firstBad: HTMLElement | null = null;
  form.querySelectorAll<HTMLElement>("[data-req]").forEach((f) => {
    const inp = f.querySelector<HTMLInputElement>("input,select,textarea");
    if (!inp) return;
    let ok: boolean;
    if (inp.type === "checkbox") ok = inp.checked;
    else if (inp.type === "email") ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim());
    else ok = inp.value.trim() !== "";
    f.setAttribute("aria-invalid", ok ? "false" : "true");
    inp.setAttribute("aria-invalid", ok ? "false" : "true");
    if (!ok && !firstBad) firstBad = inp;
  });
  if (firstBad) { (firstBad as HTMLElement).focus(); return false; }
  return true;
}

function collect(form: HTMLFormElement) {
  const out: Record<string, string | boolean> = {};
  form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input[id],select[id],textarea[id]").forEach((el) => {
    out[el.id] = el instanceof HTMLInputElement && el.type === "checkbox" ? el.checked : el.value;
  });
  return out;
}

const KIND = { refForm: "referrer_interest", claimForm: "claim", enquiryForm: "enquiry", referralForm: "referral", checklistForm: "checklist", contactForm: "contact", advertiseForm: "advertise" } as const;
export type FormName = keyof typeof KIND;

export default function ValidatedForm({ name, done, doneClassName = "notice notice--success", profileId, target, children }: {
  name: FormName;
  done: React.ReactNode;
  doneClassName?: string;
  profileId?: string;
  target?: string;
  children: React.ReactNode;
}) {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const doneRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  useEffect(() => { if (sent) doneRef.current?.focus(); }, [sent]);

  async function onSubmit(e: React.FormEvent<HTMLDivElement>) {
    const form = e.target as HTMLFormElement;
    if (form.tagName !== "FORM") return;
    e.preventDefault();
    if (busy || !validate(form)) return;
    setBusy(true); setError("");
    const hp = ((e.currentTarget as HTMLDivElement).querySelector<HTMLInputElement>("input[name=website]")?.value) || "";
    try {
      const res = await fetch(name === "advertiseForm" ? "/api/checkout/" : "/api/submit/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: KIND[name], target: target || profileId, fields: collect(form), hp }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) { setError(json.error || "Something went wrong. Please try again."); return; }
      if (name === "advertiseForm" && json.url) {
        track("advertise_checkout_start", { plan: (form.querySelector("input[name=aPlanPick]:checked") as HTMLInputElement)?.value || "" });
        window.location.href = json.url; // Stripe Checkout
        return;
      }
      if (name === "enquiryForm") track("enquiry_submit_success", { profile_id: profileId, enquiry_type: slugify((form.querySelector("#eType") as HTMLSelectElement)?.value || "") });
      if (name === "claimForm") track("profile_claim_complete", { specialty_id: slugify((form.querySelector("#cSpec") as HTMLSelectElement)?.value || "") });
      if (name === "referralForm") track("referral_handoff_success", { practice_id: target, status: "received" });
      setSent(true);
    } catch {
      setError("We couldn't reach the server. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }
  function onFocus() {
    if (name === "claimForm" && !started.current) { started.current = true; track("profile_claim_start", { specialty_id: "unknown" }); }
  }

  return (
    <>
      <div hidden={sent} style={sent ? { display: "none" } : undefined} onSubmit={onSubmit} onFocus={onFocus} aria-busy={busy}>
        {/* Honeypot for bots — hidden from people and screen readers */}
        <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
          <label>Website <input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
        {children}
        {error && <div className="notice notice--warn" role="alert" style={{ marginTop: "var(--s2)" }}><p style={{ margin: 0 }}>{error}</p></div>}
        {busy && <p className="small muted" role="status" style={{ marginTop: "8px" }}>{name === "advertiseForm" ? "Opening secure payment…" : "Sending…"}</p>}
      </div>
      <div ref={doneRef} className={doneClassName} hidden={!sent} style={sent ? undefined : { display: "none" }} tabIndex={-1}>{done}</div>
    </>
  );
}
