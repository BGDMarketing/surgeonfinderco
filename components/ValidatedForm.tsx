"use client";

import { useEffect, useRef, useState } from "react";
import { slugify } from "@/lib/site";
import { track } from "@/lib/analytics";

/* Prototype validation, unchanged from the original: fields marked data-req must be filled
   (checkbox checked, email well-formed). Nothing is sent anywhere; a confirmation replaces the form. */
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

export default function ValidatedForm({ name, done, doneClassName = "notice notice--success", profileId, children }: {
  name: "refForm" | "claimForm" | "enquiryForm";
  done: React.ReactNode;
  doneClassName?: string;
  profileId?: string;
  children: React.ReactNode;
}) {
  const [sent, setSent] = useState(false);
  const doneRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  useEffect(() => { if (sent) doneRef.current?.focus(); }, [sent]);

  function onSubmit(e: React.FormEvent<HTMLDivElement>) {
    const form = e.target as HTMLFormElement;
    if (form.tagName !== "FORM") return;
    e.preventDefault();
    if (!validate(form)) return;
    if (name === "enquiryForm") track("enquiry_submit_success", { profile_id: profileId, enquiry_type: slugify((form.querySelector("#eType") as HTMLSelectElement)?.value || "") });
    if (name === "claimForm") track("profile_claim_complete", { specialty_id: slugify((form.querySelector("#cSpec") as HTMLSelectElement)?.value || "") });
    setSent(true);
  }
  function onFocus() {
    if (name === "claimForm" && !started.current) { started.current = true; track("profile_claim_start", { specialty_id: "unknown" }); }
  }

  return (
    <>
      <div hidden={sent} onSubmit={onSubmit} onFocus={onFocus}>{children}</div>
      <div ref={doneRef} className={doneClassName} hidden={!sent} tabIndex={-1}>{done}</div>
    </>
  );
}
