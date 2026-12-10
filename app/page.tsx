import type { Metadata } from "next";
import HomeView from "@/components/views/HomeView";

export const metadata: Metadata = {
  "description": "Find surgical specialists, navigate professional referrals and access education and practice resources in one connected platform.",
  "alternates": {
    "canonical": "/"
  }
};

export default function Page() {
  return <HomeView />;
}
