import type { Metadata } from "next";
import StatsView from "@/components/views/StatsView";

export const metadata: Metadata = {
  "title": "Surgical statistics by body region",
  "description": "Sourced, plain-English statistics on the injuries and conditions that most often lead people to a surgeon. Free to cite.",
  "alternates": {
    "canonical": "/stats/"
  }
};

export default function Page() {
  return <StatsView />;
}
