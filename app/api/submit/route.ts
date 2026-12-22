import { NextResponse } from "next/server";
import { cleanForm, formatForEmail, FORM_RULES, FORM_TITLES, type FormKind } from "@/lib/forms";
import { dbConfigured, insertSubmission, markEmailed } from "@/lib/db";
import { emailConfigured, sendEmail } from "@/lib/email";
import { getPartner, partnerInbox } from "@/lib/referral-network";
import { SITE_URL, SURGEONS } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* Best-effort per-instance rate limit: 8 submissions per IP per 10 minutes. */
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 8;
}

export async function POST(req: Request) {
  let body: { kind?: string; target?: string; fields?: Record<string, unknown>; hp?: string };
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 }); }

  const kind = body.kind as FormKind;
  if (!kind || !(kind in FORM_RULES) || kind === "advertise") return NextResponse.json({ ok: false, error: "Unknown form." }, { status: 400 });
  // Honeypot: bots fill the hidden field; pretend success.
  if (body.hp) return NextResponse.json({ ok: true });

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "Too many submissions. Please try again in a few minutes." }, { status: 429 });

  const cleaned = cleanForm(kind, body.fields || {});
  if ("error" in cleaned) return NextResponse.json({ ok: false, error: cleaned.error }, { status: 422 });
  const data = cleaned.data;

  // Work out who the submission is for.
  let target: string | null = null;
  let practiceTo = "";
  let targetLabel = "";
  if (kind === "referral") {
    const p = getPartner(String(body.target || ""));
    if (!p) return NextResponse.json({ ok: false, error: "That surgeon is not accepting referrals through this site." }, { status: 400 });
    target = p.slug; practiceTo = partnerInbox(p); targetLabel = `${p.name} (${p.title}, ${p.city})`;
  } else if (kind === "enquiry") {
    const s = SURGEONS.find((x) => x.id === body.target);
    target = s?.id || null; targetLabel = s ? `${s.name} (${s.title}, ${s.loc})` : "";
  } else if (body.target) {
    target = String(body.target).slice(0, 80);
  }

  if (!dbConfigured() && !emailConfigured()) {
    console.error("[submit] Neither DATABASE_URL nor RESEND_API_KEY/EMAIL_FROM is set; submission not saved.");
    return NextResponse.json({ ok: false, error: "This form isn't connected yet. Please email or call the practice directly." }, { status: 503 });
  }

  let id = "";
  if (dbConfigured()) {
    try { id = await insertSubmission(kind, target, data); }
    catch (e) { console.error("[submit] DB insert failed", e); if (!emailConfigured()) return NextResponse.json({ ok: false, error: "We couldn't save your submission. Please try again." }, { status: 500 }); }
  }

  const ref = id ? `#${id}` : "";
  const title = FORM_TITLES[kind];
  const details = formatForEmail(kind, data);
  let emailed = false;

  if (emailConfigured()) {
    const admin = process.env.ADMIN_EMAIL;
    const replyTo = (data.rEmail || data.eEmail || data.cEmail || data.rfEmail || data.clEmail || data.ctEmail) as string | undefined;

    if (kind === "referral") {
      // Practice gets the details it needs to contact the patient; admin gets a notice without patient details.
      if (practiceTo) {
        emailed = await sendEmail({
          to: practiceTo, replyTo,
          subject: `New referral ${ref} via SurgeonFinder — ${data.pUrgency}`,
          text: `A new referral has been submitted for ${targetLabel}.\n\n${details}\n\nThe referrer has confirmed the patient agreed to share their contact details, and that the full referral letter will be sent through secure messaging.\n\nPlease contact the referrer or patient directly. Reply to this email to reach the referrer.\n\nSurgeonFinder.co`,
        });
      }
      if (admin) {
        await sendEmail({
          to: admin,
          subject: `Referral ${ref} received for ${targetLabel}`,
          text: `A referral was submitted for ${targetLabel}.\nUrgency: ${data.pUrgency}\nReferrer: ${data.rName}, ${data.rRole}, ${data.rPractice}\nPractice inbox configured: ${practiceTo ? "yes — emailed" : "NO — forward from the admin page"}\n\nView it: ${SITE_URL}/admin/?kind=referral`,
        });
      }
    } else if (admin) {
      emailed = await sendEmail({
        to: admin, replyTo,
        subject: `${title} ${ref}${targetLabel ? ` — ${targetLabel}` : ""}`,
        text: `${title} submitted on SurgeonFinder.co${targetLabel ? ` for ${targetLabel}` : ""}.\n\n${details}\n\nAdmin: ${SITE_URL}/admin/?kind=${kind}`,
      });
    }

    if (kind === "checklist" && data.clEmail) {
      await sendEmail({
        to: data.clEmail as string,
        subject: "Your questions-to-ask-your-surgeon checklist",
        text: CHECKLIST_TEXT(String(data.clTopic || "")),
      });
    }
  }
  // Never tell someone their message was sent if it was neither saved nor emailed.
  if (kind === "contact" && !id && !emailed) return NextResponse.json({ ok: false, error: "We couldn't send your message. Please try again." }, { status: 500 });
  if (id && emailed) await markEmailed(id).catch(() => {});

  return NextResponse.json({ ok: true, id });
}

const CHECKLIST_TEXT = (topic: string) => `Thanks for downloading the SurgeonFinder checklist${topic ? ` (${topic})` : ""}.

Questions to ask your surgeon

About the diagnosis
- What exactly is the problem, and how sure are we?
- What happens if I wait, or don't have surgery?
- Which non-surgical options are worth trying first?

About the operation
- What does the operation involve, and how long does it take?
- How many of these do you perform each year?
- What are the most common risks for someone like me?
- Will I stay in hospital, and for how long?

About recovery
- What will the first two weeks look like?
- When can I drive, work, and return to sport or exercise?
- Will I need physiotherapy, and how much?

About costs
- What is your fee, and what will Medicare and my health fund pay?
- Is there a gap, and do you participate in my fund's gap scheme?
- Are there other fees — anaesthetist, assistant surgeon, hospital excess, imaging?

Check any surgeon's registration on the Ahpra public register: https://www.ahpra.gov.au/Registration/Registers-of-Practitioners.aspx

This is general information, not medical advice. Talk to your GP or surgeon about your own situation.

SurgeonFinder.co — ${SITE_URL}
You're receiving this because you asked for the checklist. Reply "unsubscribe" to stop guide updates.`;
