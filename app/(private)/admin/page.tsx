import type { Metadata } from "next";
import { revalidatePath } from "next/cache";
import { FORM_RULES, FORM_TITLES, type FormKind } from "@/lib/forms";
import { STATUSES, dbConfigured, listSubmissions, setStatus } from "@/lib/db";
import { emailConfigured } from "@/lib/email";
import { REFERRAL_PARTNERS, partnerInbox } from "@/lib/referral-network";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin — submissions", robots: { index: false, follow: false } };

async function updateStatus(formData: FormData) {
  "use server";
  await setStatus(String(formData.get("id")), String(formData.get("status")));
  revalidatePath("/admin/");
}

type Props = { searchParams: Promise<{ kind?: string }> };

export default async function AdminPage({ searchParams }: Props) {
  const { kind } = await searchParams;
  const k = kind && kind in FORM_RULES ? (kind as FormKind) : undefined;
  const rows = dbConfigured() ? await listSubmissions(k).catch((e) => { console.error(e); return null; }) : null;

  return (
    <section className="section"><div className="container">
      <h1>Submissions</h1>
      <p className="small"><a href="/admin/build-notes/">Build notes</a></p>
      <div className="box small">
        <strong>Setup:</strong> database {dbConfigured() ? "connected" : "NOT connected (set DATABASE_URL)"} · email {emailConfigured() ? "connected" : "NOT connected (set RESEND_API_KEY and EMAIL_FROM)"} · admin copy to {process.env.ADMIN_EMAIL || "— (set ADMIN_EMAIL)"}
        <br />Referral inboxes: {REFERRAL_PARTNERS.map((p) => `${p.name}: ${partnerInbox(p) ? "set" : "not set"}`).join(" · ")}
      </div>
      <p className="tags" style={{ margin: "16px 0" }}>
        <a className="tag" href="/admin/">All</a>
        {(Object.keys(FORM_TITLES) as FormKind[]).map((x) => <a key={x} className="tag" href={`/admin/?kind=${x}`} aria-current={x === k ? "page" : undefined}>{FORM_TITLES[x]}</a>)}
      </p>
      {rows === null ? <p>Database not available.</p> : rows.length === 0 ? <p>No submissions yet.</p> : (
        <div className="table-wrap"><table>
          <thead><tr><th>#</th><th>When (AEST)</th><th>Type</th><th>For</th><th>Details</th><th>Status</th></tr></thead>
          <tbody>{rows.map((r) => {
            const rules = FORM_RULES[r.kind as FormKind] || {};
            return (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{new Date(r.created_at).toLocaleString("en-AU", { timeZone: "Australia/Brisbane" })}</td>
                <td>{FORM_TITLES[r.kind as FormKind] || r.kind}{r.emailed ? " ✉" : ""}</td>
                <td>{r.target || "—"}</td>
                <td className="small">{Object.entries(r.data).map(([key, v]) => <div key={key}><strong>{rules[key]?.label || key}:</strong> {typeof v === "boolean" ? (v ? "Yes" : "No") : v}</div>)}</td>
                <td>
                  <form action={updateStatus} style={{ display: "flex", gap: 6 }}>
                    <input type="hidden" name="id" value={r.id} />
                    <select name="status" defaultValue={r.status}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
                    <button className="btn btn--sm btn--ghost" type="submit">Save</button>
                  </form>
                </td>
              </tr>
            );
          })}</tbody>
        </table></div>
      )}
    </div></section>
  );
}
