import type { Metadata } from "next";
import SignInView from "@/components/views/SignInView";

export const metadata: Metadata = {
  "title": "Sign in",
  "description": "Sign in to SurgeonFinder.",
  "alternates": {
    "canonical": "/sign-in/"
  },
  "robots": {
    "index": false,
    "follow": true
  }
};

export default function Page() {
  return <SignInView />;
}
