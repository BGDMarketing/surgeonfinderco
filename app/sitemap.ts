import type { MetadataRoute } from "next";
import { GUIDES, HUBS } from "@/lib/content";
import { ARTICLE_SAMPLE_PATH, SITE_URL, guidePath, hubPath } from "@/lib/site";
import { CITIES, CITY_PAGES_INDEXABLE, CITY_TOPICS, TOPIC_HUBS, cityPath, hubPathTopic } from "@/lib/hubs-data";
import { REFERRAL_PARTNERS, referralPartnerPath } from "@/lib/referral-network";

/* Sample (fictional) surgeon profiles and placeholder referral partners are left out until real practices are listed. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/find-a-surgeon/", "/for-patients/", "/referrals/", "/for-surgeons/", "/advertise/", "/education/", "/products/", "/lifestyle/", "/resources/", "/stats/", "/listing-policy/", "/editorial-policy/", "/privacy/", "/contact/"];
  const realPartners = REFERRAL_PARTNERS.filter((p) => !p.placeholder);
  const paths = [
    ...pages,
    ARTICLE_SAMPLE_PATH,
    ...TOPIC_HUBS.map((h) => hubPathTopic(h.slug)),
    ...GUIDES.map((g) => guidePath(g.slug)),
    ...HUBS.map((h) => hubPath(h.slug)),
    ...(realPartners.length ? ["/referrals/network/", ...realPartners.map(referralPartnerPath)] : []),
    ...(CITY_PAGES_INDEXABLE ? CITY_TOPICS.flatMap((t) => CITIES.map((c) => cityPath(t.slug, c.slug))) : []),
  ];
  return paths.map((p) => ({ url: SITE_URL + p }));
}
