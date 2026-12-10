"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { LOCATIONS, SPECIALTIES, searchPath, slugify } from "@/lib/site";
import { track } from "@/lib/analytics";

/** Surgeon search form. "home" sends visitors to the results page; "results" refines the current search. */
export default function SearchForm({ variant }: { variant: "home" | "results" }) {
  return variant === "results" ? <Suspense fallback={<Form variant="results" params={null} />}><ResultsForm /></Suspense> : <Form variant="home" params={null} />;
}

function ResultsForm() {
  const params = useSearchParams();
  return <Form variant="results" params={params} />;
}

function Form({ variant, params }: { variant: "home" | "results"; params: { get(name: string): string | null; toString(): string } | null }) {
  const router = useRouter();
  const p = variant === "home" ? "h" : "r";

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const specialty = String(f.get("specialty") || "");
    const location = String(f.get("location") || "");
    const q = String(f.get("q") || "").trim();
    track("surgeon_search", { specialty_id: specialty ? slugify(specialty) : "any", location_region: location ? slugify(location) : "any", has_query: !!q });
    router.push(searchPath({ specialty, location, q }), { scroll: variant === "home" });
  }

  // key forces the uncontrolled fields to pick up new values when the URL changes
  const key = params?.toString() ?? "";
  return (
    <form className="search-panel" aria-label={variant === "home" ? "Find a surgeon" : "Refine search"} onSubmit={onSubmit} key={key}>
      <div className="search-grid">
        <div className="field">
          <label htmlFor={`${p}Spec`}>Specialty</label>
          <select id={`${p}Spec`} name="specialty" defaultValue={params?.get("specialty") ?? ""}>
            <option value="">Any specialty</option>
            {SPECIALTIES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor={`${p}Proc`}>Procedure or condition</label>
          <input id={`${p}Proc`} name="q" type="text" placeholder={variant === "home" ? "e.g. hip replacement" : "e.g. knee arthroscopy"} autoComplete="off" defaultValue={params?.get("q") ?? ""} />
        </div>
        <div className="field">
          <label htmlFor={`${p}Loc`}>Location</label>
          <select id={`${p}Loc`} name="location" defaultValue={params?.get("location") ?? ""}>
            <option value="">Any location</option>
            {LOCATIONS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        {variant === "home" ? (
          <button className="btn btn--navy" type="submit">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><use href="#i-search" /></svg>Search
          </button>
        ) : (
          <button className="btn btn--navy" type="submit">Update results</button>
        )}
      </div>
    </form>
  );
}
