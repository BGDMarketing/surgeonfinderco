import { neon } from "@neondatabase/serverless";

/* Submissions are stored in Postgres (Neon via the Vercel Marketplace).
   Set DATABASE_URL (or POSTGRES_URL) in the Vercel project. The table is created on first use. */

const url = () => process.env.DATABASE_URL || process.env.POSTGRES_URL || "";
export const dbConfigured = () => !!url();

let ready: Promise<unknown> | null = null;
function sql() {
  const q = neon(url());
  if (!ready) {
    ready = q`create table if not exists submissions (
      id bigserial primary key,
      created_at timestamptz not null default now(),
      kind text not null,
      target text,
      status text not null default 'new',
      data jsonb not null,
      emailed boolean not null default false
    )`;
  }
  return { q, ready };
}

export type Submission = { id: string; created_at: string; kind: string; target: string | null; status: string; data: Record<string, string | boolean>; emailed: boolean };

export async function insertSubmission(kind: string, target: string | null, data: Record<string, unknown>): Promise<string> {
  const { q, ready } = sql();
  await ready;
  const rows = await q`insert into submissions (kind, target, data) values (${kind}, ${target}, ${JSON.stringify(data)}::jsonb) returning id`;
  return String(rows[0].id);
}

export async function markEmailed(id: string) {
  const { q, ready } = sql();
  await ready;
  await q`update submissions set emailed = true where id = ${id}`;
}

export async function listSubmissions(kind?: string, limit = 200): Promise<Submission[]> {
  const { q, ready } = sql();
  await ready;
  const rows = kind
    ? await q`select * from submissions where kind = ${kind} order by created_at desc limit ${limit}`
    : await q`select * from submissions order by created_at desc limit ${limit}`;
  return rows as unknown as Submission[];
}

export const STATUSES = ["new", "acknowledged", "contacted", "closed", "awaiting payment", "paid", "live", "payment failed", "cancelled"];

export async function setStatus(id: string, status: string) {
  if (!STATUSES.includes(status)) return;
  const { q, ready } = sql();
  await ready;
  await q`update submissions set status = ${status} where id = ${id}`;
}

/** Merge extra keys (e.g. Stripe IDs) into a submission's data and optionally set its status. */
export async function updateSubmission(id: string, patch: Record<string, unknown>, status?: string) {
  if (!id) return;
  const { q, ready } = sql();
  await ready;
  if (status && STATUSES.includes(status)) await q`update submissions set data = data || ${JSON.stringify(patch)}::jsonb, status = ${status} where id = ${id}`;
  else await q`update submissions set data = data || ${JSON.stringify(patch)}::jsonb where id = ${id}`;
}
