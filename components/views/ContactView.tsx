import Link from "next/link";
import ValidatedForm from "@/components/ValidatedForm";
import { CONTACT_TOPICS } from "@/lib/forms";

export default function ContactView() {
  return (
    <section aria-labelledby="ct-h">
      <div className="article">
        <h1 id="ct-h" style={{ fontSize: "clamp(30px,4vw,42px)" }}>
          Contact &amp; corrections
        </h1>
        <p>
          Ask a question, report a correction, send accessibility feedback, or ask to see, correct or delete your information.{" "}
          <strong>Not for medical enquiries or emergencies</strong> — for an emergency call 000.
        </p>
        <div className="box">
          <ValidatedForm name="contactForm" done={<p style={{ margin: 0 }}><strong>Message sent.</strong> Our team will reply by email.</p>}>
            <form noValidate>
              <div className="form-grid">
                <div className="field" data-req=""><label htmlFor="ctName">Your name</label><input id="ctName" type="text" autoComplete="name" maxLength={120} required /><span className="error-msg">Please enter your name.</span></div>
                <div className="field" data-req=""><label htmlFor="ctEmail">Email</label><input id="ctEmail" type="email" autoComplete="email" maxLength={160} required /><span className="error-msg">Please enter a valid email address.</span></div>
                <div className="field" data-req=""><label htmlFor="ctTopic">What is it about?</label><select id="ctTopic" required defaultValue=""><option value="">Select…</option>{CONTACT_TOPICS.map((t) => <option key={t}>{t}</option>)}</select><span className="error-msg">Please choose a topic.</span></div>
                <div className="field"><label htmlFor="ctPage">Page or profile <span className="muted">(optional)</span></label><input id="ctPage" type="text" maxLength={300} aria-describedby="ctPageHint" /><span className="hint" id="ctPageHint">For corrections, the page address or surgeon&apos;s name.</span></div>
                <div className="field" data-req=""><label htmlFor="ctMsg">Message</label><textarea id="ctMsg" maxLength={2000} required aria-describedby="ctMsgHint" /><span className="hint" id="ctMsgHint">Please don&apos;t include medical details.</span><span className="error-msg">Please enter your message.</span></div>
                <p className="small muted" style={{ margin: 0 }}>We use these details only to deal with your message. <Link href="/privacy/">Privacy policy</Link></p>
                <button className="btn btn--primary" type="submit">Send message</button>
              </div>
            </form>
          </ValidatedForm>
        </div>
      </div>
    </section>
  );
}
