import type { Hub, Source } from "./types";
/* SurgeonFinder.co — Surgical statistics hubs (link-bait data pages).
   Every figure is taken from the cited source. Sources checked 16 Nov 2026. */
export const SF_SOURCES: Record<string, Source> = {
  who_lbp:{t:"World Health Organization. Low back pain — fact sheet (19 June 2023)",u:"https://www.who.int/news-room/fact-sheets/detail/low-back-pain"},
  who_sci:{t:"World Health Organization. Spinal cord injury — fact sheet",u:"https://www.who.int/news-room/fact-sheets/detail/spinal-cord-injury"},
  dewan:{t:"Dewan MC et al. Estimating the global incidence of traumatic brain injury. J Neurosurg. 2019;130(4):1080–1097",u:"https://pubmed.ncbi.nlm.nih.gov/29701556/"},
  lancet_tbi:{t:"Global Coalition for TBI. Why traumatic brain injury belongs on the global health agenda. Lancet Glob Health. 2026;14 (June)",u:"https://doi.org/10.1016/S2214-109X(26)00063-X"},
  gbd_oa:{t:"GBD 2021 Osteoarthritis Collaborators. Global burden of osteoarthritis, 1990–2020 and projections to 2050. Lancet Rheumatol. 2023;5(9):e508–e522",u:"https://doi.org/10.1016/S2665-9913(23)00163-7"},
  gbd_fx:{t:"GBD 2019 Fractures Collaborators. Global burden of bone fractures, 1990–2019. Lancet Healthy Longev. 2021;2(9):e580–e592",u:"https://pubmed.ncbi.nlm.nih.gov/34723233/"},
  who_frag:{t:"World Health Organization. Fragility fractures — fact sheet (25 September 2024)",u:"https://www.who.int/news-room/fact-sheets/detail/fragility-fractures"},
  hipfx:{t:"Epidemiology and global burden of hip fractures, 1990–2019: additional analysis of GBD 2019 (PMC10194687)",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC10194687"},
  aoa_hip:{t:"Australian Orthopaedic Association. AOANJRR milestone – one million hip replacements recorded (30 Sept 2025)",u:"https://aoa.org.au/newsitem/2025/09/30/aoanjrr-milestone---one-million-hip-replacements-recorded"},
  aoa_25:{t:"Australian Orthopaedic Association. AOANJRR milestone – 2.5 million joint replacements recorded (26 Mar 2026)",u:"https://aoa.org.au/newsitem/2026/04/02/aoanjrr-milestone---2.5-million-joint-replacements-recorded"},
  tmd:{t:"Valesan LF et al. Prevalence of temporomandibular joint disorders: a systematic review and meta-analysis. Clin Oral Investig. 2021;25(2):441–453",u:"https://pubmed.ncbi.nlm.nih.gov/33409693/"},
  mena:{t:"Jaber MA et al. Patterns of maxillofacial injuries in the Middle East and North Africa: a systematic review. Int Dent J. 2021;71(4):292–299",u:"https://pubmed.ncbi.nlm.nih.gov/34286698/"},
  mand:{t:"Retrospective study of mandibular fractures citing published ranges. Bioinformation",u:"https://www.bioinformation.net/022/973206300222102.pdf"},
  hand_nl:{t:"Incidence and treatment of hand and wrist injuries in Dutch emergency departments. Eur J Trauma Emerg Surg. 2022;48(6):4327–4332",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC9712291/"},
  hand_us:{t:"Hand in hand with healthcare: a nationwide analysis of emergency department encounters for hand ailments. J Clin Orthop Trauma. 2025;63",u:"https://profiles.foxchase.org/en/publications/hand-in-hand-with-healthcare-a-nationwide-analysis-of-emergency-d/"},
  ankle:{t:"Herzog MM et al. Epidemiology of ankle sprains and chronic ankle instability. J Athl Train. 2019;54(6):603",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6602402"},
  heel_uk:{t:"Thomas MJ et al. Plantar heel pain in middle-aged and older adults: population prevalence. BMC Musculoskelet Disord. 2019",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6642587/"},
  heel_prog:{t:"Gulle H et al. Systematic review of prognostic factors in plantar heel pain in adults. J Foot Ankle Res. 2023",u:"https://doi.org/10.1186/s13047-023-00626-y"},
  heel_run:{t:"Riel H et al. Large variation in participant eligibility criteria used in plantar heel pain research. J Foot Ankle Res. 2022;15:69",u:"https://doi.org/10.1186/s13047-022-00573-0"},
  shoulder:{t:"A systematic review of the global prevalence and incidence of shoulder pain. BMC Musculoskelet Disord. 2022;23:1073",u:"https://doi.org/10.1186/s12891-022-05973-8"},
  shoulder_life:{t:"Luime JJ et al. Prevalence and incidence of shoulder pain in the general population; a systematic review. Scand J Rheumatol. 2004;33(2):73–81",u:"https://pubmed.ncbi.nlm.nih.gov/15163107/"}
};

export const SF_HUBS: Hub[] = [
{slug:"spine",region:"Back & spine",icon:"spine",title:"Back & spine statistics",
 hero:{n:"619 million",t:"people worldwide were living with low back pain in 2020",src:"who_lbp"},
 intro:"Low back pain is the world's leading cause of disability. Most of it is managed without surgery, while serious spinal injuries affect millions of people for life.",
 stats:[
  {n:"843 million",t:"projected low back pain cases by 2050, driven largely by population growth and ageing",src:"who_lbp"},
  {n:"#1",t:"low back pain is the leading cause of disability worldwide",src:"who_lbp"},
  {n:"~90%",t:"of low back pain is non-specific: no specific disease or structural cause can be identified",src:"who_lbp"},
  {n:"15.4 million",t:"people were estimated to be living with spinal cord injury in 2021",src:"who_sci"},
  {n:"Most",t:"spinal cord injuries are caused by trauma such as falls, road traffic injuries or violence, and are therefore preventable",src:"who_sci"}],
 context:"Because about nine in ten cases of low back pain have no identifiable structural cause, care usually centres on activity, education and rehabilitation. Surgery is generally reserved for specific problems such as nerve compression, instability, fractures or spinal cord injury.",
 guides:[]},

{slug:"knee",region:"Knee",icon:"knee",title:"Knee statistics",
 hero:{n:"595 million",t:"people had osteoarthritis in 2020, and the knee was the most commonly affected joint",src:"gbd_oa"},
 intro:"The knee is the joint most affected by osteoarthritis worldwide, and the number of people living with knee osteoarthritis is projected to rise sharply by 2050.",
 stats:[
  {n:"7.6%",t:"of the world's population had osteoarthritis in 2020",src:"gbd_oa"},
  {n:"+74.9%",t:"projected increase in knee osteoarthritis cases between 2020 and 2050",src:"gbd_oa"},
  {n:"20.4%",t:"of osteoarthritis was attributed to high body mass index",src:"gbd_oa"},
  {n:"2.5 million",t:"joint replacements recorded by Australia's national joint replacement registry as of March 2026",src:"aoa_25"}],
 chart:{title:"Projected rise in osteoarthritis cases by joint, 2020 to 2050",unit:"%",rows:[["Other joints",95.1],["Hip",78.6],["Knee",74.9],["Hand",48.6]],src:"gbd_oa"},
 context:"Rising case numbers are expected to increase demand for knee care, including physiotherapy, weight management and, for late-stage osteoarthritis, joint replacement.",
 guides:["signs-you-need-knee-surgery","knee-replacement-recovery","acl-tear-without-surgery"]},

{slug:"brain",region:"Brain & head",icon:"brain",title:"Traumatic brain injury statistics",
 hero:{n:"69 million",t:"people worldwide are estimated to sustain a traumatic brain injury (TBI) each year",src:"dewan"},
 intro:"Traumatic brain injury is one of the largest and most neglected injury burdens in the world, and most cases occur in low- and middle-income countries.",
 stats:[
  {n:"939",t:"TBIs per 100,000 people each year globally, across all causes and severities",src:"dewan"},
  {n:"~10 to 1",t:"mild TBI (about 740 per 100,000) is roughly ten times more common than severe TBI (about 73 per 100,000)",src:"dewan"},
  {n:"89%",t:"of TBI cases occur in low- and middle-income countries",src:"lancet_tbi"},
  {n:"Under 40",t:"TBI is described as the leading cause of death and disability in people younger than 40",src:"lancet_tbi"}],
 chart:{title:"Estimated TBI incidence per 100,000 people, by WHO region",unit:"",rows:[["North America",1299],["Europe",1012],["Eastern Mediterranean",897],["Africa",801]],src:"dewan",note:"The authors note incidence appears highest where data quality is highest, so regional differences partly reflect reporting."},
 context:"Most TBIs are mild and managed without surgery. Neurosurgery may be needed for some moderate and severe injuries, for example to relieve pressure from bleeding.",
 guides:["what-is-a-meningioma","meningioma-symptoms","meningioma-treatment-options"]},

{slug:"jaw",region:"Jaw & face",icon:"jaw",title:"Jaw (TMJ) & facial fracture statistics",
 hero:{n:"~31%",t:"of adults and older adults have a temporomandibular joint (jaw joint) disorder",src:"tmd"},
 intro:"Jaw joint problems are surprisingly common, and the lower jaw (mandible) is the facial bone most often broken in injuries.",
 stats:[
  {n:"~11%",t:"of children and adolescents have a temporomandibular joint disorder",src:"tmd"},
  {n:"Most common",t:"jaw joint disorder in adults: disc displacement with reduction (a clicking jaw)",src:"tmd"},
  {n:"36–59%",t:"of all maxillofacial fractures involve the mandible",src:"mand"},
  {n:"Road traffic",t:"accidents were the most common cause of maxillofacial fractures across the Middle East and North Africa, and the mandible was the most commonly injured site",src:"mena"}],
 chart:{title:"Prevalence of temporomandibular joint disorders",unit:"%",rows:[["Adults and older adults",31.1],["Children and adolescents",11.3]],src:"tmd"},
 context:"Most jaw joint disorders are managed without surgery. Jaw fractures are often treated surgically, depending on the fracture's location and displacement.",
 guides:[]},

{slug:"hand-wrist",region:"Hand & wrist",icon:"hand",title:"Hand & wrist injury statistics",
 hero:{n:"29 million",t:"US emergency department visits for hand ailments between 2016 and 2021",src:"hand_us"},
 intro:"Hand and wrist injuries are among the most common reasons people visit an emergency department.",
 stats:[
  {n:"~25%",t:"of all injuries presenting to Dutch emergency departments in 2016 were hand or wrist injuries",src:"hand_nl"},
  {n:"3%",t:"of those hand and wrist injuries were admitted directly or needed emergency surgery",src:"hand_nl"},
  {n:"Lacerations",t:"were the most common reason for US emergency visits for hand ailments, followed by closed distal radius (wrist) fractures",src:"hand_us"},
  {n:"96%",t:"of US emergency patients with hand ailments were discharged home",src:"hand_us"},
  {n:"Wrist",t:"the distal forearm is one of the most common sites of fragility fractures, alongside the spine, hip and upper arm",src:"who_frag"}],
 context:"Most hand and wrist injuries are treated in the emergency department or clinic. Hand surgery may be needed for some fractures, tendon and nerve injuries.",
 guides:[]},

{slug:"ankle",region:"Ankle",icon:"ankle",title:"Ankle injury statistics",
 hero:{n:"~2 million",t:"acute ankle sprains occur each year in the United States",src:"ankle"},
 intro:"The ankle sprain is one of the most common musculoskeletal injuries, and its long-term effects are often underestimated.",
 stats:[
  {n:"Up to 70%",t:"of people who sprain an ankle may develop residual physical disability, including chronic ankle instability",src:"ankle"},
  {n:"Half",t:"of ankle sprains treated in US emergency departments reportedly did not happen during sport",src:"ankle"},
  {n:"Most common",t:"fractures of the lower leg, including the kneecap, tibia, fibula and ankle, were the most common and burdensome fractures worldwide in 2019",src:"gbd_fx"},
  {n:"178 million",t:"new fractures (all sites) occurred worldwide in 2019",src:"gbd_fx"}],
 context:"Most ankle sprains are treated without surgery. Surgery may be considered for some fractures and for ankles that remain unstable despite rehabilitation.",
 guides:[]},

{slug:"foot",region:"Foot & heel",icon:"foot",title:"Foot & heel pain statistics",
 hero:{n:"9.6%",t:"of adults aged 50 and over in a UK population study had plantar heel pain",src:"heel_uk"},
 intro:"Plantar heel pain, often called plantar fasciitis, is one of the most common and troublesome foot conditions.",
 stats:[
  {n:"7.9%",t:"of adults aged 50 and over had disabling plantar heel pain",src:"heel_uk"},
  {n:"4–10%",t:"estimated prevalence of plantar heel pain in the general population",src:"heel_prog"},
  {n:"8–31%",t:"of runners are affected by plantar heel pain",src:"heel_run"},
  {n:"43%",t:"of people with plantar heel pain in the UK study had seen a GP about foot pain in the previous 12 months",src:"heel_uk"}],
 context:"Plantar heel pain is usually treated without surgery, with stretching, taping, footwear and education as common first steps.",
 guides:[]},

{slug:"hip",region:"Hip",icon:"hip",title:"Hip fracture & hip replacement statistics",
 hero:{n:"14.2 million",t:"hip fractures were estimated worldwide in 2019",src:"hipfx"},
 intro:"Hip fractures are among the most serious injuries in older adults, and hip osteoarthritis is projected to rise faster than knee osteoarthritis.",
 stats:[
  {n:"Most serious",t:"hip and spine fractures are considered the most serious fragility fractures",src:"who_frag"},
  {n:"+78.6%",t:"projected increase in hip osteoarthritis cases between 2020 and 2050",src:"gbd_oa"},
  {n:"1 million",t:"hip replacements recorded by Australia's national joint replacement registry by September 2025",src:"aoa_hip"},
  {n:"455 million",t:"people had acute or long-term symptoms of a fracture (all sites) in 2019",src:"gbd_fx"}],
 context:"Most hip fractures are treated with surgery. Hip replacement is a common treatment for late-stage hip osteoarthritis.",
 guides:[]},

{slug:"shoulder",region:"Shoulder",icon:"shoulder",title:"Shoulder pain statistics",
 hero:{n:"16%",t:"median community prevalence of shoulder pain across 61 studies worldwide",src:"shoulder"},
 intro:"After low back pain and knee pain, shoulder pain is estimated to be the third most common musculoskeletal complaint.",
 stats:[
  {n:"#3",t:"shoulder pain is estimated to be the third most common musculoskeletal complaint, after low back and knee pain",src:"shoulder"},
  {n:"37.8",t:"new cases of shoulder pain per 1,000 people each year (median incidence)",src:"shoulder"},
  {n:"Up to 67%",t:"of people may experience shoulder pain in their lifetime, depending on the study",src:"shoulder_life"}],
 context:"Most shoulder pain is managed with physiotherapy and activity changes. Surgery may be considered for some rotator cuff tears, instability, arthritis and fractures.",
 guides:["rotator-cuff-repair","shoulder-bursitis","shoulder-dislocation-surgery"]}
];
