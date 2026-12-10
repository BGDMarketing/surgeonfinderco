export default function StatsDisclaimer({ idSuffix = "0" }: { idSuffix?: string }) {
  const hid = "disc-h" + idSuffix;
  return (
    <aside className="disclaimer" aria-labelledby={hid}>
      <h2 id={hid}>Important information and international disclaimer</h2>
      <ul>
        <li><strong>Information only.</strong> These statistics are general information drawn from published third-party research. They are not medical advice, a diagnosis or a recommendation for any treatment, and they don&apos;t predict what will happen to any individual.</li>
        <li><strong>Not an emergency service.</strong> In an emergency, call your local emergency number (000 in Australia, 911 in the US and Canada, 999 or 112 in the UK).</li>
        <li><strong>No regulator endorsement.</strong> No medical board, regulator or professional college has reviewed, approved or endorsed this page. SurgeonFinder.co does not endorse any practitioner, and these figures say nothing about the skill or outcomes of any surgeon or practice.</li>
        <li><strong>Population figures.</strong> Estimates vary by study design, definitions, country and year. Always check the original source before relying on a figure.</li>
      </ul>
      <h3>Check a practitioner&apos;s registration</h3>
      <ul>
        <li><strong>United States:</strong> physicians are licensed by state medical boards. Search the Federation of State Medical Boards&apos; free DocInfo tool (<a href="https://www.docinfo.org">docinfo.org</a>) or your state medical board.</li>
        <li><strong>United Kingdom:</strong> doctors must be registered with a licence to practise with the General Medical Council. Search the <a href="https://www.gmc-uk.org/registration-and-licensing/our-registers">GMC registers</a>.</li>
        <li><strong>Canada:</strong> physicians are licensed by the medical regulatory authority (College of Physicians and Surgeons) in their province or territory, such as the <a href="https://www.cpso.on.ca">CPSO</a> in Ontario or <a href="https://www.cpsbc.ca">CPSBC</a> in British Columbia. Search that college&apos;s public register.</li>
        <li><strong>Australia:</strong> medical practitioners are registered with the Medical Board of Australia through Ahpra. Search the <a href="https://www.ahpra.gov.au/Registration/Registers-of-Practitioners.aspx">Ahpra public register</a>.</li>
      </ul>
      <h3>Advertising standards we design to</h3>
      <p style={{ margin: 0 }}>This page is editorial content and isn&apos;t advertising for any practitioner. Where SurgeonFinder content relates to health services, it is designed with reference to the US Federal Trade Commission&apos;s truth-in-advertising rules, the UK GMC&apos;s guidance and the ASA&apos;s CAP Code, Canadian provincial college advertising standards, and Australia&apos;s Health Practitioner Regulation National Law (s133) and Ahpra advertising guidelines, including the ban on testimonials. A disclaimer alone doesn&apos;t make content compliant: each jurisdiction&apos;s rules are being reviewed by qualified legal advisers before launch.</p>
    </aside>
  );
}
