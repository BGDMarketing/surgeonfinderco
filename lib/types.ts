export type Source = { t: string; u: string };

export type Guide = {
  slug: string;
  cat: string;
  kw?: string;
  title: string;
  sum: string;
  urgent?: string;
  /** Sections: [heading, html]. HTML may contain [source_key] citation markers. */
  s: [string, string][];
  refs?: string[];
  q: string[];
  /** Display date of last update, e.g. "15 Dec 2026" (defaults to 16 Nov 2026). */
  updated?: string;
};

export type Stat = { n: string; t: string; src: string };

export type Hub = {
  slug: string;
  region: string;
  icon: string;
  title: string;
  hero: Stat;
  intro: string;
  stats: Stat[];
  chart?: { title: string; unit: string; src: string; note?: string; rows: [string, number][] };
  context: string;
  guides?: string[];
};

export type Surgeon = {
  id: string;
  name: string;
  title: string;
  spec: string;
  loc: string;
  modes: string[];
  langs: string[];
  verified: boolean;
  checked: string;
  scope: string[];
  hospitals: string[];
  sponsored: boolean;
};
