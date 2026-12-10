import type { Metadata } from "next";
import ContactView from "@/components/views/ContactView";

export const metadata: Metadata = {
  "title": "Contact & corrections",
  "description": "Contact SurgeonFinder, report a correction or send accessibility feedback.",
  "alternates": {
    "canonical": "/contact/"
  }
};

export default function Page() {
  return <ContactView />;
}
