import { SF_GUIDES, SF_GUIDE_CATS, SF_GUIDE_REFS } from "./guides-data";
import { SF_HUBS, SF_SOURCES } from "./stats-data";
import { ARTICLE_SAMPLE_PATH, guidePath } from "./site";
import type { Guide } from "./types";

export type GuideCardData = { href: string; cat: string; title: string; sum: string; mins: number; badge: "cited" | "draft" | "sample" };

const minsFor = (g: Guide) => {
  const words = (g.sum + " " + g.s.map((x) => x[1]).join(" ")).replace(/<[^>]+>/g, " ").split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
};

export const GUIDES = SF_GUIDES.map((g) => ({ ...g, mins: minsFor(g) }));
export type GuideWithMins = (typeof GUIDES)[number];
export const GUIDE_CATS = ["All", "Getting started", ...SF_GUIDE_CATS];
export const GUIDE_REFS = SF_GUIDE_REFS;
export const HUBS = SF_HUBS;
export const SOURCES = SF_SOURCES;

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
export const getHub = (slug: string) => HUBS.find((h) => h.slug === slug);

export const guideCard = (g: GuideWithMins): GuideCardData => ({
  href: guidePath(g.slug), cat: g.cat, title: g.title, sum: g.sum, mins: g.mins,
  badge: (g.refs || []).length ? "cited" : "draft",
});

export const GENERAL_GUIDES: GuideCardData[] = [
  { href: ARTICLE_SAMPLE_PATH, cat: "Getting started", title: "How to choose a surgeon: questions to ask", sum: "What to look for and what to ask at your consultation.", mins: 6, badge: "sample" },
];

export const ALL_GUIDE_CARDS: GuideCardData[] = [...GENERAL_GUIDES, ...GUIDES.map(guideCard)];
