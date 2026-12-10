import type { MetadataRoute } from "next";
import { GUIDES, HUBS } from "@/lib/content";
import { ARTICLE_SAMPLE_PATH, SITE_URL, SURGEONS, guidePath, hubPath, surgeonPath } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/find-a-surgeon/", "/for-patients/", "/referrals/", "/for-surgeons/", "/education/", "/products/", "/lifestyle/", "/resources/", "/stats/", "/listing-policy/", "/editorial-policy/", "/privacy/", "/contact/"];
  const paths = [
    ...pages,
    ARTICLE_SAMPLE_PATH,
    ...GUIDES.map((g) => guidePath(g.slug)),
    ...HUBS.map((h) => hubPath(h.slug)),
    ...SURGEONS.map(surgeonPath),
  ];
  return paths.map((p) => ({ url: SITE_URL + p }));
}
