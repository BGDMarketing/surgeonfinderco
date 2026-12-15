/* Transactional email through Resend's HTTP API (no SDK needed).
   Env: RESEND_API_KEY, EMAIL_FROM (an address on a domain verified in Resend), ADMIN_EMAIL. */

export const emailConfigured = () => !!process.env.RESEND_API_KEY && !!process.env.EMAIL_FROM;

export async function sendEmail(opts: { to: string | string[]; subject: string; text: string; replyTo?: string }): Promise<boolean> {
  if (!emailConfigured()) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM,
      to: Array.isArray(opts.to) ? opts.to : [opts.to],
      subject: opts.subject,
      text: opts.text,
      ...(opts.replyTo ? { reply_to: opts.replyTo } : {}),
    }),
  });
  if (!res.ok) console.error("[email] Resend error", res.status, await res.text().catch(() => ""));
  return res.ok;
}
