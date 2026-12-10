import Link from "next/link";
import { LOCATIONS, SPECIALTIES, searchPath } from "@/lib/site";

export function SpecialtyChips() {
  return <>{SPECIALTIES.map((s) => <li key={s}><Link className="chip" href={searchPath({ specialty: s })}>{s}</Link></li>)}</>;
}

export function LocationChips() {
  return <>{LOCATIONS.map((s) => <li key={s}><Link className="chip" href={searchPath({ location: s })}>{s}</Link></li>)}</>;
}
