"use client";

import { useEffect } from "react";
import { SURGEONS, slugify } from "@/lib/site";
import { track } from "@/lib/analytics";

/** Fires the profile-view analytics event (allow-listed properties only). Renders nothing. */
export default function ProfileView({ id }: { id: string }) {
  useEffect(() => {
    const s = SURGEONS.find((x) => x.id === id);
    if (s) track("surgeon_profile_view", { profile_id: s.id, specialty_id: slugify(s.spec), is_sponsored: s.sponsored });
  }, [id]);
  return null;
}
