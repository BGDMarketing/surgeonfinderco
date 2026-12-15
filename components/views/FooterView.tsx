// Converted from the original prototype markup.
import Link from "next/link";

export default function FooterView() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Link href="/" className="logo" style={{ color: "#fff", marginBottom: "var(--s2)" }}>
              <svg width="36" height="36" aria-hidden="true">
                <use href="#sf-mark-rev"></use>
              </svg>
              <span className="logo__word" style={{ color: "#fff" }}>
                SurgeonFinder<span style={{ color: "#7FE0E0" }}>.co</span>
              </span>
            </Link>
            <p>The right expertise. The right connection.</p>
            <div className="emergency">
              <strong>Not an emergency service.</strong> SurgeonFinder does not provide medical advice. In an emergency, call 000.
            </div>
          </div>
          <div>
            <h2>Find Care</h2>
            <ul>
              <li>
                <Link href="/find-a-surgeon/">Find a Surgeon</Link>
              </li>
              <li>
                <Link href="/for-patients/">For Patients</Link>
              </li>
              <li>
                <Link href="/resources/">Patient guides</Link>
              </li>
              <li>
                <Link href="/stats/">Surgical stats hubs</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2>Professionals</h2>
            <ul>
              <li>
                <Link href="/for-surgeons/">For Surgeons</Link>
              </li>
              <li>
                <Link href="/referrals/">Referrals</Link>
              </li>
              <li>
                <Link href="/referrals/network/">Referral network</Link>
              </li>
              <li>
                <Link href="/advertise/">Advertise with us</Link>
              </li>
              <li>
                <Link href="/education/">Learn &amp; Train</Link>
              </li>
              <li>
                <Link href="/products/">Products</Link>
              </li>
              <li>
                <Link href="/lifestyle/">Lifestyle</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2>Trust</h2>
            <ul>
              <li>
                <Link href="/listing-policy/">Listing policy</Link>
              </li>
              <li>
                <Link href="/editorial-policy/">Editorial policy</Link>
              </li>
              <li>
                <Link href="/contact/">Corrections</Link>
              </li>
              <li>
                <Link href="/build-notes/">Accessibility</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2>Company</h2>
            <ul>
              <li>
                <Link href="/contact/">About</Link>
              </li>
              <li>
                <Link href="/contact/">Contact</Link>
              </li>
              <li>
                <Link href="/privacy/">Privacy</Link>
              </li>
              <li>
                <Link href="/privacy/">Terms</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer__legal">
          <p style={{ margin: "0" }}>
            Listing on SurgeonFinder.co is not an endorsement. Sponsored placements are labelled and do not indicate clinical quality.
          </p>
          <p style={{ margin: "0" }}>© 2026 SurgeonFinder.co</p>
        </div>
      </div>
    </footer>
  );
}
