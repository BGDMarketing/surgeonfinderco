import type { Metadata } from "next";
import BuildNotesView from "@/components/views/BuildNotesView";

export const metadata: Metadata = {
  "title": "Build notes & design system",
  "description": "Logo, tokens, components, analytics events, and what's needed before launch.",
  "alternates": {
    "canonical": "/build-notes/"
  },
  "robots": {
    "index": false,
    "follow": true
  }
};

export default function Page() {
  return <BuildNotesView />;
}
