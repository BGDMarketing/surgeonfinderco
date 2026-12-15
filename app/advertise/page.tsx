import type { Metadata } from "next";
import AdvertiseView from "@/components/views/AdvertiseView";

export const metadata: Metadata = {
  title: "Advertise — paid listings for surgeons and surgical businesses",
  description: "Paid listings and ad space on SurgeonFinder.co for surgeons, surgical practices and surgical product, service and solution businesses. US$300/month or US$1,200/year.",
  alternates: { canonical: "/advertise/" },
};

export default function Page() {
  return <AdvertiseView />;
}
