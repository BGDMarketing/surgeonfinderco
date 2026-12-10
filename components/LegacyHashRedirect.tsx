"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { legacyHashToPath } from "@/lib/site";

/** The old prototype used hash links (surgeonfinder.co/#guide-acl-recovery-time). Browsers never send the hash
    to the server, so this forwards those old links to the new page URLs once the home page loads. */
export default function LegacyHashRedirect() {
  const router = useRouter();
  useEffect(() => {
    if (window.location.pathname !== "/") return;
    const path = legacyHashToPath(window.location.hash.slice(1));
    if (path) router.replace(path);
  }, [router]);
  return null;
}
