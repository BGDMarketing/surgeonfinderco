import type { Metadata } from "next";
import PrivacyView from "@/components/views/PrivacyView";

export const metadata: Metadata = {
  "title": "Privacy",
  "description": "How SurgeonFinder handles your information.",
  "alternates": {
    "canonical": "/privacy/"
  }
};

export default function Page() {
  return <PrivacyView />;
}
