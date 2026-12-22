import type { Metadata } from "next";
import FindASurgeonView from "@/components/views/FindASurgeonView";

export const metadata: Metadata = {
  "title": "Find a surgeon",
  "description": "Search surgical specialists by specialty, procedure and location. Filter by consultation options, languages and registration status.",
  "alternates": {
    "canonical": "/find-a-surgeon/"
  }
};

export default function Page() {
  return <FindASurgeonView />;
}
