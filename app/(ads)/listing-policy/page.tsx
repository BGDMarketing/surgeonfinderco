import type { Metadata } from "next";
import ListingPolicyView from "@/components/views/ListingPolicyView";

export const metadata: Metadata = {
  "title": "Listing policy",
  "description": "What appears on a SurgeonFinder profile, how sponsored placements and match highlights work, and how to report corrections.",
  "alternates": {
    "canonical": "/listing-policy/"
  }
};

export default function Page() {
  return <ListingPolicyView />;
}
