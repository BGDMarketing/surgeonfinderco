import type { Guide, Source } from "./types";
/* New guides from the December 2026 content plan (Search Console clusters: knee, shoulder, meningioma, costs, choosing a surgeon).
   Original drafts, awaiting clinical review. Cost and waiting-time figures are dated and sourced; re-check them each year. */

export const EXTRA_REFS: Record<string, Source> = {
  aihw_chars: { t: "AIHW. Elective surgery: waiting times by patient characteristics (2024–25)", u: "https://www.aihw.gov.au/hospitals/topics/elective-surgery/waiting-times-by-patient-characteristics" },
  aihw_es: { t: "AIHW. Elective surgery (national summary, 2024–25)", u: "https://www.aihw.gov.au/hospitals/topics/elective-surgery" },
  aihw_dash: { t: "AIHW. Elective surgery dashboard: median waits by procedure and hospital", u: "https://www.aihw.gov.au/hospitals/dashboards/elective-surgery" },
  mcf: { t: "Australian Government Department of Health. Medical Costs Finder", u: "https://www.health.gov.au/resources/apps-and-tools/medical-costs-finder" },
  hcf_tkr: { t: "HCF. Knee replacement surgery: costs and what to expect (citing Medical Costs Finder, 2023–24)", u: "https://www.hcf.com.au/health-agenda/health-care/treatments-and-procedures/knee-replacement-surgery" },
  choice_gap: { t: "CHOICE. Private health insurance gap cover explained", u: "https://www.choice.com.au/money/insurance/health/articles/private-health-insurance-gap-cover-explained" },
  sa_ref: { t: "Services Australia. Referrals for specialist treatment", u: "https://www.servicesaustralia.gov.au/referrals-for-specialist-treatment" },
  mbs_ref: { t: "MBS Online. Quick reference guide for patients: referrals for specialist services (August 2026)", u: "https://www.mbsonline.gov.au/internet/mbsonline/publishing.nsf/650f3eec0dfb990fca25692100069854/dfc435a13f2c981dca258e4800828155/$FILE/PDF%20version%20-%20QRG%20for%20Patients%20-%20Referrals%20for%20specialist%20services.pdf" },
  mba_surgeon: { t: "Medical Board of Australia. FAQ: protection of the title 'surgeon'", u: "https://www.medicalboard.gov.au/Codes-Guidelines-Policies/FAQ/FAQ-Protection-of-the-title-surgeon.aspx" },
  oi_uni: { t: "OrthoInfo (AAOS). Unicompartmental (partial) knee replacement", u: "https://www.orthoinfo.org/en/treatment/unicompartmental-knee-replacement/" },
  oi_shoulder_repl: { t: "OrthoInfo (AAOS). Shoulder joint replacement", u: "https://www.orthoinfo.org/bodypart/shoulder/shoulder-joint-replacement" },
  phgov_wait: { t: "privatehealth.gov.au. Waiting periods", u: "https://www.privatehealth.gov.au/health_insurance/howitworks/waiting_periods.htm" },
  oi_rc_surg2: { t: "OrthoInfo (AAOS). Rotator cuff tears: surgical treatment options", u: "https://www.orthoinfo.org/en/treatment/rotator-cuff-tears-surgical-treatment-options/" },
};

export const EXTRA_GUIDES: Guide[] = [
/* ---------- Knee replacement: costs, waits, choices ---------- */
{slug:"knee-replacement-cost-australia",cat:"Costs & cover",kw:"knee replacement cost australia",title:"Knee replacement cost in Australia: private, public and without insurance",
sum:"What a knee replacement costs in Australia, what Medicare and private health insurance pay, and how to find out your own out-of-pocket cost before surgery.",
s:[
["The short answer",`<p>As a public patient in a public hospital, a knee replacement is covered by Medicare and costs you nothing for the surgery and hospital stay, but you may wait many months [hgov_costs] [aihw_chars]. As a private patient with hospital cover, most people pay something towards specialists' fees: in 2023–24 the typical out-of-pocket amount for specialists' fees was about $1,000, and that figure excludes hospital excess and other costs [hcf_tkr]. Without insurance in a private hospital, you pay the hospital, surgeon, anaesthetist and implant costs yourself, less the Medicare rebate on the doctors' fees.</p>`],
["What makes up the bill",`<div class="table-wrap"><table><thead><tr><th>Cost</th><th>Public patient</th><th>Private patient with hospital cover</th><th>Private, no insurance</th></tr></thead><tbody>
<tr><td>Surgeon's fee</td><td>Covered</td><td>Medicare pays 75% of the schedule fee; your fund pays the rest of the schedule fee or more under a gap scheme; you pay any gap [phgov]</td><td>You pay; Medicare rebates 75% of the schedule fee</td></tr>
<tr><td>Anaesthetist and assistant</td><td>Covered</td><td>As above — separate gaps possible</td><td>You pay; partial Medicare rebate</td></tr>
<tr><td>Hospital accommodation and theatre</td><td>Covered</td><td>Covered by your fund, less your excess</td><td>You pay in full</td></tr>
<tr><td>Prosthesis (implant)</td><td>Covered</td><td>Usually covered for listed implants</td><td>You pay in full</td></tr>
<tr><td>Physio and rehab after discharge</td><td>Public outpatient services</td><td>Depends on extras or hospital cover</td><td>You pay</td></tr>
</tbody></table></div>`],
["How to find your own cost",`<ul><li>Ask the surgeon's rooms for a written quote with the MBS item numbers, and ask whether they will bill under your fund's gap scheme.</li><li>Call your health fund with those item numbers and the hospital name to confirm what they pay and your excess.</li><li>Ask the anaesthetist's practice for their fee separately — it is often a separate bill.</li><li>Compare typical fees and out-of-pocket costs for your area on the government's Medical Costs Finder [mcf].</li></ul>`],
["Going public instead",`<p>Public patients pay nothing for treatment in a public hospital, but cannot choose their surgeon and usually wait longer [hgov_costs]. In 2024–25, half of patients waiting for a total knee replacement in public hospitals were admitted within about 242 days, and First Nations patients waited longer [aihw_chars]. See <a href="/resources/patient-guides/knee-replacement-waiting-times-australia/">knee replacement waiting times in Australia</a>.</p>`],
["Gap schemes and no-gap surgeons",`<p>Many funds have gap schemes. Under a "no gap" arrangement you pay nothing for the doctor's fee; under a "known gap" arrangement the gap is usually capped at a set amount, often up to $500 [choice_gap]. Surgeons decide case by case whether to bill under these arrangements, so ask before you book.</p>`]],
refs:["hgov_costs","phgov","hcf_tkr","mcf","aihw_chars","choice_gap"],
q:["What is your fee, and which MBS item numbers apply?","Will you bill under my fund's gap scheme?","Who else will bill me — anaesthetist, assistant, hospital?","What will rehabilitation cost after I go home?"]},

{slug:"knee-replacement-waiting-times-australia",cat:"Costs & cover",kw:"knee replacement waiting list australia",title:"Knee replacement waiting times in Australia (public hospitals)",
sum:"Total knee replacement has one of the longest public waiting lists in Australia. Here is how long people wait, why, and what your options are.",
s:[
["How long is the wait?",`<p>In 2024–25, half of non-Indigenous patients on public waiting lists for a total knee replacement were admitted within 242 days, and half of First Nations patients within 294 days [aihw_chars]. By comparison, half of all elective surgery patients were admitted within 45 days [aihw_es].</p>`],
["Why knee replacement waits are long",`<p>Knee replacement is a common, planned operation. Public hospitals prioritise patients by clinical urgency category, so planned joint replacements often wait behind more urgent surgery.</p>`],
["Waits vary by hospital and state",`<p>Waiting times differ a lot between hospitals. The AIHW publishes median waits by procedure and by hospital, so you can compare hospitals near you [aihw_dash].</p>`],
["Your options while you wait",`<ul><li>Keep up non-surgical care — exercise, weight management and pain relief are recommended first-line care for knee osteoarthritis [acsqhc].</li><li>Tell your GP if your pain or function gets worse; they can ask for your urgency category to be reviewed.</li><li>Ask about other public hospitals with shorter waits.</li><li>Consider private treatment if you have hospital cover, or self-funding — see <a href="/resources/patient-guides/knee-replacement-cost-australia/">knee replacement costs</a>.</li></ul>`]],
refs:["aihw_chars","aihw_es","aihw_dash","acsqhc"],
q:["What urgency category am I in?","Which nearby hospitals have shorter waits?","What should I do if my knee gets worse while I wait?"]},

{slug:"total-vs-partial-knee-replacement",cat:"Knee",kw:"partial vs total knee replacement",title:"Total vs partial knee replacement: which is right for you?",
sum:"A partial knee replacement replaces only the worn part of the knee. It suits some people with arthritis in one area, but not everyone.",
s:[
["The difference",`<p>A total knee replacement resurfaces the whole joint. A partial (unicompartmental) knee replacement replaces only one compartment — usually the inner or outer side — and keeps healthy bone, cartilage and ligaments [oi_uni].</p>`],
["Who suits a partial replacement",`<p>Partial replacement suits people whose arthritis is limited to one compartment, with pain mainly in that area and good ligaments and movement. People with pain throughout the knee, inflammatory arthritis, marked stiffness or ligament damage usually do better with a total replacement [oi_uni].</p>`],
["Pros and cons",`<div class="table-wrap"><table><thead><tr><th></th><th>Partial</th><th>Total</th></tr></thead><tbody>
<tr><td>Recovery</td><td>Usually quicker, with less pain and blood loss [oi_uni]</td><td>Longer</td></tr>
<tr><td>Feel</td><td>May feel more natural, as more of the knee is kept [oi_uni]</td><td>Very reliable pain relief</td></tr>
<tr><td>Further surgery</td><td>More likely later if arthritis spreads to other parts of the knee [oi_uni]</td><td>Lower revision rates in registry data [aoanjrr]</td></tr>
</tbody></table></div>`],
["Australian registry data",`<p>The Australian Orthopaedic Association National Joint Replacement Registry tracks how long knee replacements last. Ask your surgeon how their chosen implant performs in the registry [aoanjrr].</p>`]],
refs:["oi_uni","aoanjrr"],
q:["Is my arthritis in one compartment or throughout the knee?","How many partial replacements do you do?","What is the registry revision rate for the implant you'd use?"]},

/* ---------- ACL ---------- */
{slug:"acl-reconstruction-cost-australia",cat:"Costs & cover",kw:"acl reconstruction cost australia",title:"ACL reconstruction cost in Australia",
sum:"What an ACL reconstruction costs in Australia as a public or private patient, and how to get a clear quote.",
s:[
["Public or private?",`<p>As a public patient in a public hospital, ACL reconstruction is covered by Medicare at no cost, though waiting times can be long and you can't choose your surgeon [hgov_costs]. As a private patient, Medicare pays 75% of the schedule fee for doctors' services and your health fund covers the hospital, but you may pay a gap for the surgeon and anaesthetist [phgov].</p>`],
["What you may pay",`<ul><li><strong>Surgeon, assistant and anaesthetist fees</strong>, less Medicare and fund benefits</li><li><strong>Hospital excess</strong> on your policy</li><li><strong>MRI</strong> — Medicare rebates apply to some knee MRIs when referred by a specialist</li><li><strong>Physiotherapy</strong> for 9–12 months of rehabilitation, which is usually claimed through extras cover</li><li><strong>Brace</strong>, if your surgeon uses one</li></ul>`],
["Typical costs in your area",`<p>The government's Medical Costs Finder lists typical specialist fees and out-of-pocket costs for knee reconstruction across Australia [mcf]. Use it to check whether a quote is in the usual range.</p>`],
["Sports, work and road injuries",`<p>If you were injured at work, costs may be covered by workers' compensation once your claim is accepted; ask your insurer to approve surgery before booking [wcq_approve] [sira].</p>`]],
refs:["hgov_costs","phgov","mcf","wcq_approve","sira"],
q:["What is the total quote, including anaesthetist and assistant?","Do you bill under my fund's gap scheme?","How much physio will I need, and for how long?"]},

{slug:"acl-graft-types",cat:"Sports injuries",kw:"acl graft types",title:"ACL graft types: hamstring, patellar tendon or quadriceps?",
sum:"An ACL reconstruction replaces the torn ligament with a graft. Here are the main options and how surgeons choose between them.",
s:[
["What a graft is",`<p>A torn ACL is not usually stitched back together. Instead it is reconstructed with a graft — a piece of tendon placed where the ACL was [oi_acl].</p>`],
["The main choices",`<div class="table-wrap"><table><thead><tr><th>Graft</th><th>Taken from</th><th>Points to discuss</th></tr></thead><tbody>
<tr><td>Hamstring tendon</td><td>Your own hamstring tendons</td><td>Smaller incision; widely used</td></tr>
<tr><td>Patellar tendon (bone–tendon–bone)</td><td>The middle third of your own patellar tendon</td><td>Strong bone-to-bone healing; can cause pain when kneeling</td></tr>
<tr><td>Quadriceps tendon</td><td>Your own quadriceps tendon</td><td>Increasingly used; suitable in primary and revision surgery</td></tr>
<tr><td>Allograft</td><td>A donor</td><td>No second wound; generally avoided in young athletes because of higher failure rates</td></tr>
</tbody></table></div>`],
["How the choice is made",`<p>Your surgeon will consider your age, sport, previous surgery, knee anatomy and their own experience. Rehabilitation and returning to sport only when you pass objective tests reduce the risk of re-injury more than the graft choice alone [grindem] [aaos_acl_cpg].</p>`]],
refs:["oi_acl","aaos_acl_cpg","grindem"],
q:["Which graft do you recommend for me, and why?","What are the downsides of that graft?","What tests will decide when I can return to sport?"]},

/* ---------- Shoulder ---------- */
{slug:"rotator-cuff-surgery-or-physio",cat:"Shoulder",kw:"rotator cuff tear surgery or physio",title:"Rotator cuff tear: surgery or physiotherapy?",
sum:"Many rotator cuff tears improve with physiotherapy. Here is when surgery is more likely to be recommended.",
s:[
["Start with non-surgical care",`<p>Surgery is usually considered when pain doesn't improve with non-surgical treatment such as physiotherapy, activity changes and pain relief [oi_rc_surg2].</p>`],
["When surgery is more likely",`<ul><li>Symptoms lasting 6 to 12 months despite good non-surgical care</li><li>A large tear (over 3 cm) with good-quality surrounding tendon</li><li>Significant weakness or loss of shoulder function</li><li>A tear caused by a recent, acute injury</li><li>Very active people who rely on overhead work or sport</li></ul><p>These are the signs that favour surgery in AAOS patient guidance [oi_rc_surg2].</p>`],
["What recovery from repair involves",`<p>After repair, the arm is usually kept in a sling for 4 to 6 weeks. Strengthening starts at around 8 to 12 weeks, and most people have functional movement and strength by 4 to 6 months [oi_rc_surg2]. See <a href="/resources/patient-guides/rotator-cuff-repair/">rotator cuff repair</a>.</p>`]],
refs:["oi_rc_surg2","oi_rc_faq"],
q:["How big is my tear, and is it getting bigger?","What would physio aim to achieve, and for how long should I try it?","What happens to the tear if I don't have surgery?"]},

{slug:"shoulder-replacement-recovery",cat:"Recovery & aftercare",kw:"shoulder replacement recovery",title:"Shoulder replacement recovery: a week-by-week guide",
sum:"What to expect in the weeks after a shoulder replacement, from the sling to driving and everyday tasks.",
s:[
["In hospital",`<p>Most people go home the day after surgery, and some go home the same day. People with other health conditions or little help at home may stay longer [oi_shoulder_repl].</p>`],
["Weeks 0–6: protect the shoulder",`<ul><li><strong>Sling:</strong> usually 2 to 6 weeks, depending on the surgery and your surgeon's preference [oi_shoulder_repl].</li><li><strong>Exercises:</strong> gentle exercises start soon after surgery, often 2 to 3 sessions a day at home for a month or more.</li><li><strong>Lifting:</strong> nothing heavier than a glass of water for 2 to 6 weeks, and avoid reaching out to the side or behind your body for the first 6 weeks.</li><li><strong>Driving:</strong> not for 2 to 6 weeks.</li></ul>`],
["Everyday tasks",`<p>Eating, dressing and grooming are usually possible within about 2 weeks. Many people need help with bathing, cooking and laundry for a few weeks, and some pain at night is common [oi_shoulder_repl].</p>`],
["Longer term",`<p>The first 2 to 6 weeks matter most, and following your home program closely makes the biggest difference. Contact sports and repetitive heavy lifting are usually avoided permanently [oi_shoulder_repl].</p>`]],
urgent:"Contact your surgeon or go to an emergency department if you have fever, increasing redness or wound discharge, calf pain or swelling, or sudden shortness of breath.",
refs:["oi_shoulder_repl","oi_rtsa"],
q:["How long will I wear the sling?","When can I drive and return to work?","Which movements must I avoid, and for how long?"]},

{slug:"sling-after-shoulder-surgery",cat:"Recovery & aftercare",kw:"how long to wear sling after shoulder surgery",title:"How long do you wear a sling after shoulder surgery?",
sum:"Sling time depends on the operation. Here are typical ranges for common shoulder surgeries.",
s:[
["Typical sling times",`<div class="table-wrap"><table><thead><tr><th>Operation</th><th>Usual sling time</th></tr></thead><tbody>
<tr><td>Rotator cuff repair</td><td>4 to 6 weeks, without using the arm [oi_rc_surg2]</td></tr>
<tr><td>Shoulder replacement</td><td>2 to 6 weeks [oi_shoulder_repl]</td></tr>
<tr><td>Shoulder stabilisation for dislocation</td><td>Several weeks; your surgeon will give a specific time [oi_instab]</td></tr>
</tbody></table></div><p>Your surgeon's instructions always come first — tissue quality and the type of repair change the timing [oi_rc_surg2].</p>`],
["Why the sling matters",`<p>After a repair, the tendon or ligament needs time to heal to bone. Using the arm too early can pull the repair apart.</p>`],
["Tips for sling weeks",`<ul><li>Sleep propped up — many people find a recliner more comfortable.</li><li>Wear loose, front-opening tops.</li><li>Do the elbow, wrist and hand exercises you are given to prevent stiffness.</li></ul>`]],
refs:["oi_rc_surg2","oi_shoulder_repl","oi_instab"],
q:["Exactly how long should I wear the sling, and can I take it off to shower?","Which exercises can I do in the sling?","When will physiotherapy start?"]},

/* ---------- Meningioma ---------- */
{slug:"meningioma-radiosurgery-vs-surgery",cat:"Brain tumours",kw:"meningioma radiosurgery vs surgery",title:"Meningioma: radiosurgery or surgery?",
sum:"Stereotactic radiosurgery and surgery are both used for meningiomas. They work differently and suit different tumours.",
s:[
["Two different aims",`<p>Surgery aims to remove the tumour and relieve pressure straight away, and gives tissue for grading. Stereotactic radiosurgery delivers a focused, high dose of radiation in one or a few sessions to stop the tumour growing; it does not remove it [icm] [isrs].</p>`],
["When radiosurgery may suit",`<p>An international guideline supports radiosurgery for small-to-medium benign meningiomas, particularly where surgery would be risky, such as deep tumours or tumours near important nerves and blood vessels, with high rates of tumour control in published studies [isrs].</p>`],
["When surgery is usually preferred",`<ul><li>Larger tumours, or tumours causing significant pressure or swelling in the brain</li><li>Tumours causing symptoms that need quick relief</li><li>When the diagnosis is uncertain and tissue is needed</li></ul><p>Treatment choices are usually made by a multidisciplinary team [icm].</p>`],
["Watch and wait",`<p>Many small meningiomas without symptoms are monitored with regular scans instead. See <a href="/resources/patient-guides/when-should-a-meningioma-be-removed/">when should a meningioma be removed</a>.</p>`]],
refs:["isrs","icm","nakasu"],
q:["Is my tumour suitable for radiosurgery?","What are the risks of each option in my case?","Will a multidisciplinary team review my scans?"]},

/* ---------- Choosing a surgeon, referrals, costs ---------- */
{slug:"do-i-need-a-referral-to-see-a-surgeon",cat:"About surgeons",kw:"do i need a referral to see a surgeon",title:"Do I need a referral to see a surgeon in Australia?",
sum:"You need a valid referral to claim Medicare rebates for a specialist. Here is how long referrals last and when you need a new one.",
s:[
["Why you need a referral",`<p>A referral lets Medicare pay a rebate for specialist services. Without a valid referral, you can still see a surgeon privately, but you won't get the Medicare rebate for the consultation.</p>`],
["How long a referral lasts",`<ul><li><strong>From a GP:</strong> usually 12 months, counted from your first appointment with the specialist, not the date it was written [sa_ref]. A GP can make it shorter, longer or indefinite [mbs_ref].</li><li><strong>From another specialist:</strong> up to 3 months, or longer if you are admitted to hospital [mbs_ref].</li></ul>`],
["One referral, one specialist",`<p>A referral is valid only for the specialist who accepts it. To get a second opinion from another surgeon, you need a new referral [mbs_ref].</p>`],
["What to bring",`<p>Bring the referral, imaging reports (and the images if you have them), your medication list and your Medicare and health fund cards.</p>`]],
refs:["sa_ref","mbs_ref"],
q:["Is my referral still valid?","Do you need my images as well as the reports?","Who should send you the referral letter?"]},

{slug:"surgery-gap-fees-explained",cat:"Costs & cover",kw:"what is a gap fee surgery",title:"Surgery gap fees explained: Medicare, health funds and out-of-pocket costs",
sum:"Why you can still pay for surgery with private health insurance, and how to reduce or avoid a gap.",
s:[
["What a gap is",`<p>For in-hospital medical services as a private patient, Medicare pays 75% of the schedule fee. Your health fund pays at least the remaining 25%. If your surgeon charges more than the schedule fee, the difference is your out-of-pocket cost — the "gap" [phgov].</p>`],
["No-gap and known-gap schemes",`<p>Health funds run gap schemes. With "no gap" billing you pay nothing for the doctor's fee; with "known gap" billing the gap is limited, usually to a maximum of $500 [choice_gap]. Each doctor decides whether to use the scheme for each patient.</p>`],
["Other costs to expect",`<ul><li>Your policy's hospital excess</li><li>Separate bills from the anaesthetist and surgical assistant</li><li>Specialist consultations in the rooms, which health insurance doesn't cover [choice_gap]</li><li>Imaging and tests</li></ul>`],
["How to avoid surprises",`<p>Ask for informed financial consent — a written estimate of fees — before surgery, check it with your fund, and compare typical costs on the Medical Costs Finder [mcf].</p>`]],
refs:["phgov","choice_gap","mcf","hgov_costs"],
q:["Will you bill under my fund's gap scheme?","Can I have a written estimate of all fees?","Who else will send me a bill?"]},

{slug:"surgery-without-private-health-insurance",cat:"Costs & cover",kw:"surgery without private health insurance australia",title:"Having surgery without private health insurance in Australia",
sum:"Your options if you need an operation and don't have hospital cover: public hospital care, self-funding, and what to ask.",
s:[
["Public hospital care is free",`<p>As a Medicare-eligible public patient in a public hospital, you pay nothing for treatment, but you can't choose your surgeon and may wait for planned surgery [hgov_costs] [bhvic].</p>`],
["How long the wait may be",`<p>In 2024–25, half of patients on public elective surgery lists were admitted within 45 days, but waits are much longer for some operations such as knee replacement [aihw_es] [aihw_chars].</p>`],
["Self-funding in a private hospital",`<p>You can pay for private treatment yourself. You'll pay the hospital, theatre and implant costs in full, and the doctors' fees less the Medicare rebate. Ask for an all-inclusive quote from the surgeon and hospital before booking [bhvic].</p>`],
["Buying insurance now",`<p>New hospital cover has waiting periods of up to 12 months for pre-existing conditions (two months for most other hospital treatment), so it rarely helps for an operation you already need [phgov_wait].</p>`]],
refs:["hgov_costs","bhvic","aihw_es","aihw_chars","phgov_wait"],
q:["How long is the public waiting list for my operation here?","What would the total cost be as a self-funded patient?","Is a different public hospital faster?"]},

{slug:"how-to-check-a-surgeons-registration",cat:"About surgeons",kw:"how to check a surgeon is qualified australia",title:"How to check a surgeon's registration and qualifications in Australia",
sum:"Who can call themselves a surgeon, and how to check a doctor's registration and specialty in two minutes.",
s:[
["'Surgeon' is a protected title",`<p>Since September 2023, only doctors with specialist registration in surgery, obstetrics and gynaecology, or ophthalmology can call themselves a "surgeon", including "cosmetic surgeon" [mba_surgeon].</p>`],
["Check the Ahpra register",`<ol><li>Search the doctor's name on the Ahpra public register [ahpra_reg].</li><li>Check their registration type includes <strong>specialist registration</strong> and the specialty, for example orthopaedic surgery.</li><li>Look for any conditions, undertakings or reprimands listed.</li></ol>`],
["What FRACS means",`<p>FRACS means Fellow of the Royal Australasian College of Surgeons — the qualification awarded after completing the college's surgical training program [racs_ortho].</p>`],
["What registration doesn't tell you",`<p>Registration confirms training and the right to practise. It doesn't tell you how often a surgeon does your operation, so ask that at your consultation.</p>`]],
refs:["mba_surgeon","ahpra_reg","racs_ortho"],
q:["How many of these operations do you do each year?","Which hospital will I have surgery in?","Who will be involved in my care?"]},
];
