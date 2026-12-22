import type { Metadata } from "next";
import BuildNotesView from "@/components/views/BuildNotesView";

export const metadata: Metadata = {
  "title": "Build notes & design system",
  "description": "Logo, tokens, components, analytics events, and what's needed before launch.",
  "alternates": {
    "canonical": "/admin/build-notes/"
  },
  "robots": {
    "index": false,
    "follow": false
  }
};

export default function Page() {
  return <BuildNotesView />;
}
