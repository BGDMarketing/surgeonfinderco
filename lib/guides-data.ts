import { EXTRA_GUIDES, EXTRA_REFS } from "./guides-extra";
import type { Guide, Source } from "./types";
/* SurgeonFinder.co patient guide library — original drafts, awaiting clinical review.
   Each guide: slug, cat, title, sum (summary), urgent (optional red-flag notice), s (sections: [heading, html]), q (questions to ask). */
export const SF_GUIDES: Guide[] = [
/* ===================== KNEE ===================== */
{slug:"signs-you-need-knee-surgery",cat:"Knee",title:"Signs you might need knee surgery",
sum:"Most knee problems get better without an operation. These are the signs that it may be time to talk to a surgeon.",
s:[
["Surgery is rarely the first step",`<p>Many knee problems, including most sprains, tendon pain and early arthritis, improve with time, physiotherapy, weight management and changes to activity. For knee osteoarthritis, Australian national guidance says non-surgical care should come first and surgery should be a last resort [acsqhc_news].</p>`],
["Signs worth discussing with your GP",`<ul><li><strong>Locking or catching:</strong> the knee gets stuck and you have to wiggle it free. This can point to a torn meniscus or loose fragment [oi_meniscus].</li><li><strong>Giving way:</strong> the knee buckles during turning or stepping, often after a ligament injury [oi_acl].</li><li><strong>Pain that persists</strong> despite several months of good non-surgical care [acsqhc].</li><li><strong>Pain at night or at rest</strong> that disturbs your sleep.</li><li><strong>Changing shape</strong>, such as a knee that becomes more bow-legged or knock-kneed.</li><li><strong>Daily life is limited:</strong> walking, stairs, work or sleep are affected.</li></ul>`],
["What happens next",`<p>Your GP may arrange an X-ray or MRI and refer you to an orthopaedic surgeon. A specialist consultation is a conversation about options. It doesn't commit you to surgery.</p>`]],
refs:["acsqhc", "acsqhc_news", "oi_acl", "oi_meniscus"],
q:["What happens if I wait or don't have surgery?","Which non-surgical options haven't I tried yet?","What would surgery aim to fix?"]},

{slug:"knee-surgery-injuries",cat:"Knee",title:"Knee injuries that may need surgery",
sum:"An overview of common knee injuries, and which ones are more likely to need an operation.",
urgent:"Go to an emergency department if you can't bear any weight, the knee is obviously deformed, your foot is cold or numb, or you can't straighten your leg at all after a fall.",
s:[
["Often managed without surgery",`<ul><li><strong>MCL sprains</strong> (inner side of the knee) usually heal with a brace and rehabilitation.</li><li><strong>Many meniscus tears</strong>, especially wear-related tears in older adults.</li><li><strong>First-time kneecap dislocations</strong>, which are usually treated first with exercises and bracing [oi_kneecap].</li></ul>`],
["More likely to need surgery",`<ul><li><strong>ACL tears</strong>, especially when combined with other knee injuries [oi_acl], or in people returning to pivoting sports.</li><li><strong>Multi-ligament injuries</strong>, such as a posterolateral corner injury combined with a cruciate tear [healio_plc].</li><li><strong>Repairable meniscus tears</strong>, particularly in younger people [oi_meniscus].</li><li><strong>Tendon ruptures</strong> of the quadriceps or patellar tendon. A complete quadriceps tendon tear almost always needs surgery, and repair works better when it's done soon after the injury [oi_quad].</li><li><strong>Fractures</strong> that affect the joint surface or are displaced.</li><li><strong>Recurrent kneecap dislocation</strong> [oi_kneecap].</li></ul>`],
["Why early assessment helps",`<p>Some injuries are best repaired within weeks. If your knee is badly swollen, unstable or you can't use it normally after an injury, see your GP promptly.</p>`]],
refs:["oi_acl", "oi_meniscus", "oi_kneecap", "oi_quad", "healio_plc"],
q:["Which structures are injured, and how badly?","Is there a time window for treatment?","What does rehabilitation involve with and without surgery?"]},

{slug:"sore-knee-cap",cat:"Knee",title:"Sore kneecap: common causes and what helps",
sum:"Pain around or behind the kneecap is very common. Here's what usually causes it and when to get it checked.",
s:[
["Common causes",`<ul><li><strong>Patellofemoral pain:</strong> aching around the front of the knee, often worse on stairs, squatting or after sitting for a long time. Often linked to overuse or a sudden increase in activity [oi_pfps].</li><li><strong>Patellar tendinopathy:</strong> pain just below the kneecap, linked to jumping and running.</li><li><strong>Cartilage softening</strong> behind the kneecap (chondromalacia patella) or arthritis [oi_pfps].</li><li><strong>Kneecap instability:</strong> the kneecap slips partly or fully out of its groove [oi_kneecap].</li></ul>`],
["What usually helps",`<p>Most kneecap pain responds to a physiotherapy program that strengthens the hip and thigh muscles and gradually builds tolerance, along with temporarily reducing aggravating activities. Most patellofemoral pain can be treated without surgery, and surgery is very rarely needed [oi_pfps].</p>`],
["When to see a doctor",`<p>See your GP if the pain persists beyond a few weeks, the knee swells, locks or gives way, or the kneecap has moved out of place.</p>`]],
refs:["oi_pfps", "oi_kneecap"],
q:["What's the likely cause of my pain?","Do I need imaging?","Which activities should I modify, and for how long?"]},

{slug:"knee-replacement-materials",cat:"Knee",title:"What are knee replacements made of?",
sum:"A plain-English guide to the metals, plastics and fixation methods used in knee replacements.",
s:[
["The main parts",`<ul><li><strong>Thigh-bone (femoral) component:</strong> a metal alloy, typically titanium- or cobalt-chromium-based [oi_implants].</li><li><strong>Shin-bone (tibial) component:</strong> a metal tray, often titanium or cobalt-chromium.</li><li><strong>Plastic insert:</strong> medical-grade polyethylene that sits between the metal parts and acts as the gliding surface [oi_implants].</li><li><strong>Kneecap button:</strong> a polyethylene surface used in some operations.</li></ul>`],
["Cemented or cementless",`<p>Components are either fixed with bone cement or designed for bone to grow into a textured or coated surface. Cemented fixation is the most common [oi_implants]. Your surgeon will choose based on your bone quality and the implant system.</p>`],
["Metal sensitivity",`<p>If you have a known metal allergy, tell your surgeon. Some implants use ceramics or ceramic/metal mixtures such as oxidized zirconium [oi_implants].</p>`],
["How implants are tracked",`<p>In Australia, the national joint replacement registry tracks how implants perform over time [aoanjrr]. You can ask your surgeon which implant they plan to use and how it has performed.</p>`]],
refs:["oi_implants", "aoanjrr"],
q:["Which implant do you plan to use, and why?","Will it be cemented or cementless?","How has this implant performed in the registry?"]},

{slug:"how-long-does-knee-replacement-surgery-take",cat:"Knee",title:"How long does knee replacement surgery take?",
sum:"What to expect on the day, from arrival to the ward.",
s:[
["The operation itself",`<p>A total knee replacement often takes about two hours, followed by one to three hours in the recovery room [resurgens]. More complex or revision surgery can take longer.</p>`],
["Your whole day",`<p>Expect to spend longer at the hospital than the operation itself: admission, anaesthetic preparation, the surgery, then time in recovery before you go to the ward. Family members are often told to expect a wait of several hours.</p>`],
["Time in hospital",`<p>A hospital stay typically lasts one to four days, and some people have their knee replacement as an outpatient and go home the same day [oi_tkr_act]. You'll usually be encouraged to stand and walk, with help, within a day of surgery.</p>`]],
refs:["resurgens", "oi_tkr_act"],
q:["How long will the operation take in my case?","Which type of anaesthetic do you recommend?","How long should I expect to stay in hospital?"]},

{slug:"best-time-of-year-for-knee-replacement",cat:"Knee",title:"Is there a best time of year for a knee replacement?",
sum:"There's no medically 'best' season, but a few practical factors can make recovery easier.",
s:[
["What matters more than the season",`<ul><li><strong>Support at home</strong> for the first few weeks.</li><li><strong>Time off work</strong> and leave arrangements.</li><li><strong>Waiting lists</strong> and private health waiting periods.</li><li><strong>Being ready:</strong> managing weight, blood sugar and smoking before surgery. Australian guidance highlights weight management and exercise as first-line care for knee osteoarthritis [acsqhc_news].</li></ul>`],
["Seasonal considerations",`<p>Some people prefer cooler months, when heat-related swelling is less of an issue and they're less likely to miss summer activities. Others prefer warmer months for outdoor walking and fewer slippery surfaces. In Queensland's heat, keeping cool can help with comfort and swelling.</p>`],
["Plan for the full recovery",`<p>Expect a hospital stay of one to four days [oi_tkr_act], at least six weeks before driving, and several months or longer to fully recover [nhs_wales_tkr]. Think about what you'd like to be doing in six months' time when you choose a date.</p>`]],
refs:["oi_tkr_act", "nhs_wales_tkr", "acsqhc_news"],
q:["How long before I can drive, work and travel?","What should I do to prepare in the months before?","How long is the wait for surgery?"]},

{slug:"knee-replacement-infection",cat:"Knee",title:"Knee replacement infection: signs and treatment",
sum:"Infection after a knee replacement is uncommon, but it's important to know the signs.",
urgent:"Contact your surgeon's rooms or hospital the same day if your wound is leaking, increasingly red or hot, or you develop a fever after knee replacement surgery.",
s:[
["How common is it?",`<p>Infection affects a small minority of knee replacements, about 1 in 100 hip or knee replacements [utah_infect]. It can happen in the weeks after surgery or even years later [oi_infect].</p>`],
["Warning signs",`<ul><li>Pain that is getting worse rather than better</li><li>Increasing redness, warmth or swelling around the knee</li><li>Wound drainage or a wound that won't heal</li><li>Fever, chills or feeling generally unwell</li></ul><p class="small muted">Warning signs from OrthoInfo [oi_infect_vid].</p>`],
["How it's treated",`<p>Treatment depends on timing and severity. It may include antibiotics, surgery to wash out the joint and exchange the plastic insert, or revision surgery in one or two stages. Late infections usually need staged surgery [oi_infect].</p>`],
["Lowering the risk",`<p>Good blood sugar control, stopping smoking, treating skin problems before surgery and following wound-care instructions all help. Ask your surgeon whether you need antibiotics before future dental or medical procedures.</p>`]],
refs:["utah_infect", "oi_infect", "oi_infect_vid"],
q:["What wound-care steps should I follow?","Who should I contact out of hours?","Do I need antibiotics before dental work?"]},

/* ===================== SPORTS INJURIES ===================== */
{slug:"knee-popped-out-of-place-and-back-in",cat:"Sports injuries",title:"My knee popped out of place and back in. What now?",
sum:"That sensation is often the kneecap dislocating and relocating. Here's what to do and what to expect.",
urgent:"Seek urgent care if the knee stays out of place, looks deformed, you can't bear weight, or your foot feels numb or cold.",
s:[
["What it usually means",`<p>When people say their knee "popped out and back in", it's often the kneecap (patella) sliding out of its groove and then relocating, which can happen on its own [oi_kneecap]. It can also be a sign of a ligament injury such as an ACL tear [oi_acl].</p>`],
["In the first few days",`<ul><li>Rest, ice and elevate the leg to reduce swelling.</li><li>Use crutches if it hurts to walk.</li><li>See your GP, who may arrange an X-ray or MRI to check for ligament or cartilage damage.</li></ul>`],
["Treatment",`<p>For a first-time dislocation, doctors usually recommend non-surgical treatment such as exercises and bracing [oi_kneecap], with physiotherapy to strengthen the muscles that support the kneecap. Surgery may be considered if a piece of cartilage or bone has broken off, or if the kneecap keeps dislocating. Recurrent instability is often corrected with surgery [oi_kneecap], and MPFL reconstruction is one common option.</p>`]],
refs:["oi_kneecap", "oi_acl"],
q:["Was it my kneecap or a ligament?","Is there any cartilage or bone damage?","What's my risk of it happening again?"]},

{slug:"acl-tear-without-surgery",cat:"Sports injuries",title:"Can an ACL tear heal without surgery?",
sum:"Some people do well with rehabilitation alone. Whether that's right for you depends on your knee, your goals and your sport.",
s:[
["Will the ACL heal by itself?",`<p>Most ACL injuries are complete or near-complete tears [oi_acl], and a fully torn ACL usually doesn't heal back to normal by itself. But many people can build enough muscle strength and control that the knee works well without one.</p>`],
["Who may do well without surgery",`<ul><li>People who don't plan to return to pivoting or cutting sports such as football, netball or basketball</li><li>People whose knee doesn't keep giving way after rehabilitation</li><li>People without other injuries that need repair</li></ul>`],
["What rehabilitation involves",`<p>A structured program, usually guided by a physiotherapist over several months, focuses on strength, balance and movement control. For an isolated ACL tear, the American Academy of Orthopaedic Surgeons recommends 12 weeks of non-operative treatment and, if appropriate, surgery within five months [oi_acl].</p>`],
["The risk of waiting",`<p>If the knee keeps giving way, it can damage the meniscus and cartilage; delaying treatment is linked to more meniscus and cartilage injuries [oi_acl]. Repeated instability is a common reason to reconsider surgery.</p>`]],
refs:["oi_acl"],
q:["Am I a good candidate for rehabilitation first?","What would make you recommend surgery later?","Which activities should I avoid while I decide?"]},

{slug:"acl-tear-surgery",cat:"Sports injuries",title:"ACL reconstruction surgery explained",
sum:"What ACL reconstruction involves, the graft options and what to expect.",
s:[
["What the operation does",`<p>A torn ACL is generally reconstructed rather than repaired [oi_acl]. The surgeon replaces it with a graft, typically through keyhole (arthroscopic) surgery.</p>`],
["Graft options",`<ul><li><strong>Hamstring tendon</strong> from the back of your thigh</li><li><strong>Patellar tendon</strong> from the front of your knee</li><li><strong>Quadriceps tendon</strong> from above the kneecap</li><li><strong>Donor (allograft) tissue</strong> in some situations</li></ul><p>US guidelines favour your own tissue (autograft) over donor tissue, particularly for young or active people, to lower graft rupture [aaos_acl_cpg].</p><p>Each has trade-offs. Your surgeon will explain which they recommend for you.</p>`],
["The day of surgery",`<p>ACL reconstruction is often day surgery or involves an overnight stay. You'll go home with crutches and a rehabilitation plan.</p>`],
["Rehabilitation is the key",`<p>The operation is only the start. Recovery from surgery takes 6–12 months depending on the person [aaos_acl_pls].</p>`]],
refs:["oi_acl", "aaos_acl_cpg", "aaos_acl_pls"],
q:["Which graft do you recommend for me, and why?","Will anything else in my knee be repaired?","Who will guide my rehabilitation?"]},

{slug:"acl-recovery-time",cat:"Sports injuries",title:"ACL recovery time: what to expect",
sum:"A general timeline for recovering from ACL reconstruction. Everyone's recovery is different.",
s:[
["The first weeks",`<p>Early goals are reducing swelling, getting the knee fully straight and walking without crutches, usually within the first few weeks.</p>`],
["Months 2 to 4",`<p>Strength work builds, and running is reintroduced gradually when your physiotherapist and surgeon agree. Overall, recovery from ACL surgery takes 6–12 months [aaos_acl_pls].</p>`],
["Return to sport",`<p>In a large study, re-injury rates fell by 51% for each month return to sport was delayed, up to nine months after surgery. People who failed strength and hop tests before returning were re-injured far more often (38%) than those who passed (6%) [grindem]. Functional tests such as hop tests are recommended as one factor in deciding when to return [aaos_acl_cpg].</p>`],
["Work and driving",`<p>Desk-based work may resume within a couple of weeks. Physical jobs and driving depend on which knee was operated on and how quickly you regain control. Check with your surgeon.</p>`]],
refs:["aaos_acl_pls", "grindem", "aaos_acl_cpg"],
q:["What milestones should I hit before running or sport?","When can I drive and return to work?","What testing will you use before clearing me for sport?"]},

{slug:"mpfl-reconstruction",cat:"Sports injuries",title:"MPFL reconstruction for kneecap dislocation",
sum:"A guide to the operation used to stabilise a kneecap that keeps dislocating.",
s:[
["What is the MPFL?",`<p>The medial patellofemoral ligament (MPFL) runs along the inner side of the kneecap and helps keep it in its groove. Damage to it is one reason the kneecap can keep moving out of position [oi_kneecap].</p>`],
["When surgery is considered",`<p>Surgery is usually considered when the kneecap has dislocated more than once [oi_kneecap], or when instability keeps limiting your activities despite physiotherapy.</p>`],
["What the operation involves",`<p>The surgeon builds a new ligament using a tendon graft, such as a hamstring or quadriceps tendon [upmc_pi]. If the shape or alignment of your knee contributes to the problem, other procedures may be done at the same time, such as realigning the bony attachment of the patellar tendon.</p>`],
["Recovery",`<p>You'll usually use crutches and sometimes a brace at first, followed by several months of physiotherapy. Full recovery can take from several months to over a year, depending on which procedures are done [upmc_pi]. Outcomes are very good, with a re-dislocation rate under 10% [oi_kneecap].</p>`]],
refs:["oi_kneecap", "upmc_pi"],
q:["Why do you think my kneecap keeps dislocating?","Do I need any other procedure at the same time?","When might I return to my sport?"]},

{slug:"posterolateral-corner-injury",cat:"Sports injuries",title:"Posterolateral corner (PLC) knee injury",
sum:"A less well-known but serious knee injury that often occurs with other ligament tears.",
s:[
["What is the posterolateral corner?",`<p>The posterolateral corner is a group of ligaments and tendons at the outer back of the knee. Together they stop the knee bending outwards and twisting too far.</p>`],
["How it's injured",`<p>PLC injuries often happen with a blow to the inner side of the knee or a high-energy twist, and frequently occur alongside ACL or PCL tears. They account for about 16% of knee ligament injuries [healio_plc]. Symptoms include pain at the outer knee, instability and difficulty walking on uneven ground.</p>`],
["Why early assessment matters",`<p>PLC injuries can be missed. Repair of torn structures is generally only possible within about the first three weeks; after that, scar tissue usually means reconstruction is needed. The peroneal nerve, which lifts the foot, can also be injured [healio_plc]. See a doctor promptly if you have numbness or a foot that drags.</p>`],
["Treatment",`<p>Mild injuries may be treated in a brace. More severe injuries usually need surgery, often together with any other torn ligaments. A 2025 review found reconstruction failed less often than repair for acute injuries [plc_sr].</p>`]],
refs:["healio_plc", "plc_sr"],
q:["How severe is my injury, and which structures are involved?","Is there a time window for surgery?","Has the nerve been affected?"]},

{slug:"meniscus-repair-surgery",cat:"Sports injuries",title:"Meniscus repair surgery: repair or trim?",
sum:"Why surgeons try to save the meniscus where possible, and what recovery looks like.",
s:[
["What the meniscus does",`<p>The menisci are two C-shaped cartilage cushions that absorb load and help stabilise the knee. Losing meniscus tissue can increase the risk of arthritis later.</p>`],
["Repair or partial removal",`<p><strong>Repair</strong> means stitching the tear so it can heal. It's typically done for tears in zones with a good blood supply, often in young, active people [oi_menrepair]. <strong>Partial meniscectomy</strong> trims away the torn part. It usually allows immediate weight-bearing [oi_meniscus], but less tissue is left. Repair takes longer to recover from but offers greater long-term protection against early arthritis [oi_menrepair].</p>`],
["Degenerative tears",`<p>Wear-related tears in older adults often settle with physiotherapy. For knee osteoarthritis, Australian guidance says arthroscopic procedures such as partial meniscectomy shouldn't be offered [acsqhc].</p>`],
["Recovery after repair",`<p>A repair needs protection while it heals. Rehabilitation after a meniscus repair takes about three to six months, compared with about three to six weeks after a partial meniscectomy [oi_meniscus].</p>`]],
refs:["oi_meniscus", "oi_menrepair", "acsqhc"],
q:["Is my tear repairable?","What are the trade-offs between repair and trimming?","What restrictions will I have afterwards?"]},

{slug:"sports-medicine",cat:"Sports injuries",title:"What is sports medicine? Sport physicians vs orthopaedic surgeons",
sum:"Sports medicine covers the prevention and treatment of injuries from exercise and sport, often without surgery.",
s:[
["Who's involved",`<ul><li><strong>Sport and exercise physicians:</strong> specialist doctors who diagnose musculoskeletal injuries and treat and prevent injuries related to physical activity [acsep].</li><li><strong>Physiotherapists</strong> and exercise physiologists, who lead rehabilitation.</li><li><strong>Orthopaedic surgeons</strong>, when an operation may be needed.</li><li>Podiatrists, dietitians and psychologists, as part of a wider team.</li></ul>`],
["What they treat",`<p>Sprains, tendon problems, stress fractures, overuse injuries, concussion and return-to-sport planning. Sports medicine isn't only for athletes. Sport and exercise physicians also use exercise to help treat chronic conditions such as osteoarthritis, heart disease and diabetes [acsep].</p>`],
["Where to start",`<p>Your GP is a good first stop and can refer you to the right person. You can usually see a physiotherapist without a referral.</p>`]],
refs:["acsep"],
q:["Do I need a specialist, or can a physio manage this?","How should I adjust my training while I recover?"]},

/* ===================== SHOULDER ===================== */
{slug:"shoulder-bursitis",cat:"Shoulder",title:"Subacromial (shoulder) bursitis: symptoms and treatment",
sum:"Bursitis is a common cause of pain when lifting the arm. Most people get better without surgery.",
s:[
["What it is",`<p>A bursa is a small fluid-filled sac that reduces friction. In the shoulder, the subacromial bursa can become irritated and inflamed, often together with rotator cuff tendinitis or impingement [oi_imping].</p>`],
["Symptoms",`<ul><li>Pain radiating from the front of the shoulder to the side of the arm [oi_imping]</li><li>Pain when lifting the arm overhead or out to the side</li><li>Pain lying on the affected side at night</li></ul>`],
["Treatment",`<p>Most cases improve with activity modification, a physiotherapy program and pain relief as advised by your doctor. A cortisone injection into the bursa may relieve pain [oi_imping]. If non-surgical treatment doesn't help, surgery can remove the inflamed bursa and create more space for the rotator cuff [oi_imping].</p>`],
["When to see a doctor",`<p>See your GP if pain persists beyond a few weeks, you have significant weakness, or the pain started after a fall or injury.</p>`]],
refs:["oi_imping"],
q:["Is there a rotator cuff problem as well?","Would an injection help me?","What exercises should I be doing?"]},

{slug:"rotator-cuff-repair",cat:"Shoulder",title:"Rotator cuff repair: what to expect",
sum:"How rotator cuff tears are treated, and what recovery after repair involves.",
s:[
["The rotator cuff",`<p>The rotator cuff is a group of four muscles and tendons that hold the ball of the shoulder in its socket and help lift and rotate the arm. Tears can happen from an injury or from gradual wear.</p>`],
["Does every tear need surgery?",`<p>No. The majority of rotator cuff tears can be treated without surgery, using physiotherapy, anti-inflammatory medication or injections [oi_rc_faq]. Surgery is more often recommended for acute tears caused by an injury, for people who use their arm for overhead work or sport, or when symptoms persist despite several months of treatment [oi_rc_faq].</p>`],
["The operation",`<p>Most rotator cuff tears are now repaired arthroscopically (keyhole) [oi_rc_surg]. The surgeon reattaches the torn tendon to the bone using small anchors and stitches.</p>`],
["Recovery",`<p>Expect to wear a sling for several weeks. The tendon heals over about three months, then it typically takes another two to three months to regain good strength [wustl_rc]. Most people have a functional range of motion and adequate strength by four to six months [oi_rc_surg].</p>`]],
refs:["oi_rc_faq", "oi_rc_surg", "wustl_rc"],
q:["How large is the tear, and is it repairable?","How long will I need a sling?","When can I return to work and driving?"]},

{slug:"failed-rotator-cuff-repair",cat:"Shoulder",title:"Failed rotator cuff repair: what are the options?",
sum:"Sometimes a repaired tendon doesn't heal or tears again. There are still options.",
s:[
["Why repairs sometimes fail",`<p>Re-tears are more likely with large or long-standing tears, poor tendon quality, older age, smoking, and overloading the shoulder too early during recovery. A re-tear doesn't always cause symptoms, and repeat surgery is needed only if there is severe pain or loss of function [oi_rc_surg].</p>`],
["Signs to discuss with your surgeon",`<ul><li>Pain that returns or never settled</li><li>Weakness lifting the arm</li><li>A sudden change after a fall or strain</li></ul>`],
["Options",`<ul><li><strong>Physiotherapy</strong> to strengthen the surrounding muscles. Even when a tear can't heal, good function is often possible without surgery [oi_rc_faq].</li><li><strong>Revision repair</strong>, if the tendon tissue is still good enough.</li><li><strong>Reconstruction or tendon transfer</strong> techniques for tears that can't be repaired.</li><li><strong>Reverse shoulder replacement</strong>, which is recommended for a completely torn rotator cuff that can't be repaired, or cuff tear arthropathy [oi_rtsa].</li></ul>`]],
refs:["oi_rc_surg", "oi_rtsa", "oi_rc_faq"],
q:["Has the tendon re-torn, and how big is the tear?","Is a revision repair realistic?","What results can I expect from each option?"]},

{slug:"shoulder-dislocation-surgery",cat:"Shoulder",title:"Shoulder dislocation surgery",
sum:"When surgery is considered after a dislocated shoulder, and the main types of operation.",
urgent:"A shoulder that is still dislocated needs urgent medical care. Don't try to put it back in yourself.",
s:[
["After a first dislocation",`<p>Many shoulders are treated with a sling and physiotherapy after a first dislocation. Once a shoulder has dislocated, it is vulnerable to dislocating again [oi_instab].</p>`],
["When surgery is considered",`<ul><li>The shoulder keeps dislocating or feels unstable</li><li>There's significant damage to the socket rim or bone [oi_instab]</li><li>You're a young athlete at high risk of recurrence</li></ul>`],
["Types of operation",`<p><strong>Arthroscopic stabilisation</strong> (often called a Bankart repair) reattaches the torn tissue to the socket. If there's significant bone loss, the surgeon may recommend a <strong>bone-block procedure</strong> (such as the Latarjet) to rebuild the front of the socket [ucsf_instab].</p>`],
["Recovery",`<p>People typically wear a sling for about six weeks to let the tissues heal, then follow a physiotherapy program [ucsf_instab]. A return to contact sport takes several months.</p>`]],
refs:["oi_instab", "ucsf_instab"],
q:["What's my risk of dislocating again without surgery?","Is there any bone loss?","When can I return to my sport?"]},

{slug:"is-shoulder-replacement-surgery-right-for-you",cat:"Shoulder",title:"Is shoulder replacement surgery right for you?",
sum:"Who shoulder replacement can help, the types available and what to weigh up.",
s:[
["Who it can help",`<ul><li>People with severe shoulder arthritis and pain that hasn't responded to other treatment</li><li>People with a large, irreparable rotator cuff tear and arthritis (cuff tear arthropathy) [oi_rtsa]</li><li>Some complex fractures of the upper arm bone, particularly in older adults</li></ul>`],
["Types of replacement",`<p>An <strong>anatomic</strong> replacement mirrors the shoulder's natural ball-and-socket shape and relies on a working rotator cuff. A <strong>reverse</strong> replacement swaps the ball and socket, relying on the deltoid muscle instead of the rotator cuff to power and position the arm [oi_rtsa]. Most shoulder replacements in the US are now reverse replacements [oi_rtsa].</p>`],
["Things to weigh up",`<p>Consider how much pain and loss of function you have, your general health, alternatives such as injections and physiotherapy, the risks of surgery, and the commitment to rehabilitation, which typically takes several months. Most people can eat, dress and groom themselves within a few days of surgery [oi_rtsa].</p>`]],
refs:["oi_rtsa"],
q:["Which type of replacement would suit me, and why?","What results do your patients typically get?","What would recovery mean for my work and daily life?"]},

/* ===================== RECOVERY & AFTERCARE ===================== */
{slug:"knee-replacement-recovery",cat:"Recovery & aftercare",title:"Knee replacement recovery timeline",
sum:"A general guide to recovery after total knee replacement. Your surgeon and physiotherapist will tailor the plan to you.",
s:[
["In hospital",`<p>You'll usually stand and walk with help soon after surgery. A hospital stay typically lasts one to four days, and some people go home the same day [oi_tkr_act]. Physiotherapy starts straight away.</p>`],
["Weeks 1 to 6",`<p>Most people use a walking aid at first and work on bending and straightening the knee every day. Swelling and stiffness are normal. Wait at least six weeks to drive after a total knee replacement, and check with your doctor that you're fit to drive [nhs_wales_tkr].</p>`],
["Months 2 to 3",`<p>Walking becomes easier and many people return to most daily activities and less physical work.</p>`],
["Up to a year",`<p>It may take several months or longer to fully recover [nhs_wales_tkr]. Low-impact activities like walking, swimming, cycling and golf are commonly encouraged.</p>`]],
refs:["oi_tkr_act", "nhs_wales_tkr"],
q:["What should I be able to do at each stage?","When can I drive, work and travel?","Which activities should I avoid long term?"]},

{slug:"exercises-after-knee-replacement",cat:"Recovery & aftercare",title:"Exercises after knee replacement",
sum:"Common early exercises after knee replacement. Always follow the program your physiotherapist gives you.",
s:[
["Why exercise matters",`<p>Regular exercise helps you regain movement, reduce stiffness and rebuild strength. Exercise and a gradual return to everyday activities are important for full recovery [oi_tkr_ex].</p>`],
["Common early exercises",`<ul><li><strong>Ankle pumps:</strong> point your toes up and down to help circulation.</li><li><strong>Quadriceps sets:</strong> tighten your thigh muscle and try to straighten your knee, holding for 5 to 10 seconds [oi_tkr_ex].</li><li><strong>Heel slides:</strong> slide your heel towards you to bend the knee, then straighten.</li><li><strong>Straight leg raises:</strong> tighten your thigh and lift the straight leg several inches, holding for 5 to 10 seconds [oi_tkr_ex].</li><li><strong>Seated knee bends:</strong> sit in a chair and gently bend the knee back.</li><li><strong>Walking:</strong> short, regular walks, building up gradually.</li></ul>`],
["Getting it right",`<p>Some discomfort is expected. Stop and contact your care team if you have sharp pain, sudden swelling, or calf pain.</p>`]],
refs:["oi_tkr_ex"],
q:["How often should I do each exercise?","How much bend should I aim for, and by when?","What pain is normal during exercise?"]},

{slug:"pain-after-knee-replacement",cat:"Recovery & aftercare",title:"Pain after knee replacement: what's normal?",
sum:"Some pain is expected after a knee replacement. Here's what's normal and what isn't.",
urgent:"Call 000 if you have chest pain or sudden breathlessness. Contact your doctor urgently for calf pain and swelling, fever, or a leaking wound.",
s:[
["Expected pain",`<p>Pain, swelling, warmth and bruising are normal in the first weeks and gradually ease. Many people still notice aching or stiffness for several months, especially after exercise or at night.</p>`],
["Managing it",`<ul><li>Take pain relief as prescribed, especially before physiotherapy</li><li>Use ice and elevation for swelling</li><li>Pace your activity: do a little often</li><li>Tell your care team if pain stops you doing your exercises</li></ul><p>Increasing pain with both activity and rest can be a sign of infection; tell your doctor straight away [oi_infect_vid].</p>`],
["When pain persists",`<p>In the best-quality studies, about 20% of people reported an unfavourable long-term pain outcome after knee replacement [beswick]. Your surgeon can look for causes such as stiffness, infection, loosening or nerve-related pain. A specialist pain service can also help.</p>`]],
refs:["beswick", "oi_infect_vid"],
q:["How long should I expect pain to last?","Which pain relief should I take, and for how long?","Which symptoms should prompt me to call you?"]},

{slug:"shoulder-surgery-recovery-time",cat:"Recovery & aftercare",title:"Shoulder surgery recovery time",
sum:"Recovery after shoulder surgery varies by operation. Here's a general guide.",
s:[
["Typical recovery by procedure",`<div class="table-wrap"><table><thead><tr><th>Procedure</th><th>Sling</th><th>General recovery</th></tr></thead><tbody>
<tr><td>Arthroscopic decompression [oi_imping]</td><td>Short term</td><td>Two to four months for full pain relief; sometimes up to a year</td></tr>
<tr><td>Stabilisation for dislocation [ucsf_instab]</td><td>About 6 weeks</td><td>Several months; contact sport last</td></tr>
<tr><td>Rotator cuff repair [oi_rc_surg]</td><td>Several weeks</td><td>Functional motion and strength by 4–6 months</td></tr>
<tr><td>Reverse shoulder replacement [oi_rtsa]</td><td>A few weeks</td><td>Eating and dressing within days; recovery over months</td></tr>
</tbody></table></div><p class="small muted">Ranges are general only. Your surgeon will give you specific guidance.</p>`],
["Sleep and daily life",`<p>Sleeping can be difficult early on. Many people find a recliner or extra pillows helpful. Driving is usually off-limits while you're in a sling.</p>`],
["Physiotherapy",`<p>Rehabilitation usually progresses from gentle movement to active movement and then strengthening. Following the stages protects the repair.</p>`]],
refs:["oi_imping", "ucsf_instab", "oi_rc_surg", "oi_rtsa"],
q:["How long will I be in a sling?","When can I drive and return to work?","What can't I do while the repair heals?"]},

{slug:"surgical-scar-tissue",cat:"Recovery & aftercare",title:"Surgical scar tissue: care and stiffness",
sum:"How to care for your scar, and what to know about internal scar tissue and stiffness after joint surgery.",
s:[
["Caring for the skin scar",`<ul><li>Follow your wound-care instructions until the wound has fully healed.</li><li>Once healed, silicone gel or sheets are the recommended first-line option to prevent and treat raised scars [scar_gl].</li><li>Protect the scar from the sun for at least a year. Avoiding sun exposure is a recommended scar-prevention measure [scar_gl].</li></ul><p>Tell your doctor if a scar becomes raised, itchy and spreads beyond the wound. This may be a keloid or hypertrophic scar, which can be treated.</p>`],
["Internal scar tissue",`<p>After knee surgery in particular, some people develop excess internal scar tissue (arthrofibrosis), which causes stiffness. Stiffness is the most common early complication of knee replacement, affecting about 6–7% of people [stiff_tkr].</p>`],
["Preventing and treating stiffness",`<p>Keeping up your exercises in the early weeks is the best prevention. If stiffness persists, treatment usually starts with intensive physiotherapy. If stiffness persists, a manipulation under anaesthetic is often done 8–12 weeks after surgery [arthrofib], and gentle manipulation within 3–4 months improves movement in most people [stiff_tkr].</p>`]],
refs:["scar_gl", "stiff_tkr", "arthrofib"],
q:["When can I start scar massage?","Is my range of movement on track?","What happens if my knee stays stiff?"]},

/* ===================== COSTS & COVER ===================== */
{slug:"arthroscopic-knee-surgery-cost-without-insurance",cat:"Costs & cover",title:"Arthroscopic knee surgery cost without insurance",
sum:"What makes up the cost of knee arthroscopy if you don't have private health insurance, and how to get a clear quote.",
s:[
["Your options",`<p><strong>Public hospital:</strong> as a public patient in hospital, Medicare covers all your medical expenses [hgov_costs], but you may wait longer and won't usually choose your surgeon. <strong>Private, self-funded:</strong> you choose your surgeon and timing, and pay the costs yourself.</p>`],
["What you may pay for as a self-funded patient",`<ul><li>Surgeon's fee</li><li>Anaesthetist's fee</li><li>Surgical assistant's fee (if used)</li><li>Hospital and theatre fees</li><li>Imaging, such as MRI, and pathology</li><li>Physiotherapy afterwards</li></ul><p>As a private patient without insurance, Medicare pays 75% of the Medicare fee for your medical costs; you pay the remaining 25% and all hospital costs [bhvic]. Ask your doctor for the MBS item numbers and an estimate of out-of-pocket costs before you go to hospital. This is called informed financial consent [phgov].</p>`],
["Is arthroscopy the right operation?",`<p>Arthroscopy can help some problems, such as certain meniscus tears or loose bodies. For uncomplicated knee osteoarthritis, Australian clinical guidance says arthroscopic procedures shouldn't be offered [acsqhc]. Ask your surgeon what it's expected to achieve.</p>`]],
refs:["hgov_costs", "bhvic", "phgov", "acsqhc"],
q:["Can I have an itemised written estimate of all fees?","What will Medicare cover, and what's my out-of-pocket cost?","What would the public hospital wait be?"]},

{slug:"workers-compensation-shoulder-surgery",cat:"Costs & cover",title:"Workers' compensation and shoulder surgery",
sum:"How workers' compensation generally works if you need shoulder surgery after a work injury.",
s:[
["Start with a claim",`<p>If you injured your shoulder at work, report it to your employer and see a doctor, who can provide a work capacity certificate. Lodge a claim with your state's workers' compensation scheme or your employer's insurer, for example WorkCover in Queensland.</p>`],
["Approval before surgery",`<p>In Queensland, a Request for surgery approval form must be completed and the surgery approved before any procedure or hospital stay [wcq_approve]. In NSW, the surgeon makes the request, including why surgery is needed and the non-surgical care tried so far [sira].</p>`],
["What's usually covered",`<p>For an accepted claim, reasonable medical costs and some lost wages are generally covered, but rules vary by state. In Queensland, insurers pay up to set fees; if a provider charges more, you pay the gap [wcq_costs]. Check with your insurer before treatment so you aren't left with unexpected bills.</p>`],
["Returning to work",`<p>Your doctor, employer and insurer will usually develop a return-to-work plan, which may include suitable duties while you recover.</p>`]],
refs:["wcq_approve", "wcq_costs", "sira"],
q:["Has the insurer approved the surgery?","Are there any costs the claim won't cover?","What duties can I do while I recover?"]},

/* ===================== ABOUT SURGEONS ===================== */
{slug:"what-does-an-orthopaedic-surgeon-do",cat:"About surgeons",title:"What does an orthopaedic surgeon do?",
sum:"Orthopaedic surgeons diagnose and treat conditions of the bones, joints, ligaments, tendons and muscles, and much of their work doesn't involve surgery.",
s:[
["What they treat",`<p>Fractures, arthritis, sports injuries, ligament and tendon tears, spinal problems, and conditions present from birth. Many orthopaedic surgeons focus on one area, such as the knee, shoulder, hip, spine, hand or foot and ankle.</p>`],
["More than surgery",`<p>A consultation often ends with non-surgical advice: physiotherapy, injections, bracing, or changes to activity. Surgery is one option among several.</p>`],
["Training in Australia",`<p>After medical school and hospital experience, orthopaedic surgeons complete the Surgical Education and Training program, run by the Australian Orthopaedic Association [racs_ortho], which involves five or more years of advanced orthopaedic training and leads to Fellowship of the Royal Australasian College of Surgeons (FRACS) [mcnz_ortho]. Many then complete extra training in their area of focus. All must hold specialist registration, which you can check on the Ahpra public register [ahpra_reg].</p>`],
["Seeing one",`<p>You'll usually need a referral from your GP to see an orthopaedic surgeon and to claim Medicare rebates.</p>`]],
refs:["racs_ortho", "mcnz_ortho", "ahpra_reg"],
q:["What areas do you focus on?","What are my non-surgical options?","How many of these procedures do you perform?"]},

{slug:"orthopaedic-knee-surgeon",cat:"About surgeons",title:"Choosing an orthopaedic knee surgeon",
sum:"What a knee surgeon does, and what to look for when choosing one.",
s:[
["What a knee surgeon does",`<p>A knee surgeon is an orthopaedic surgeon who focuses on knee conditions: sports injuries such as ACL and meniscus tears, kneecap problems, cartilage damage and arthritis, including knee replacement.</p>`],
["What to look for",`<ul><li><strong>Specialist registration</strong> in orthopaedic surgery, which you can check on the Ahpra public register [ahpra_reg]</li><li><strong>A focus on the knee</strong> and regular experience with your condition or procedure</li><li><strong>Practical fit:</strong> location, hospital, consultation options, fees and waiting times</li><li><strong>Communication:</strong> someone who explains all your options, including non-surgical ones. For knee osteoarthritis, national guidance recommends non-surgical care first [acsqhc]</li></ul>`],
["Getting a referral",`<p>Your GP can suggest knee surgeons and write a referral. You can ask for a referral to a specific surgeon you've researched.</p>`]],
refs:["ahpra_reg", "acsqhc"],
q:["How often do you treat my condition?","What are all my options, including not having surgery?","What are the expected costs and waiting times?"]},

{slug:"orthopaedic-shoulder-surgeon",cat:"About surgeons",title:"Choosing an orthopaedic shoulder surgeon",
sum:"What a shoulder surgeon treats, and how to find one that suits you.",
s:[
["What a shoulder surgeon does",`<p>Shoulder surgeons are orthopaedic surgeons who focus on the shoulder and often the elbow. They treat rotator cuff tears, dislocations and instability, frozen shoulder, arthritis and fractures, and perform keyhole surgery and shoulder replacements.</p>`],
["What to look for",`<ul><li><strong>Specialist registration</strong> in orthopaedic surgery, which you can check on the Ahpra public register [ahpra_reg]</li><li><strong>A shoulder focus</strong> and regular experience with the procedure you may need</li><li><strong>Practicalities:</strong> location, hospital, fees, waiting time and telehealth availability</li><li><strong>Clear explanations</strong> of the benefits, risks and alternatives. For example, most rotator cuff tears can be treated without surgery [oi_rc_faq]</li></ul>`],
["Before your appointment",`<p>Bring your referral, any imaging and reports, a list of medications, and a note of what you'd like to be able to do again.</p>`]],
refs:["ahpra_reg", "oi_rc_faq"],
q:["How often do you perform this procedure?","What does recovery involve?","What happens if I don't have surgery?"]}
];
export const SF_GUIDE_CATS: string[] = ["Knee","Sports injuries","Shoulder","Recovery & aftercare","Costs & cover","About surgeons"];

/* ===================== BRAIN TUMOURS: MENINGIOMA SERIES (from Search Console clusters) ===================== */
export const SF_GUIDE_REFS: Record<string, Source> = {
  cbtrus:{t:"CBTRUS Statistical Report: Primary Brain and Other CNS Tumors Diagnosed in the United States in 2016–2020. Neuro-Oncology, 2023",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC10550277"},
  icm:{t:"Meningioma: International Consortium on Meningiomas consensus review on scientific advances and treatment paradigms (PMC11449035)",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC11449035"},
  huntoon:{t:"Huntoon K et al. Meningioma: a review of clinicopathological and molecular aspects. Front Oncol. 2020;10:579599",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC7645220"},
  ogasawara:{t:"Ogasawara C et al. Meningioma: a review of epidemiology, pathology, diagnosis, treatment, and future directions. Biomedicines. 2021;9(3):319",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8004084/"},
  nakasu:{t:"Nakasu S, Nakasu Y. Natural history of meningiomas: review with meta-analyses. Neurol Med Chir (Tokyo). 2020;60(3):109–120",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC7073704"},
  sughrue:{t:"Treatment decision making based on the published natural history and growth rate of small meningiomas (systematic review)",u:"https://pubmed.ncbi.nlm.nih.gov/20433281/"},
  nsbm:{t:"Review of the clinical management of supratentorial non-skull base meningiomas (PMC9737260)",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC9737260"},
  yarabarla:{t:"Yarabarla V et al. Review of intracranial meningioma: 2021 WHO grading and management. Front Oncol. 2023",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC10477988/"},
  mt:{t:"Malignant transformation of meningiomas: a review. J Cancer. 2025;16(5):1684–1693",u:"https://jcancer.org/v16p1684.htm"},
  mayo:{t:"Mayo Clinic. Meningioma: symptoms and causes",u:"https://www.mayoclinic.org/diseases-conditions/meningioma/symptoms-causes/syc-20355643"},
  nhs:{t:"NHS. Non-cancerous (benign) brain tumour",u:"https://www.nhs.uk/conditions/benign-brain-tumour/"},
  isrs:{t:"Stereotactic radiosurgery for intracranial noncavernous sinus benign meningioma: ISRS systematic review, meta-analysis and practice guideline. Neurosurgery. 2020",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC7566438"},
  utah:{t:"University of Utah Health. What is meningioma surgery?",u:"https://healthcare.utah.edu/skull-base-tumors/meningioma/surgery"},
  nyu:{t:"NYU Langone Health. Surgery for meningioma",u:"https://nyulangone.org/conditions/meningioma/treatments/surgery-for-meningioma"},
  jstroke:{t:"Kim et al. Petroclival meningioma accompanying posterior cerebral artery infarction. J Stroke. 2016;18(1)",u:"https://www.j-stroke.org/journal/view.php?number=111"},
  oi_acl:{t:"OrthoInfo (AAOS). ACL injury: does it require surgery?",u:"https://orthoinfo.aaos.org/en/treatment/acl-injury-does-it-require-surgery/"},
  aaos_acl_pls:{t:"AAOS. Anterior cruciate ligament injury: plain language summary of the clinical practice guideline",u:"https://orthoinfo.aaos.org/globalassets/pdfs/acl-cpg_pls.pdf"},
  aaos_acl_cpg:{t:"AAOS. AAOS updates clinical practice guideline for management of ACL injuries (2022)",u:"https://www.aaos.org/aaos-home/newsroom/press-releases/aaos-updates-clinical-practice-guideline-for-management-of-anterior-cruciate-ligament-injuries/"},
  grindem:{t:"Grindem H et al. Simple decision rules can reduce reinjury risk by 84% after ACL reconstruction: the Delaware-Oslo ACL cohort study. Br J Sports Med. 2016;50(13):804\u2013808",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4912389"},
  oi_kneecap:{t:"OrthoInfo (AAOS). Patellar (kneecap) instability",u:"https://www.orthoinfo.org/diseases--conditions/unstable-kneecap/"},
  upmc_pi:{t:"UPMC HealthBeat. Patellar instability: surgery and recovery",u:"https://www.upmc.com/healthbeat/orthopaedics/patellar-instability"},
  oi_meniscus:{t:"OrthoInfo (AAOS). Meniscus tears",u:"https://www.orthoinfo.org/en/diseases--conditions/meniscus-tears/"},
  oi_menrepair:{t:"OrthoInfo (AAOS). Meniscus repair",u:"https://orthoinfo.aaos.org/en/treatment/meniscus-repair"},
  oi_rc_surg:{t:"OrthoInfo (AAOS). Rotator cuff tears: surgical treatment options",u:"https://orthoinfo.aaos.org/en/treatment/rotator-cuff-tears-surgical-treatment-options/"},
  oi_rc_faq:{t:"OrthoInfo (AAOS). Rotator cuff tears: frequently asked questions",u:"https://orthoinfo.aaos.org/en/diseases--conditions/rotator-cuff-tears-frequently-asked-questions/"},
  wustl_rc:{t:"Washington University Orthopedics. Rotator cuff repair: postoperative care",u:"https://ortho2.wustl.edu/content/Patient-Care/3416/SERVICES/Shoulder-Elbow/Overview/Rotator-Cuff/Postoperative-Care.aspx"},
  oi_tkr_act:{t:"OrthoInfo (AAOS). Activities after total knee replacement",u:"https://www.orthoinfo.org/recovery/activities-after-knee-replacement/"},
  oi_implants:{t:"OrthoInfo (AAOS). Knee replacement implants",u:"https://orthoinfo.org/en/treatment/knee-replacement-implants/"},
  oi_tkr_ex:{t:"OrthoInfo (AAOS). Total knee replacement exercise guide",u:"https://orthoinfo.aaos.org/en/recovery/total-knee-replacement-exercise-guide/"},
  oi_infect:{t:"OrthoInfo (AAOS). Joint replacement infection",u:"https://orthoinfo.aaos.org/en/diseases--conditions/joint-replacement-infection/"},
  oi_infect_vid:{t:"OrthoInfo (AAOS). Preventing infection after joint replacement surgery",u:"https://www.orthoinfo.org/en/treatment/preventing-infection-after-joint-replacement-surgery-video/"},
  utah_infect:{t:"University of Utah Health. Joint replacement infection",u:"https://healthcare.utah.edu/orthopaedics/specialties/joint-replacement/infection"},
  oi_instab:{t:"OrthoInfo (AAOS). Chronic shoulder instability",u:"https://www.orthoinfo.org/diseases--conditions/chronic-shoulder-instability/"},
  ucsf_instab:{t:"UCSF Health. Shoulder instability",u:"https://www.ucsfhealth.org/care/conditions/shoulder-instability"},
  oi_rtsa:{t:"OrthoInfo (AAOS). Reverse total shoulder replacement",u:"https://www.orthoinfo.org/treatment/reverse-total-shoulder-replacement/"},
  oi_imping:{t:"OrthoInfo (AAOS). Shoulder impingement/rotator cuff tendinitis",u:"https://orthoinfo.aaos.org/en/diseases--conditions/shoulder-impingementrotator-cuff-tendinitis/"},
  acsqhc:{t:"Australian Commission on Safety and Quality in Health Care. Osteoarthritis of the Knee Clinical Care Standard (2024)",u:"https://www.safetyandquality.gov.au/OAK-CCS"},
  acsqhc_news:{t:"Australian Commission on Safety and Quality in Health Care. New Clinical Care Standard sets the benchmark for treating knee osteoarthritis",u:"https://www.safetyandquality.gov.au/newsroom/latest-news/new-clinical-care-standard-sets-benchmark-treating-knee-osteoarthritis"},
  hgov_costs:{t:"Australian Government Department of Health. Medicare costs",u:"https://www.health.gov.au/topics/medicare/about/costs"},
  phgov:{t:"privatehealth.gov.au. Out of pocket costs",u:"https://privatehealth.gov.au/health_insurance/howitworks/out_of_pocket.htm"},
  bhvic:{t:"Better Health Channel (Victorian Government). Hospital costs and payments",u:"https://betterhealth.vic.gov.au/health/servicesandsupport/hospital-costs-and-payments"},
  wcq_approve:{t:"WorkCover Queensland. Treatment and approvals (medical providers)",u:"https://worksafe.qld.gov.au/service-providers/medical-providers/treatment-and-approvals"},
  wcq_costs:{t:"WorkSafe Queensland. Medical and rehabilitation expenses",u:"https://www.worksafe.qld.gov.au/workers-compensation/compensation-claims/payments-and-support/medical-and-rehabilitation-expenses"},
  sira:{t:"SIRA NSW. Workers compensation: surgery",u:"https://www.sira.nsw.gov.au/workers-compensation-claims-guide/understanding-the-claims-journey/medical-and-related-services/surgery"},
  racs_ortho:{t:"Royal Australasian College of Surgeons. Orthopaedic Surgery (SET program)",u:"https://www.surgeons.org/surgical-specialties/orthopaedic/"},
  mcnz_ortho:{t:"Medical Council of New Zealand. Vocational scope: orthopaedic surgery",u:"https://www.mcnz.org.nz/registration/scopes-of-practice/vocational-and-provisional-vocational/types-of-vocational-scope/orthopaedic-surgery/"},
  ahpra_reg:{t:"Ahpra. Register of practitioners",u:"https://www.ahpra.gov.au/Registration/Registers-of-Practitioners.aspx"},
  acsep:{t:"Australasian College of Sport and Exercise Physicians. What is a Sport and Exercise Physician?",u:"https://www.acsep.org.au/page/about/SEM/SEMphysicians/"},
  healio_plc:{t:"Healio Orthopedics. Posterolateral corner injury diagnosis aids decision to repair or reconstruct (2016)",u:"https://www.healio.com/news/orthopedics/20160525/posterolateral-corner-injury-diagnosis-aids-decision-to-repair-or-reconstruct"},
  plc_sr:{t:"Repair fails more frequently than reconstruction in acute posterolateral corner knee injuries: a systematic review. Arthroscopy. 2025",u:"https://doi.org/10.1016/j.arthro.2024.11.093"},
  oi_pfps:{t:"OrthoInfo (AAOS). Patellofemoral pain syndrome",u:"https://orthoinfo.aaos.org/en/diseases--conditions/patellofemoral-pain-syndrome"},
  oi_quad:{t:"OrthoInfo (AAOS). Quadriceps tendon tear",u:"https://orthoinfo.aaos.org/en/diseases--conditions/quadriceps-tendon-tear"},
  nhs_wales_tkr:{t:"NHS 111 Wales. Knee replacement",u:"https://111.wales.nhs.uk/encyclopaedia/k/article/kneereplacement/"},
  resurgens:{t:"Resurgens Orthopaedics. Knee FAQs",u:"https://www.resurgens.com/knee/faqs"},
  beswick:{t:"Beswick AD et al. What proportion of patients report long-term pain after total hip or knee replacement for osteoarthritis? BMJ Open. 2012;2:e000435",u:"https://pubmed.ncbi.nlm.nih.gov/22357571/"},
  scar_gl:{t:"Management of scars: updated practical guidelines and use of silicones (international guideline review)",u:"https://pubmed.ncbi.nlm.nih.gov/25141160/"},
  stiff_tkr:{t:"Stiffness after total knee replacement: prevalence and treatment (review). PMC2504257",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC2504257"},
  arthrofib:{t:"Treatment of arthrofibrosis and stiffness after total knee arthroplasty: an updated review. Int Orthop. 2022;46(6):1253\u20131279",u:"https://pubmed.ncbi.nlm.nih.gov/35301559/"},
  aoanjrr:{t:"Australian Orthopaedic Association National Joint Replacement Registry",u:"https://aoanjrr.sahmri.com/"}
};
SF_GUIDES.push(
{slug:"what-is-a-meningioma",cat:"Brain tumours",kw:"what is a meningioma",title:"What is a meningioma? A plain-English guide",
sum:"A meningioma is a tumour that grows from the membranes covering the brain and spinal cord. Most are slow-growing and not cancerous.",
s:[
["What is a meningioma?",`<p>A meningioma is a tumour that starts in the <strong>meninges</strong>, the thin protective layers that wrap around the brain and spinal cord. Because it grows from this lining rather than from brain tissue itself, it's often described as a tumour "on" the brain rather than "in" it. It's still classed as a brain tumour.</p>`],
["How common are meningiomas?",`<p>Meningiomas are the most common primary tumour inside the skull in adults [icm]. In the largest US cancer registry, they made up about 41% of all primary brain and central nervous system tumours [cbtrus]. They're more common in women and become more common with age; the median age at diagnosis is around 65 [huntoon]. The estimated lifetime risk of developing one is about 1% [huntoon].</p>`],
["Is a meningioma cancer?",`<p>Most are not. About 80% are graded as WHO grade 1, the lowest grade, and only about 1.5% are grade 3, the most aggressive type [icm]. Read more in <a href="/resources/patient-guides/meningioma-grades-benign-or-malignant/">Meningioma grades: benign or malignant?</a></p>`],
["What causes a meningioma?",`<p>For most people there's no clear cause. Known risk factors include older age, female sex, radiation therapy to the head (especially in childhood) and a rare inherited condition called neurofibromatosis type 2 (NF2) [mayo]. Meningiomas aren't usually inherited.</p>`],
["How are meningiomas found?",`<p>Many cause no symptoms and are found by chance on a brain scan done for another reason [mayo]. Others are found because of symptoms such as headaches, seizures or vision changes. See <a href="/resources/patient-guides/meningioma-symptoms/">Meningioma symptoms</a>.</p>`]],
refs:["icm","cbtrus","huntoon","mayo"],
q:["What type and grade is my meningioma?","Where exactly is it, and is it pressing on anything?","Does it need treatment now, or monitoring?"]},

{slug:"meningioma-symptoms",cat:"Brain tumours",kw:"meningioma symptoms",title:"Meningioma symptoms: what to look for",
sum:"Symptoms depend on where the meningioma is and how big it is. Many cause no symptoms at all.",
urgent:"Call 000 (or your local emergency number) for a sudden, extremely severe headache, a first seizure, or sudden weakness, numbness, or changes in speech or vision.",
s:[
["Many have no symptoms",`<p>Meningiomas often grow slowly, and many cause no symptoms and are only found on scans done for other reasons [mayo]. When symptoms do occur, they depend on where the tumour sits [huntoon].</p>`],
["Common symptoms",`<ul><li>Headaches that get worse over time or are worse in the morning [mayo]</li><li>Seizures</li><li>Vision changes, such as blurred or double vision</li><li>Hearing loss or ringing in one ear</li><li>Loss of smell</li><li>Weakness or numbness in an arm or leg</li><li>Memory problems, confusion or personality changes</li></ul><p>Headache alone is an unusual way for a brain tumour to show itself; it usually comes with other symptoms [nhs].</p>`],
["Symptoms by location",`<ul><li><strong>Frontal lobe:</strong> changes in personality, behaviour, memory or concentration; loss of smell for tumours near the base of the front of the skull.</li><li><strong>Near the optic nerves or behind the eye:</strong> vision changes.</li><li><strong>Cerebellum or posterior fossa:</strong> balance problems, dizziness or headaches.</li><li><strong>Spine:</strong> numbness or weakness in the legs, trouble walking, or bladder and bowel changes [mayo].</li></ul>`],
["Can a meningioma cause a stroke?",`<p>Rarely. Meningiomas often grow around blood vessels without blocking them, and stroke caused by a meningioma compressing an artery is described as rare [jstroke]. Any sudden weakness, facial droop or speech difficulty is a medical emergency, whatever the cause.</p>`],
["When to see a doctor",`<p>See your GP if you have headaches that keep getting worse or other lasting symptoms that worry you [mayo]. They can examine you and arrange a scan if needed.</p>`]],
refs:["mayo","huntoon","nhs","jstroke"],
q:["Could my symptoms be caused by the meningioma?","Which symptoms should prompt me to seek urgent care?","Do I need seizure medication?"]},

{slug:"meningioma-grades-benign-or-malignant",cat:"Brain tumours",kw:"meningioma benign or malignant",title:"Meningioma grades: benign or malignant?",
sum:"Meningiomas are graded 1 to 3 by the World Health Organization. Most are grade 1 and not cancerous.",
s:[
["How meningiomas are graded",`<p>After a meningioma is removed, a pathologist examines it under the microscope and assigns a World Health Organization (WHO) grade [yarabarla]. The 2021 WHO system uses numbers (grade 1, 2 and 3) instead of Roman numerals, and some molecular findings can now raise a tumour's grade [yarabarla].</p>`],
["The three grades",`<div class="table-wrap"><table><thead><tr><th>Grade</th><th>Description</th><th>Share of meningiomas</th></tr></thead><tbody>
<tr><td>Grade 1</td><td>Benign, usually slow-growing</td><td>About 80%</td></tr>
<tr><td>Grade 2 (atypical)</td><td>More likely to grow back after treatment</td><td>About 18%</td></tr>
<tr><td>Grade 3 (anaplastic or malignant)</td><td>Aggressive, cancerous behaviour</td><td>About 1.5%</td></tr></tbody></table></div><p class="small muted">Proportions from the International Consortium on Meningiomas [icm].</p>`],
["Is a benign meningioma considered cancer?",`<p>No. A grade 1 meningioma is not cancer: it doesn't invade like a cancer or usually spread. But "benign" doesn't always mean harmless. Even a benign tumour can cause problems if it grows and presses on the brain, nerves or blood vessels.</p>`],
["Can a benign meningioma become cancerous?",`<p>It's uncommon. A 2025 review estimated that about 1–4% of grade 1 meningiomas may undergo malignant transformation, compared with about 26–33% of grade 2 tumours [mt].</p>`],
["What about 'stage'?",`<p>Meningiomas are described by grade, not by stage. If you see "stage 2 meningioma", it usually means grade 2.</p>`]],
refs:["yarabarla","icm","mt"],
q:["What grade is my meningioma, and how was it determined?","Were any molecular tests done?","How does the grade change my follow-up?"]},

{slug:"is-meningioma-dangerous",cat:"Brain tumours",kw:"can you die from a benign meningioma",title:"Is a meningioma dangerous? Life expectancy and outlook",
sum:"Most people with a benign meningioma have a good outlook. How serious a meningioma is depends on its grade, size, location and symptoms.",
s:[
["How serious is a meningioma?",`<p>Most meningiomas are grade 1, grow slowly and are not cancerous [icm]. Many small ones found by chance never cause symptoms [nakasu]. A meningioma becomes more serious when it grows large, sits close to critical structures, or is a higher grade.</p>`],
["Can you die from a benign meningioma?",`<p>It's uncommon, but possible in some situations: for example, if a large tumour presses on vital areas of the brain, or because of complications of treatment. This is why doctors monitor meningiomas and treat those that grow or cause symptoms.</p>`],
["Life expectancy and survival",`<p>For non-malignant meningiomas, the 10-year relative survival is about 83% [icm]. Relative survival compares people with the condition to people of the same age without it, so it reflects the effect of the tumour itself. Survival figures for "malignant" meningiomas in registries are harder to interpret, because that group includes some lower-grade tumours [icm].</p><p class="small muted">These are population figures. They can't predict what will happen to an individual: your specialist can explain what applies to you.</p>`],
["What affects the outlook",`<ul><li><strong>Grade:</strong> higher-grade tumours are more likely to come back.</li><li><strong>Extent of removal:</strong> complete removal is linked to lower recurrence [huntoon].</li><li><strong>Location:</strong> tumours near the skull base or major blood vessels can be harder to treat.</li><li><strong>Age and general health.</strong></li></ul>`]],
refs:["icm","nakasu","huntoon"],
q:["How serious is my meningioma in particular?","What's my risk of it growing or coming back?","What follow-up will I need?"]},

{slug:"when-should-a-meningioma-be-removed",cat:"Brain tumours",kw:"at what size should a meningioma be removed",title:"When should a meningioma be removed? Size, growth and 'watch and wait'",
sum:"There's no single size at which every meningioma must be removed. Doctors weigh symptoms, growth, location, size and your health.",
s:[
["Not every meningioma needs surgery",`<p>Many meningiomas grow slowly and cause few or no symptoms, so treatment isn't always needed straight away. Careful monitoring with regular scans is often the first step [mayo]. European neuro-oncology guidance suggests incidental meningiomas in older and symptom-free people can be managed with a "watch and scan" approach [nsbm].</p>`],
["At what size should a meningioma be removed?",`<p>There isn't a fixed cut-off. A systematic review found most meningiomas 2.5 cm or smaller didn't cause symptoms over about five years, and suggested observation is especially reasonable for small, symptom-free tumours under 2 cm [sughrue]. Size is only one factor; a small tumour in a critical spot may need treatment sooner than a larger one elsewhere.</p>`],
["How fast do meningiomas grow?",`<p>Growth varies widely. In a review of incidental meningiomas, about half showed slowing or no growth, and fewer than a quarter grew exponentially [nakasu]. Overall, about 11% of incidental meningiomas show growth progression [nsbm].</p>`],
["Reasons treatment may be recommended",`<ul><li>The tumour is causing symptoms, such as seizures, vision changes or weakness</li><li>It's growing on follow-up scans</li><li>It's large or pressing on brain tissue, nerves or blood vessels</li><li>It looks atypical on imaging</li></ul>`],
["What happens if a meningioma is left untreated?",`<p>Many small meningiomas stay stable for years [nakasu]. Others slowly grow and may eventually cause symptoms, which is why monitoring scans matter. Your specialist will suggest how often you need them.</p>`]],
refs:["mayo","nsbm","sughrue","nakasu"],
q:["Why are you recommending monitoring (or treatment) for me?","How often will I need scans?","What changes would make you recommend treatment?"]},

{slug:"meningioma-treatment-options",cat:"Brain tumours",kw:"meningioma treatment",title:"Meningioma treatment options",
sum:"Treatment ranges from monitoring to surgery and radiation. The right choice depends on the tumour and on you.",
s:[
["The main options",`<p>Management depends heavily on the tumour's location, grade and symptoms [yarabarla]:</p><ul><li><strong>Active monitoring</strong> with regular MRI scans, often for small, symptom-free tumours. See <a href="/resources/patient-guides/when-should-a-meningioma-be-removed/">When should a meningioma be removed?</a></li><li><strong>Surgery</strong> to remove as much of the tumour as is safely possible. For tumours in accessible locations, complete removal is the standard of care [huntoon].</li><li><strong>Stereotactic radiosurgery</strong>, a highly focused single or multi-session radiation treatment, often for smaller tumours or those in hard-to-reach places.</li><li><strong>Radiation therapy after surgery</strong>, for example when some tumour remains or for higher-grade meningiomas [nyu].</li></ul>`],
["How effective is radiosurgery?",`<p>For benign meningiomas, an international guideline reported 10-year tumour control rates ranging from 71% to 100% across studies, with generally low rates of side effects [isrs]. Radiosurgery controls growth rather than removing the tumour, so you'll still need follow-up scans.</p>`],
["Can a meningioma be treated without surgery?",`<p>Yes, in many cases. Monitoring or radiosurgery may be suitable, depending on the tumour's size and location. Medicines don't usually shrink meningiomas, but they can help manage symptoms such as seizures or swelling.</p>`],
["Who treats meningiomas?",`<p>Neurosurgeons lead most meningioma care, often with radiation oncologists, neurologists and neuro-radiologists in a multidisciplinary team. Your GP can refer you.</p>`]],
refs:["yarabarla","huntoon","nyu","isrs"],
q:["Which options are realistic for my tumour?","What are the risks and benefits of each?","Would you recommend a second opinion?"]},

{slug:"meningioma-surgery",cat:"Brain tumours",kw:"meningioma surgery",title:"Meningioma surgery: what to expect",
sum:"How meningiomas are removed, how long surgery takes, and the risks to discuss with your neurosurgeon.",
s:[
["How is a meningioma removed?",`<p>Most meningiomas are removed through a <strong>craniotomy</strong>: the surgeon temporarily removes a piece of skull over the tumour, removes the tumour, then replaces and secures the bone [utah]. Some skull-base meningiomas can be reached through the nose using an endoscope [nyu]. Craniotomy is done under general anaesthetic [nyu].</p>`],
["How long does meningioma surgery take?",`<p>It depends on the tumour's size and location [utah]. A small tumour on the brain's surface may take a few hours; a large or skull-base tumour can take much longer. Ask your surgeon for an estimate for your operation.</p>`],
["Is meningioma surgery dangerous?",`<p>All brain surgery has risks. General risks include bleeding, infection and blood clots. Depending on the tumour's location, there may be risks such as seizures, memory problems, or changes in strength, vision, speech or balance [utah]. Your surgeon will explain the risks specific to your tumour, including whether the whole tumour can safely be removed.</p>`],
["Complete or partial removal",`<p>Surgeons aim to remove the whole tumour where it's safe, because this is linked to a lower chance of it returning [huntoon]. Sometimes a small part is left to protect nerves or blood vessels and may be monitored or treated with radiation.</p>`],
["Cost in Australia",`<p>In a public hospital, surgery is covered by Medicare. In a private hospital, costs vary with the surgeon, anaesthetist, hospital and your insurance. Ask for written, itemised estimates before surgery.</p>`]],
refs:["utah","nyu","huntoon"],
q:["Can the whole tumour be removed safely?","What are the specific risks given its location?","How long will the operation and hospital stay be?"]},

{slug:"meningioma-surgery-recovery",cat:"Brain tumours",kw:"meningioma surgery recovery",title:"Recovery and life after meningioma surgery",
sum:"What recovery usually looks like, common side effects, and getting back to everyday life.",
s:[
["In hospital",`<p>Hospital stays after meningioma surgery range from a few days to a couple of weeks, depending on the tumour's size, location and the type of surgery [nyu]. One academic centre reports a typical stay of 3–5 days [utah]. Some people need inpatient rehabilitation for a few days or weeks [nyu].</p>`],
["Recovery time at home",`<p>Many people return to everyday activities around three to four weeks after surgery [utah], but recovery often takes longer, especially after complex surgery. Fatigue is common for weeks to months. Plan to have someone stay with you for the first few days [utah].</p>`],
["Common side effects after surgery",`<ul><li>Headaches and wound discomfort</li><li>Tiredness and difficulty concentrating</li><li>Seizures, which may be managed with medication</li><li>Changes related to the tumour's location, such as memory, balance or vision changes [utah]</li></ul><p>Tell your care team about new or worsening symptoms, especially fever, wound leakage, severe headache or new weakness.</p>`],
["Life after meningioma surgery",`<p>If surgery goes well, many people make a full recovery [utah]. Some meningiomas can come back, so expect follow-up scans, often every one to three years [utah]. Driving is usually restricted for a time after brain surgery, and longer after a seizure, so check with your surgeon and your state's licensing rules. Ask your surgeon before flying.</p>`]],
refs:["nyu","utah"],
q:["When can I drive, fly and return to work?","Which symptoms should I report straight away?","How often will I need follow-up scans?"]}
);
SF_GUIDE_CATS.push("Brain tumours");

/* December 2026 content plan additions */
Object.assign(SF_GUIDE_REFS, EXTRA_REFS);
SF_GUIDES.push(...EXTRA_GUIDES.map((g) => ({ ...g, updated: "15 Dec 2026" })));
