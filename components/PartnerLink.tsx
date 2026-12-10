"use client";

import Link from "next/link";
import { track } from "@/lib/analytics";

export default function PartnerLink({ href, id, cat, children }: { href: string; id: string; cat: string; children: React.ReactNode }) {
  return (
    <Link className="textlink" href={href} onClick={() => track(["equipment", "practice"].includes(cat) ? "supplier_lead_submit" : "course_partner_click", { partner_id: id, category: cat })}>
      {children}
    </Link>
  );
}
