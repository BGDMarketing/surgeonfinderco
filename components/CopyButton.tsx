"use client";

import { useState } from "react";

export default function CopyButton({ text, label, className = "btn btn--ghost btn--sm" }: { text: string; label: string; className?: string }) {
  const [msg, setMsg] = useState<string | null>(null);
  async function copy() {
    try { await navigator.clipboard.writeText(text); setMsg("Copied ✓"); }
    catch { setMsg("Select the text and copy it"); }
    setTimeout(() => setMsg(null), 2200);
  }
  return <button type="button" className={className} onClick={copy}>{msg ?? label}</button>;
}
