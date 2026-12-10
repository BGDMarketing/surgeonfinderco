import type { Metadata } from "next";
import ForSurgeonsView from "@/components/views/ForSurgeonsView";

export const metadata: Metadata = {
  "title": "For surgeons",
  "description": "Claim your free profile, keep your practice information accurate, and access education, events and practice resources.",
  "alternates": {
    "canonical": "/for-surgeons/"
  }
};

export default function Page() {
  return <ForSurgeonsView />;
}
