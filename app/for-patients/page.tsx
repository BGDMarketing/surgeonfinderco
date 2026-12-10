import type { Metadata } from "next";
import ForPatientsView from "@/components/views/ForPatientsView";

export const metadata: Metadata = {
  "title": "For patients",
  "description": "Clear information about surgical specialties, what to look for in a surgeon, and how to contact a practice \u2014 in plain English.",
  "alternates": {
    "canonical": "/for-patients/"
  }
};

export default function Page() {
  return <ForPatientsView />;
}
