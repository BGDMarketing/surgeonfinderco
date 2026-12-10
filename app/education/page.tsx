import type { Metadata } from "next";
import EducationView from "@/components/views/EducationView";

export const metadata: Metadata = {
  "title": "CPD, courses and conferences",
  "description": "Professional development opportunities for surgeons and surgical teams, from accredited providers.",
  "alternates": {
    "canonical": "/education/"
  }
};

export default function Page() {
  return <EducationView />;
}
