import type { Metadata } from "next";
import ResourcesView from "@/components/views/ResourcesView";

export const metadata: Metadata = {
  "title": "Guides and insights",
  "description": "Plain-English patient guides with cited sources, and professional editorial for surgeons.",
  "alternates": {
    "canonical": "/resources/"
  }
};

export default function Page() {
  return <ResourcesView />;
}
