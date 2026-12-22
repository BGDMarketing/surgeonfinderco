import type { Metadata } from "next";
import ReferralsView from "@/components/views/ReferralsView";

export const metadata: Metadata = {
  "title": "Referrals for GPs and referring clinicians",
  "description": "Find suitable specialists, see each practice's referral requirements, and hand off referrals through a secure clinical pathway.",
  "alternates": {
    "canonical": "/referrals/"
  }
};

export default function Page() {
  return <ReferralsView />;
}
