import type { Metadata } from "next";
import LifestyleView from "@/components/views/LifestyleView";

export const metadata: Metadata = {
  "title": "Lifestyle & Wellbeing",
  "description": "Conference travel, retreats and wellbeing resources for surgeons and surgical teams.",
  "alternates": {
    "canonical": "/lifestyle/"
  }
};

export default function Page() {
  return <LifestyleView />;
}
