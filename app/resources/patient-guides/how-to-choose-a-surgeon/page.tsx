import type { Metadata } from "next";
import ArticleSampleView from "@/components/views/ArticleSampleView";

export const metadata: Metadata = {
  "title": "How to choose a surgeon: questions to ask",
  "description": "What information to look for when choosing a surgeon, and which questions to ask at your consultation.",
  "alternates": {
    "canonical": "/resources/patient-guides/how-to-choose-a-surgeon/"
  }
};

export default function Page() {
  return <ArticleSampleView />;
}
