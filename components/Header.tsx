"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { searchPath } from "@/lib/site";
import { track } from "@/lib/analytics";

const NAV = [
  ["/find-a-surgeon/", "Find a Surgeon"],
  ["/referrals/", "Referrals"],
  ["/education/", "Learn & Train"],
  ["/products/", "Products"],
  ["/lifestyle/", "Lifestyle"],
  ["/resources/", "Resources"],
  ["/for-surgeons/", "For Surgeons"],
] as const;

/** Which top-level nav item a path belongs to (guides and stats sit under Resources). */
function section(path: string) {
  if (path.startsWith("/find-a-surgeon")) return "/find-a-surgeon/";
  if (path.startsWith("/resources") || path.startsWith("/stats")) return "/resources/";
  const hit = NAV.find(([href]) => path.startsWith(href));
  return hit ? hit[0] : null;
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const qRef = useRef<HTMLInputElement>(null);
  const current = section(pathname);

  // Close panels on navigation
  useEffect(() => { setMenuOpen(false); setSearchOpen(false); }, [pathname]);
  useEffect(() => { if (searchOpen) qRef.current?.focus(); }, [searchOpen]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenuOpen(false); setSearchOpen(false); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function onSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = (qRef.current?.value || "").trim();
    track("surgeon_search", { specialty_id: "any", location_region: "any", has_query: !!q });
    setSearchOpen(false);
    router.push(searchPath({ q }));
  }

  return (
    <header className="header">
      <div className="container header__bar">
        <Link className="logo" href="/" aria-label="SurgeonFinder.co home">
          <svg width="36" height="36" aria-hidden="true"><use href="#sf-mark" /></svg>
          <span className="logo__word">SurgeonFinder<span>.co</span></span>
        </Link>
        <nav className="nav" aria-label="Primary">
          <ul>
            {NAV.map(([href, label]) => (
              <li key={href}><Link href={href} aria-current={current === href ? "page" : undefined}>{label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="header__actions">
          <button className="iconbtn" type="button" aria-expanded={searchOpen} aria-controls="siteSearch" aria-label="Search the site" onClick={() => setSearchOpen((o) => !o)}>
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><use href="#i-search" /></svg>
          </button>
          <Link className="btn btn--ghost btn--sm signin" href="/sign-in/">Sign In</Link>
          <Link className="btn btn--primary btn--sm" href="/find-a-surgeon/">Find a Surgeon</Link>
          <button className="iconbtn menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobileNav" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen((o) => !o)}>
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><use href={menuOpen ? "#i-close" : "#i-menu"} /></svg>
          </button>
        </div>
      </div>
      <div className={"searchbar" + (searchOpen ? " open" : "")} id="siteSearch">
        <form className="container" role="search" onSubmit={onSearch}>
          <label className="sr-only" htmlFor="siteQ">Search specialties, procedures or articles</label>
          <div style={{ display: "flex", gap: "10px" }}>
            <input ref={qRef} type="search" id="siteQ" name="q" placeholder="Search specialties, procedures, guides…" />
            <button className="btn btn--navy" type="submit">Search</button>
          </div>
        </form>
      </div>
      <nav className={"mobile-nav" + (menuOpen ? " open" : "")} id="mobileNav" aria-label="Mobile">
        <ul>
          {NAV.map(([href, label]) => (
            <li key={href}><Link href={href}>{label} <span aria-hidden="true">›</span></Link></li>
          ))}
        </ul>
        <div className="btn-row">
          <Link className="btn btn--ghost" href="/sign-in/" style={{ flex: 1 }}>Sign In</Link>
          <Link className="btn btn--primary" href="/find-a-surgeon/" style={{ flex: 1 }}>Find a Surgeon</Link>
        </div>
      </nav>
    </header>
  );
}
