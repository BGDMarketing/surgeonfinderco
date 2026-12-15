import { GUIDES } from "@/lib/content";
import { TOPIC_HUBS, hubPathTopic } from "@/lib/hubs-data";
import { SITE_URL, guidePath } from "@/lib/site";

export const dynamic = "force-static";

/* llms.txt: a plain-text map of the site for AI assistants (https://llmstxt.org). */
export function GET() {
  const lines = [
    "# SurgeonFinder.co",
    "",
    "> Australian surgeon directory and plain-English patient guides. Guides cite their sources and are general information, not medical advice. Covers Brisbane, Gold Coast, Sydney, Melbourne, Perth and Adelaide.",
    "",
    "## Topic hubs",
    ...TOPIC_HUBS.map((h) => `- [${h.h1}](${SITE_URL}${hubPathTopic(h.slug)}): ${h.description}`),
    "",
    "## Patient guides",
    ...GUIDES.map((g) => `- [${g.title}](${SITE_URL}${guidePath(g.slug)}): ${g.sum}`),
    "",
    "## Other",
    `- [Editorial policy](${SITE_URL}/editorial-policy/)`,
    `- [Referrals for GPs and clinicians](${SITE_URL}/referrals/)`,
    `- [Surgical statistics hubs](${SITE_URL}/stats/)`,
  ];
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
