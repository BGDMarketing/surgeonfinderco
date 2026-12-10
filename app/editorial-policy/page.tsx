import type { Metadata } from "next";
import EditorialPolicyView from "@/components/views/EditorialPolicyView";

export const metadata: Metadata = {
  "title": "Editorial policy",
  "description": "How SurgeonFinder patient-facing health content is written, reviewed, referenced and kept up to date.",
  "alternates": {
    "canonical": "/editorial-policy/"
  }
};

export default function Page() {
  return <EditorialPolicyView />;
}
