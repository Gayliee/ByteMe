/* ============================================================
   JUAN RIGHTS — the law corpus

   Every act in here is a full Know Your Shield card. One shape, no
   second-class entries, so a law that someone finds by browsing reads
   exactly like one the matcher found for them.

   TO ADD A LAW: copy a block and fill it in.

     ra          the Republic Act number, as a string
     year        the year it was enacted
     name        the short name people actually use
     tl          the Tagalog name, or a plain-Tagalog gloss
     protects    one sentence: what this gives the person holding the phone
     notCovered  one sentence: the honest limit, so nobody over-claims
     say         lines to say out loud at the counter. Taglish is fine.
                 Short enough to read off a screen while someone waits.
     provision   the verbatim operative text, or null. KEEP IT NULL until
                 two of us have read it against the official text on
                 LawPhil. The card says so on screen. We quote nothing we
                 have not checked.
     sectionRef  which section that quote comes from, or null if we have
                 not pinned it down yet.
     agencies    codes from AGENCIES in data.js, in the order to try them
     kw          what someone would actually type, in Tagalog, Taglish and
                 English. The matcher scores against these, so misspellings
                 and everyday phrasings belong here more than legal terms.

   The LawPhil link is built from ra and year. Add a `url` to override it
   where an act sits at a different address.
   ============================================================ */

/* LawPhil files its statutes by year. A handful of older acts sit
   elsewhere, which is what the url override is for. */
function lawphil(ra, year) {
  return 'https://lawphil.net/statutes/repacts/ra' + year + '/ra_' + ra + '_' + year + '.html';
}

const LIBRARY = [

/* ============================================================
   HEALTHCARE
   ============================================================ */
{ id: 'health', name: 'Healthcare', tl: 'Kalusugan',
  blurb: 'Hospitals, PhilHealth, medicine, mental health and maternity.',
  icon: 'health', hue: 'rose', acts: [

  { ra: '10932', year: 2017,
    name: 'Anti-Hospital Deposit Law',
    tl: 'Batas Laban sa Paniningil ng Deposito',
    protects: 'Hospitals and clinics may not demand a deposit or advance payment before giving basic emergency care.',
    notCovered: 'Covers emergency and serious cases only. It does not cancel the bill afterwards, and it does not force a hospital to admit you for something that is not an emergency.',
    say: [
      'RA 10932 po, ang Anti-Hospital Deposit Law. Bawal pong humingi ng deposit bago ang emergency treatment.',
      'Emergency po ito. Hindi po kami tumatanggi sa bill — gamutin po muna, pag-usapan natin ang bayad pagkatapos.'
    ],
    provision: null, sectionRef: 'Sec. 1, amending RA 8344',
    agencies: ['DOH', 'PH', 'PAO'],
    kw: ['deposit','paunang bayad','down payment','emergency','er','ospital','hospital','ayaw gamutin','bayad muna','walang pera','tumanggi','refuse treatment','advance payment','ambulance','nagdurugo','critical'] },

  { ra: '9439', year: 2007,
    name: 'Anti-Hospital Detention Law',
    tl: 'Batas Laban sa Pagpigil ng Pasyente',
    protects: 'A hospital may not hold a patient, a body, or your documents because a bill is unpaid. You sign a promissory note and you go home.',
    notCovered: 'The debt stays. The hospital can still collect it the ordinary way, and it may hold on to the bill itself until arrangements are made.',
    say: [
      'RA 9439 po. Bawal pong pigilan ang pasyente dahil sa hindi bayad na bill.',
      'Handa po akong pumirma ng promissory note. Pauwiin na po kami.'
    ],
    provision: null, sectionRef: 'Secs. 1–2',
    agencies: ['DOH', 'PAO'],
    kw: ['detention','pinipigilan','hindi pinapauwi','hostage','bill','utang','promissory note','bangkay','remains','discharge','hindi makalabas','nakakulong sa ospital','pinapauwi','paaalisin','hindi ako paaalisin','hindi nagbabayad','hawak ang pasyente','pinipigil'] },

  { ra: '11223', year: 2019,
    name: 'Universal Health Care Act',
    tl: 'Batas sa Unibersal na Pangangalagang Pangkalusugan',
    protects: 'Every Filipino is automatically a PhilHealth member. You do not have to be employed, and you do not have to present a membership card to be covered.',
    notCovered: 'Coverage is not the same as free. Benefit packages have limits, and not every service or facility is included.',
    say: [
      'RA 11223 po, ang Universal Health Care Act. Automatic po ang lahat ng Pilipino sa PhilHealth.',
      'Hindi po kailangan ng card para maging miyembro. Pakicheck na lang po ang coverage ko.'
    ],
    provision: null, sectionRef: 'Secs. 5–8',
    agencies: ['PH', 'DOH'],
    kw: ['philhealth','universal health care','uhc','walang philhealth','hindi miyembro','member','coverage','libre','konsulta','benefit','automatic enrollment','walang card'] },

  { ra: '11036', year: 2018,
    name: 'Mental Health Act',
    tl: 'Batas sa Kalusugang Pangkaisipan',
    protects: 'Mental health care is part of basic health services, must be available in your own community, and cannot be used as grounds to discriminate against you at work or at school.',
    notCovered: 'It does not by itself pay for private therapy or medication, and services are still thin in many areas.',
    say: [
      'RA 11036 po, ang Mental Health Act. Bahagi po ng basic health services ang mental health.',
      'Bawal po ang diskriminasyon dahil sa mental health condition.'
    ],
    provision: null, sectionRef: 'Secs. 5–7',
    agencies: ['DOH', 'CHR', 'DOLE'],
    kw: ['mental health','kalusugan ng isip','depression','anxiety','psychiatric','therapy','counseling','suicidal','stigma','diskriminasyon','sikolohiko','baliw','confinement'] },

  { ra: '11210', year: 2019,
    name: '105-Day Expanded Maternity Leave Law',
    tl: 'Batas sa 105 Araw na Maternity Leave',
    protects: 'A hundred and five days of paid maternity leave for every working mother, public or private, married or not, with an option to extend unpaid and to transfer part of it to the father or a caregiver.',
    notCovered: 'The SSS pays the benefit for private workers, so your contributions and notice matter. It does not cover every informal arrangement automatically.',
    say: [
      'RA 11210 po, ang Expanded Maternity Leave Law. 105 days po ang paid maternity leave.',
      'Hindi po kailangang kasal ang nanay para mabigyan nito.'
    ],
    provision: null, sectionRef: 'Secs. 3–6',
    agencies: ['DOLE', 'PCW', 'PH'],
    kw: ['maternity','buntis','pregnant','panganak','leave','105 days','sss','maternity benefit','solo parent','paternity','nanay','ina','ayaw bigyan ng leave'] },

  { ra: '11148', year: 2018,
    name: 'Kalusugan at Nutrisyon ng Mag-Nanay Act',
    tl: 'Batas sa Unang 1,000 Araw',
    protects: 'Health and nutrition care for pregnant women, new mothers and children through the first 1,000 days of life, delivered through the barangay health system.',
    notCovered: 'Delivery depends on your local government unit, so what is actually available varies from barangay to barangay.',
    say: [
      'RA 11148 po, ang First 1,000 Days law. May karapatan po sa nutrition at health services ang nanay at sanggol.',
      'Saan po ako pwedeng magpa-check up para dito sa barangay?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DOH', 'DSWD'],
    kw: ['first 1000 days','nutrisyon','nutrition','malnutrition','sanggol','infant','breastfeeding','buntis','prenatal','stunting','payat na bata','barangay health'] },

  { ra: '11463', year: 2019,
    name: 'Malasakit Centers Act',
    tl: 'Batas sa Malasakit Center',
    protects: 'One desk inside a public hospital that brings DOH, PhilHealth, DSWD and PCSO together, so you apply for medical help once instead of queuing at four offices.',
    notCovered: 'It is a desk, not a guarantee of a particular amount. What you get still depends on each agency’s own assistance rules.',
    say: [
      'RA 11463 po. May Malasakit Center po dito — saan po ito?',
      'Gusto ko pong mag-apply ng medical assistance sa Malasakit Center.'
    ],
    provision: null, sectionRef: null,
    agencies: ['DOH', 'DSWD', 'PH'],
    kw: ['malasakit','medical assistance','tulong','pcso','dswd','guarantee letter','walang pambayad','hospital bill','financial assistance','ayuda'] },

  { ra: '11215', year: 2019,
    name: 'National Integrated Cancer Control Act',
    tl: 'Batas sa Pagkontrol ng Kanser',
    protects: 'A national cancer programme with a Cancer Assistance Fund, cancer medicines in the benefit package, and protection from discrimination for cancer survivors.',
    notCovered: 'Funds and medicine supply are limited and allocated, so being covered does not mean every treatment is available on demand.',
    say: [
      'RA 11215 po, ang National Integrated Cancer Control Act.',
      'May Cancer Assistance Fund po. Paano po mag-apply para sa gamot at treatment?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DOH', 'PH', 'DSWD'],
    kw: ['cancer','kanser','chemo','chemotherapy','radiation','tumor','cancer assistance','gamot sa kanser','survivor','diskriminasyon sa trabaho'] },

  { ra: '11166', year: 2018,
    name: 'Philippine HIV and AIDS Policy Act',
    tl: 'Batas sa HIV at AIDS',
    protects: 'Free, confidential HIV testing and treatment, and a ban on discrimination at work, at school, in hospitals and in insurance. Minors 15 and over can consent to their own test.',
    notCovered: 'Confidentiality has narrow legal exceptions, and the ban on discrimination is enforced by complaint, not automatically.',
    say: [
      'RA 11166 po, ang Philippine HIV and AIDS Policy Act. Confidential po ang HIV status ko.',
      'Bawal po ang diskriminasyon dahil sa HIV status — sa trabaho, sa eskwela at sa ospital.'
    ],
    provision: null, sectionRef: null,
    agencies: ['DOH', 'CHR', 'DOLE'],
    kw: ['hiv','aids','test','confidential','disclosure','diskriminasyon','sinibak sa trabaho','art','antiretroviral','positive','status','stigma'] },

  { ra: '11959', year: 2023,
    name: 'Regional Specialty Centers Act',
    tl: 'Batas sa Regional Specialty Centers',
    protects: 'Heart, lung, kidney, cancer, trauma and other specialty centres inside DOH regional hospitals, so specialised care does not mean a trip to Manila.',
    notCovered: 'Centres are being built out over time. A centre named in the law may not yet be operating in your region.',
    say: [
      'RA 11959 po. Dapat po may specialty center sa DOH regional hospital namin.',
      'May heart o cancer center po ba dito, o kailangan pa po talagang pumunta ng Maynila?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DOH', 'PH'],
    kw: ['specialty center','regional hospital','puso','heart','kidney','dialysis','cancer center','trauma','lung center','province','malayo sa manila','referral'] },

  { ra: '11712', year: 2022,
    name: 'Public Health Emergency Benefits for Health Care Workers',
    tl: 'Benepisyo ng Health Workers sa Public Health Emergency',
    protects: 'Allowances, sickness and death compensation, free accommodation, transport and meals for health workers during a declared public health emergency.',
    notCovered: 'It applies during a declared public health emergency. Outside one, the ordinary labour and hazard pay rules apply instead.',
    say: [
      'RA 11712 po. Health care worker po ako — may karapatan po ako sa health emergency allowance.',
      'Kailan po ibibigay ang benepisyo na nakasaad sa batas?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DOH', 'DOLE'],
    kw: ['health worker','nurse','nars','doctor','hazard pay','allowance','pandemic','covid','emergency','hindi binabayaran','frontliner','benepisyo'] },

  { ra: '11332', year: 2020,
    name: 'Mandatory Reporting of Notifiable Diseases',
    tl: 'Batas sa Pag-uulat ng Nakahahawang Sakit',
    protects: 'A national disease surveillance system, with the duty to report outbreaks resting on health facilities rather than on you.',
    notCovered: 'It creates reporting duties and penalties. It is not a source of benefits or treatment for an individual patient.',
    say: [
      'RA 11332 po. Dapat po i-report ng facility ang notifiable disease sa DOH.',
      'Sino po ang nag-uulat nito, at saan po napupunta ang report?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DOH'],
    kw: ['outbreak','epidemic','notifiable','dengue','measles','tigdas','reporting','surveillance','quarantine','nakahahawa','contagious','sakit'] },

  { ra: '11900', year: 2022,
    name: 'Vaporized Nicotine and Non-Nicotine Products Regulation Act',
    tl: 'Batas sa Vape at Heated Tobacco',
    protects: 'Rules on the sale, labelling and marketing of vapes and heated tobacco, including a ban on selling to anyone under 18.',
    notCovered: 'It regulates the product. It does not provide treatment for nicotine dependence, and enforcement rests with the DTI and local government.',
    say: [
      'RA 11900 po. Bawal pong ibenta ang vape sa wala pang 18.',
      'Pwede po ba akong magreklamo tungkol sa benta ng vape malapit sa eskwelahan?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DTI', 'DOH', 'FDA'],
    kw: ['vape','vaping','e-cigarette','heated tobacco','minor','menor de edad','under 18','sigarilyo','nicotine','benta sa bata','flavored'] },

  { ra: '10611', year: 2013,
    name: 'Food Safety Act',
    tl: 'Batas sa Kaligtasan ng Pagkain',
    protects: 'Food sold to you must be safe, properly labelled and traceable, with the FDA and the Department of Agriculture responsible for enforcing it.',
    notCovered: 'Street food and very small informal sellers are difficult to reach in practice, and a complaint takes time to act on.',
    say: [
      'RA 10611 po, ang Food Safety Act. Gusto ko pong magreklamo tungkol sa pagkaing ito.',
      'Saan po ako pwedeng magsumbong sa FDA o DA?'
    ],
    provision: null, sectionRef: null,
    agencies: ['FDA', 'DA', 'DOH'],
    kw: ['food safety','pagkain','nalason','food poisoning','expired','panis','label','ingredients','restaurant','karinderya','fda','reklamo sa pagkain'] },

  { ra: '10354', year: 2012,
    name: 'Responsible Parenthood and Reproductive Health Act',
    tl: 'Batas sa Responsableng Pagiging Magulang at Reproductive Health',
    protects: 'Access to family planning information, supplies and services in public health facilities, and reproductive health education.',
    notCovered: 'Some provisions were struck down by the Supreme Court, and supply at a given health centre depends on local funding.',
    say: [
      'RA 10354 po, ang RH Law. May karapatan po ako sa family planning information at services.',
      'May available po ba dito sa health center, o saan po ako pwedeng pumunta?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DOH', 'PCW'],
    kw: ['reproductive health','rh law','family planning','contraceptive','pills','iud','ligation','vasectomy','buntis','sex education','health center','libreng gamot'] },

  { ra: '10351', year: 2012,
    name: 'Sin Tax Reform Act',
    tl: 'Batas sa Sin Tax',
    protects: 'Higher taxes on alcohol and tobacco, with the revenue earmarked for health, which is what funds much of PhilHealth coverage for the poor.',
    notCovered: 'It is a tax and funding law. It gives no direct personal claim to a service.',
    say: [
      'RA 10351 po, ang Sin Tax Reform Act. Dito po galing ang pondo ng health coverage.'
    ],
    provision: null, sectionRef: null,
    agencies: ['DOH', 'PH'],
    kw: ['sin tax','alcohol','tobacco','sigarilyo','buwis','tax','pondo','health funding','philhealth funding'] },

  { ra: '10028', year: 2010,
    name: 'Expanded Breastfeeding Promotion Act',
    tl: 'Batas sa Pagpapasuso',
    protects: 'A lactation station at work and in public places, and paid lactation breaks, so a nursing mother does not have to choose between her job and feeding her child.',
    notCovered: 'Very small workplaces can apply for exemption, and enforcement usually starts with a complaint to DOLE.',
    say: [
      'RA 10028 po. Dapat po may lactation station at lactation break dito.',
      'Nagpapasuso po ako — saan po ang lactation room?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DOLE', 'DOH', 'PCW'],
    kw: ['breastfeeding','pagpapasuso','lactation','gatas','nursing mother','pumping','milk','trabaho','lactation room','break','nanay'] },

  { ra: '9711', year: 2009,
    name: 'Food and Drug Administration Act',
    tl: 'Batas sa FDA',
    protects: 'An FDA with real power to test, register, recall and seize unsafe food, medicine, cosmetics and devices, and to act on your complaint.',
    notCovered: 'The FDA acts on products and establishments. It does not award you damages; that is a separate civil case.',
    say: [
      'RA 9711 po. FDA-registered po ba ang produktong ito?',
      'Gusto ko pong i-report ang produktong ito sa FDA.'
    ],
    provision: null, sectionRef: null,
    agencies: ['FDA', 'DOH', 'DTI'],
    kw: ['fda','gamot','medicine','fake','peke','cosmetics','supplement','registered','recall','notification','unsafe','walang fda'] },

  { ra: '9502', year: 2008,
    name: 'Cheaper and Quality Medicines Act',
    tl: 'Batas sa Murang Gamot',
    protects: 'Lower medicine prices through generics, parallel importation and a maximum retail price the President can impose on essential drugs.',
    notCovered: 'Price caps apply only to drugs actually placed under them, and a pharmacy can still be out of stock.',
    say: [
      'RA 9502 po. May generic po ba nito na mas mura?',
      'Pwede po bang ipakita ang presyo ng generic na katumbas nito?'
    ],
    provision: null, sectionRef: null,
    agencies: ['FDA', 'DOH', 'DTI'],
    kw: ['gamot','medicine','mahal','generic','branded','presyo','price','botika','pharmacy','maximum retail price','mrp','mura'] },

  { ra: '7875', year: 1995,
    name: 'National Health Insurance Act',
    tl: 'Batas sa Pambansang Segurong Pangkalusugan',
    protects: 'The law that created PhilHealth and the national health insurance programme that RA 11223 later made universal.',
    notCovered: 'Heavily amended since. For what applies to you today, read it together with the Universal Health Care Act.',
    say: [
      'RA 7875 po, ang batas na lumikha ng PhilHealth.'
    ],
    provision: null, sectionRef: null,
    agencies: ['PH', 'DOH'],
    kw: ['philhealth','national health insurance','nhip','medicare','insurance','premium','contribution','benefit'] },

  { ra: '12293', year: 2025,
    name: 'Upgrading Quirino Province Medical Center',
    tl: 'Pag-angat ng Quirino Province Medical Center',
    protects: 'Upgrades the Quirino Province Medical Center to a Level III general hospital, with the bed capacity and specialist services that level requires.',
    notCovered: 'A single-facility law. It changes what one hospital must provide and nothing about any other.',
    say: [
      'RA 12293 po. Level III general hospital na po dapat ang QPMC.'
    ],
    provision: null, sectionRef: null,
    agencies: ['DOH', 'PH'],
    kw: ['quirino','qpmc','level 3','level iii','hospital','upgrade','bed capacity','province','cagayan valley'] },

  { ra: '12210', year: 2025,
    name: 'Hospital capacity laws (PGH, Lucena, Wao, Bacoor)',
    tl: 'Mga Batas sa Kapasidad ng Ospital',
    protects: 'Raises PGH to 2,200 beds, creates a 100-bed Lucena City hospital, and expands the Wao District and Southern Tagalog Regional Hospitals. RA 12210 through 12213.',
    notCovered: 'Bed capacity on paper arrives before beds in the ward. Each expansion depends on its own funding.',
    say: [
      'RA 12210 po. Dapat pong dagdagan ang bed capacity ng ospital na ito.'
    ],
    provision: null, sectionRef: null,
    agencies: ['DOH', 'PH'],
    kw: ['pgh','philippine general hospital','lucena','wao','bacoor','southern tagalog','bed capacity','kama','walang bakante','expansion','district hospital'] }

  ]},

/* ============================================================
   EDUCATION
   ============================================================ */
{ id: 'education', name: 'Education', tl: 'Edukasyon',
  blurb: 'Enrolment, tuition, scholarships and learners with disabilities.',
  icon: 'education', hue: 'sky', acts: [

  { ra: '10931', year: 2017,
    name: 'Universal Access to Quality Tertiary Education Act',
    tl: 'Batas sa Libreng Kolehiyo',
    protects: 'No tuition and no mandatory school fees at state universities and colleges, local universities and state-run technical-vocational schools.',
    notCovered: 'It does not cover private schools, and some charges fall outside the definition of mandatory fees. Living costs are handled by the separate subsidy, not by this.',
    say: [
      'RA 10931 po, ang Free Higher Education Act. Walang tuition at mandatory fees sa SUC.',
      'Pwede po bang makita ang breakdown ng sinisingil, kung alin ang mandatory fee?'
    ],
    provision: null, sectionRef: 'Secs. 4–6',
    agencies: ['CHED', 'UNIFAST'],
    kw: ['libreng kolehiyo','free tuition','suc','state university','singil','tuition','miscellaneous','mandatory fees','enrollment','enrol','may bayad pa rin','lucuc','tesda'] },

  { ra: '11650', year: 2022,
    name: 'Inclusive Education Act',
    tl: 'Batas sa Inklusibong Edukasyon',
    protects: 'A school may not refuse a learner with a disability. Public schools must take them in and provide the support and accommodations they need.',
    notCovered: 'Learning resource centres are still being rolled out, so the support actually available varies by division and by school.',
    say: [
      'RA 11650 po, ang Inclusive Education Act. Bawal pong tanggihan ang learner na may disability.',
      'Ano po ang accommodation na pwede para sa anak ko?'
    ],
    provision: null, sectionRef: 'Secs. 4–8',
    agencies: ['DEPED', 'NCDA', 'CHR'],
    kw: ['inclusive education','sped','autism','adhd','disability','pwd','special needs','ayaw tanggapin','tinanggihan','enrolment','deaf','bulag','blind','learning disability','down syndrome'] },

  { ra: '10627', year: 2013,
    name: 'Anti-Bullying Act',
    tl: 'Batas Laban sa Pambu-bully',
    protects: 'Every school must have an anti-bullying policy, must act on a report, and must protect the learner who reported it from retaliation.',
    notCovered: 'It puts the duty on schools. It is not itself a criminal charge against the bully, and it covers basic education rather than college.',
    say: [
      'RA 10627 po, ang Anti-Bullying Act. May obligasyon po ang paaralan na aksyunan ang report na ito.',
      'Pwede ko po bang makita ang anti-bullying policy ng school at ang child protection committee?'
    ],
    provision: null, sectionRef: 'Secs. 2–4',
    agencies: ['DEPED', 'CHR', 'PNP'],
    kw: ['bully','bullying','pambu-bully','cyberbullying','binubully','school','guro','teacher','retaliation','ayaw aksyunan','child protection','natatakot pumasok'] },

  { ra: '10533', year: 2013,
    name: 'Enhanced Basic Education Act (K to 12)',
    tl: 'Batas sa K to 12',
    protects: 'Basic education is kindergarten plus twelve years, with senior high school tracks, and a curriculum that must use the learner\u2019s own language in the early grades.',
    notCovered: 'A framework law. Complaints about a specific school usually go through the DepEd division office rather than through this act.',
    say: [
      'RA 10533 po, ang K to 12 law. Kasama po sa basic education ang senior high school.',
      'Anong track po ang available dito, at paano po ang paglipat?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DEPED', 'TESDA'],
    kw: ['k to 12','k-12','senior high','shs','junior high','track','strand','curriculum','mother tongue','kindergarten','basic education','grade 11','grade 12'] },

  { ra: '10157', year: 2012,
    name: 'Kindergarten Education Act',
    tl: 'Batas sa Kindergarten',
    protects: 'Kindergarten is compulsory and free in public schools, and it is the entry point to Grade 1.',
    notCovered: 'It sets the system. Age-cutoff and documentary questions are handled by DepEd issuances, not by the act itself.',
    say: [
      'RA 10157 po. Libre at kasama na po sa basic education ang kindergarten.',
      'Pwede po bang mag-enrol ang anak ko sa kinder dito?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DEPED'],
    kw: ['kindergarten','kinder','prep','5 years old','enrol','libre','compulsory','grade 1','edad','age requirement'] },

  { ra: '11510', year: 2020,
    name: 'Alternative Learning System Act',
    tl: 'Batas sa Alternative Learning System',
    protects: 'A permanent, funded route back into education for out-of-school youth and adults, with certification equivalent to elementary and secondary completion.',
    notCovered: 'Programme availability depends on your community ALS implementer and schedule.',
    say: [
      'RA 11510 po, ang ALS Act. Out-of-school po ako — paano po ako makakabalik sa pag-aaral?',
      'Saan po ang pinakamalapit na ALS community learning center?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DEPED', 'TESDA'],
    kw: ['als','alternative learning','out of school','osy','hindi nakatapos','drop out','dropout','equivalency','accreditation','a&e test','adult learner','balik aral'] },

  { ra: '10687', year: 2015,
    name: 'UniFAST Act',
    tl: 'Batas sa UniFAST',
    protects: 'One system for all government student financial assistance, so scholarships, grants and student loans are applied for and tracked in one place.',
    notCovered: 'It unifies administration. It does not itself create an entitlement to a particular scholarship.',
    say: [
      'RA 10687 po, ang UniFAST Act. Saan po ako pwedeng mag-apply ng StuFAP?',
      'Ano po ang requirements at deadline para sa grant na ito?'
    ],
    provision: null, sectionRef: null,
    agencies: ['UNIFAST', 'CHED'],
    kw: ['unifast','scholarship','stufap','grant','student loan','financial assistance','tulong sa pag-aaral','iskolar','apply','tes','tertiary education subsidy'] },

  { ra: '12325', year: 2026,
    name: 'Enhancing Universal Access to Quality Tertiary Education',
    tl: 'Pagpapalawak ng Libreng Kolehiyo',
    protects: 'Amends RA 10931 so the Tertiary Education Subsidy also covers internship and related learning experience, licensure exam costs, and allowances for students with disabilities.',
    notCovered: 'An amendment. The free tuition rules themselves still sit in RA 10931.',
    say: [
      'RA 12325 po. Kasama na po sa TES ang internship, RLE at licensure exam.',
      'May allowance po ba para sa students with disabilities?'
    ],
    provision: null, sectionRef: null,
    agencies: ['CHED', 'UNIFAST'],
    kw: ['tes','tertiary education subsidy','internship','rle','licensure','board exam','allowance','disability','ojt','practicum','libreng kolehiyo'] },

  { ra: '12327', year: 2026,
    name: 'Basic Education Voucher Assistance (BEVA) Act',
    tl: 'Batas sa Voucher sa Basic Education',
    protects: 'Government vouchers for qualified K-12 learners enrolling in participating private schools, administered by a new Bureau of Private Education under DepEd.',
    notCovered: 'Vouchers go to participating schools for qualified learners. It is not a blanket subsidy for any private school you choose.',
    say: [
      'RA 12327 po, ang BEVA Act. Participating school po ba kayo sa voucher program?',
      'Paano po mag-apply ng voucher para sa anak ko?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DEPED'],
    kw: ['voucher','beva','private school','esc','gastpe','subsidy','senior high','tuition','bureau of private education','mahal ang private'] },

  { ra: '12322', year: 2026,
    name: 'Amendment to the Enhanced Basic Education Act',
    tl: 'Pagbabago sa Batas ng K to 12',
    protects: 'Gives DepEd flexibility in teaching methods and requires a review of the basic education curriculum every five years.',
    notCovered: 'A governance amendment. It changes how the curriculum is reviewed, not what a school owes an individual learner.',
    say: [
      'RA 12322 po. May curriculum review po kada limang taon.'
    ],
    provision: null, sectionRef: null,
    agencies: ['DEPED'],
    kw: ['curriculum','review','k to 12','teaching method','flexible learning','deped','k-12 amendment','reform'] },

  { ra: '12321', year: 2026,
    name: 'Last Mile and GIDA Schools Act',
    tl: 'Batas sa Last Mile at GIDA na Paaralan',
    protects: 'Support for public schools in remote, isolated and disadvantaged areas, with the goal of a school within three kilometres of learners.',
    notCovered: 'A programme and funding law. Whether your own school is covered depends on how DepEd classifies it.',
    say: [
      'RA 12321 po. Last mile school po kami — ano pong suporta ang nakalaan dito?',
      'Paano po ma-classify ang school namin bilang GIDA?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DEPED'],
    kw: ['last mile','gida','remote','malayo','isolated','island','bundok','walang eskwelahan','3 km','far flung','classroom','disadvantaged'] },

  { ra: '12199', year: 2025,
    name: 'Early Childhood Care and Development (ECCD) System Act',
    tl: 'Batas sa ECCD',
    protects: 'At least one Child Development Center per barangay, with inclusive early care and development for children from birth to five.',
    notCovered: 'Rollout depends on the local government unit. The centre near you may not yet exist or be fully staffed.',
    say: [
      'RA 12199 po. Dapat po may Child Development Center ang bawat barangay.',
      'May CDC po ba dito, at pwede po bang ipasok ang anak ko?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DSWD', 'DEPED', 'DILG'],
    kw: ['eccd','child development center','cdc','day care','daycare','0 to 5','early childhood','barangay','preschool','bata','inclusive'] },

  { ra: '12028', year: 2024,
    name: 'Academic Recovery and Accessible Learning (ARAL) Program Act',
    tl: 'Batas sa ARAL Program',
    protects: 'A national tutoring and learning-recovery programme for learners who have fallen behind in reading and mathematics.',
    notCovered: 'A programme law. Access depends on your school being covered and on tutor availability.',
    say: [
      'RA 12028 po, ang ARAL Program. May tutoring po ba dito para sa anak ko?',
      'Paano po maisama ang anak ko sa learning recovery?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DEPED'],
    kw: ['aral','tutoring','remedial','hindi marunong magbasa','reading','math','learning loss','nahuhuli','catch up','literacy','numeracy'] },

  { ra: '11997', year: 2024,
    name: 'Kabalikat sa Pagtuturo Act',
    tl: 'Batas sa Teaching Allowance',
    protects: 'An annual teaching allowance for public school teachers, to cover what they currently pay for out of their own pockets.',
    notCovered: 'It covers public school teachers. Private school teachers are not included.',
    say: [
      'RA 11997 po. Public school teacher po ako — may teaching allowance po ako kada taon.',
      'Kailan po ibibigay ang allowance para sa taong ito?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DEPED', 'DOLE'],
    kw: ['teaching allowance','guro','teacher','chalk allowance','cash allowance','public school','hindi natanggap','benepisyo ng guro'] },

  { ra: '11899', year: 2022,
    name: 'Second Congressional Commission on Education (EDCOM 2) Act',
    tl: 'Batas sa EDCOM 2',
    protects: 'A commission with the mandate to review the whole education system and report on what is failing and why.',
    notCovered: 'A review body. It produces findings and recommendations rather than services for a learner.',
    say: [
      'RA 11899 po, ang EDCOM 2. Nagre-review po ito ng buong sistema ng edukasyon.'
    ],
    provision: null, sectionRef: null,
    agencies: ['DEPED', 'CHED', 'TESDA'],
    kw: ['edcom','edcom 2','commission','review','education system','reform','report','assessment'] },

  { ra: '11713', year: 2022,
    name: 'Excellence in Teacher Education Act',
    tl: 'Batas sa Kahusayan ng Pagsasanay ng Guro',
    protects: 'Strengthens the Teacher Education Council, teacher training institutions and scholarships for teacher education students.',
    notCovered: 'It works on teacher preparation. It does not change the terms of employment of a teacher already in service.',
    say: [
      'RA 11713 po. May scholarship po para sa teacher education students.',
      'Paano po mag-apply para sa teacher education scholarship?'
    ],
    provision: null, sectionRef: null,
    agencies: ['CHED', 'DEPED', 'UNIFAST'],
    kw: ['teacher education','bsed','beed','education student','scholarship','teacher training','tec','let','board exam','guro'] },

  { ra: '9155', year: 2001,
    name: 'Governance of Basic Education Act',
    tl: 'Batas sa Pamamahala ng Basic Education',
    protects: 'Sets who decides what in basic education, from the central office down to the school head, which is how you know whose desk your complaint belongs on.',
    notCovered: 'A governance law. It gives a learner no direct personal claim.',
    say: [
      'RA 9155 po. Sino po ang may awtoridad dito — ang school head o ang division office?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DEPED'],
    kw: ['deped','governance','school head','principal','division office','superintendent','reklamo','saan magsumbong','decs','authority'] },

  { ra: '8545', year: 1998,
    name: 'Expanded GASTPE Act',
    tl: 'Batas sa GASTPE',
    protects: 'Government assistance to students and teachers in private education, through the Education Service Contracting scheme and voucher programmes.',
    notCovered: 'Slots are limited and allocated to participating schools, so being eligible does not guarantee a slot.',
    say: [
      'RA 8545 po, ang GASTPE. ESC participating school po ba kayo?',
      'May available pong ESC slot para sa anak ko?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DEPED'],
    kw: ['gastpe','esc','education service contracting','private school','voucher','subsidy','slot','tuition discount','mahal ang private'] },

  { ra: '7796', year: 1994,
    name: 'TESDA Act',
    tl: 'Batas sa TESDA',
    protects: 'Creates TESDA and the national system of technical-vocational education, training and competency certification.',
    notCovered: 'Courses are run through accredited training institutions, and free training slots depend on current scholarship funding.',
    say: [
      'RA 7796 po. May libreng TESDA course po ba dito, at paano mag-enrol?',
      'Accredited po ba ang training center na ito sa TESDA?'
    ],
    provision: null, sectionRef: null,
    agencies: ['TESDA', 'DOLE'],
    kw: ['tesda','tech voc','vocational','nc ii','certificate','training','welding','cookery','caregiving','assessment','libreng training','skills'] },

  { ra: '7722', year: 1994,
    name: 'Higher Education Act',
    tl: 'Batas sa Mas Mataas na Edukasyon',
    protects: 'Creates CHED, which is the office that regulates colleges and universities and where a complaint about one goes.',
    notCovered: 'CHED regulates institutions. It does not overturn an individual grade or a purely internal academic decision.',
    say: [
      'RA 7722 po. CHED po ang nagre-regulate ng kolehiyo — doon po ako magsusumbong.',
      'CHED-recognized po ba ang program na ito?'
    ],
    provision: null, sectionRef: null,
    agencies: ['CHED'],
    kw: ['ched','kolehiyo','college','university','program','recognition','permit','reklamo sa kolehiyo','accreditation','higher education'] },

  { ra: '7687', year: 1994,
    name: 'Science and Technology Scholarship Act',
    tl: 'Batas sa Iskolarship sa Agham at Teknolohiya',
    protects: 'The basis of the DOST-SEI scholarships for science and technology students, aimed at those from poor families with the aptitude for it.',
    notCovered: 'It carries a return-service obligation, and selection is by examination and quota.',
    say: [
      'RA 7687 po. Paano po mag-apply sa DOST scholarship?',
      'Kailan po ang DOST-SEI scholarship exam?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DOST', 'UNIFAST'],
    kw: ['dost','dost-sei','scholarship','science','technology','engineering','iskolar','exam','return service','stem','qualifying exam'] }

  ]},

/* ============================================================
   HUMAN RIGHTS
   ============================================================ */
{ id: 'rights', name: 'Human rights', tl: 'Karapatang Pantao',
  blurb: 'Safety, abuse, harassment, privacy, disability and age.',
  icon: 'rights', hue: 'leaf', acts: [

  { ra: '9262', year: 2004,
    name: 'Anti-Violence Against Women and Their Children Act',
    tl: 'Anti-VAWC',
    protects: 'Physical, sexual, psychological and economic abuse of a woman or her child by a partner is a crime, and a barangay protection order can be issued the same day.',
    notCovered: 'A barangay protection order is temporary. Longer protection and criminal charges go through the court.',
    say: [
      'RA 9262 po, ang Anti-VAWC Law. Humihingi po ako ng Barangay Protection Order.',
      'Hindi po kailangan ng abogado para mag-apply ng BPO dito sa barangay.'
    ],
    provision: null, sectionRef: 'Secs. 8–15',
    agencies: ['VAWC', 'PNP', 'PAO', 'DSWD'],
    kw: ['vawc','violence','saktan','sinasaktan','asawa','partner','abuse','protection order','bpo','tpo','nanakit','takot','babae','anak','emotional abuse','economic abuse','hindi binibigyan ng pera','report ng vawc','lawyer','abogado','kinakaladkad','binubugbog','sinusuntok','pinagbabantaan'] },

  { ra: '11313', year: 2019,
    name: 'Safe Spaces Act (Bawal Bastos Law)',
    tl: 'Bawal Bastos',
    protects: 'Catcalling, wolf-whistling, persistent unwanted comments, stalking and online harassment are offences, on the street, at work, in school and online.',
    notCovered: 'Street offences are usually enforced by the local government and the barangay. Workplace and school cases go through their own internal mechanisms first.',
    say: [
      'RA 11313 po, ang Safe Spaces Act. Gender-based harassment po ito.',
      'Gusto ko pong magsumbong — saan po ang barangay o ang Committee on Decorum dito?'
    ],
    provision: null, sectionRef: 'Secs. 4–16',
    agencies: ['PNP', 'PCW', 'VAWC', 'CHR'],
    kw: ['bawal bastos','catcall','catcalling','catcalled','harassment','bastos','sexual harassment','stalking','online harassment','wolf whistle','sinisigawan','tinitingnan','workplace','school','pervert','nanggagago','street','kalsada','sinipol','binastos','sumisipol','pinapansin sa daan'] },

  { ra: '9710', year: 2009,
    name: 'Magna Carta of Women',
    tl: 'Magna Carta ng Kababaihan',
    protects: 'Non-discrimination and equal access to resources, employment and representation, with agencies required to act on it.',
    notCovered: 'Sets state obligations rather than a direct personal claim in most situations.',
    say: [
      'RA 9710 po, ang Magna Carta of Women. Bawal po ang diskriminasyon batay sa kasarian.',
      'May obligasyon po ang ahensya na tugunan ito.'
    ],
    provision: null, sectionRef: 'Secs. 12–22',
    agencies: ['PCW', 'CHR', 'DOLE'],
    kw: ['women','kababaihan','babae','discrimination','diskriminasyon','equal','pantay','trabaho','employment','buntis','pregnant','hindi tinanggap sa trabaho','maternity','representation','gender'] },

  { ra: '7610', year: 1992,
    name: 'Special Protection of Children Against Abuse, Exploitation and Discrimination Act',
    tl: 'Batas sa Proteksyon ng Bata',
    protects: 'The main child protection law: abuse, exploitation, child labour and cruelty against a child are criminal, and reporting is protected.',
    notCovered: 'Prosecution runs through the courts and takes time. Immediate safety usually goes through the DSWD and the police first.',
    say: [
      'RA 7610 po. Child abuse po ito — gusto ko pong i-report.',
      'Saan po ang Women and Children Protection Desk dito?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DSWD', 'PNP', 'PAO', 'CHR'],
    kw: ['child abuse','bata','sinasaktan','pinapalo','child labor','exploitation','neglect','pinabayaan','minor','wcpd','bantay bata','molest','pambubugbog sa bata'] },

  { ra: '7438', year: 1992,
    name: 'Rights of Persons Arrested, Detained or Under Custodial Investigation',
    tl: 'Karapatan ng Inaaresto',
    protects: 'If you are arrested you must be told your rights in a language you understand, given a lawyer, and allowed to see family. A confession without counsel is inadmissible.',
    notCovered: 'It governs how custody is handled. It does not decide guilt or stop a lawful arrest.',
    say: [
      'RA 7438 po. Karapatan ko pong magkaroon ng abogado bago ako sagutin ang tanong.',
      'Gusto ko pong tumawag sa PAO at sa pamilya ko.'
    ],
    provision: null, sectionRef: 'Sec. 2',
    agencies: ['PAO', 'CHR', 'PNP'],
    kw: ['arrest','inaresto','custodial','police','pulis','abogado','lawyer','miranda','rights','confession','pinipilit','detained','nakakulong','kaso'] },

  { ra: '7277', year: 1992,
    name: 'Magna Carta for Persons with Disability',
    tl: 'Magna Carta ng May Kapansanan',
    protects: 'Equal opportunity in employment, education, health and transport for persons with disability, and a ban on discrimination and ridicule.',
    notCovered: 'Amended several times since. Read it with RA 10754 for the current discounts and VAT exemption.',
    say: [
      'RA 7277 po, ang Magna Carta for Persons with Disability.',
      'Bawal po ang diskriminasyon dahil sa kapansanan.'
    ],
    provision: null, sectionRef: null,
    agencies: ['NCDA', 'CHR', 'DOLE', 'DSWD'],
    kw: ['pwd','disability','kapansanan','discrimination','diskriminasyon','accessibility','ramp','trabaho','employment','id','pwd id','wheelchair','bingi','bulag'] },

  { ra: '10754', year: 2016,
    name: 'Expanded Benefits for Persons with Disability',
    tl: 'Dagdag na Benepisyo para sa PWD',
    protects: 'A 20 per cent discount and VAT exemption for persons with disability on medicine, medical services, transport, restaurants, hotels and more.',
    notCovered: 'You need a valid PWD ID. The discount does not stack with the senior citizen discount on the same purchase.',
    say: [
      'RA 10754 po. PWD po ako — 20 percent discount at VAT exempt po ito.',
      'Heto po ang PWD ID ko.'
    ],
    provision: null, sectionRef: null,
    agencies: ['NCDA', 'DTI', 'DSWD'],
    kw: ['pwd discount','20 percent','vat exempt','pwd id','gamot','medicine','restaurant','transport','ayaw ibigay ang discount','tinanggihan','booklet'] },

  { ra: '9994', year: 2010,
    name: 'Expanded Senior Citizens Act',
    tl: 'Batas sa Senior Citizen',
    protects: 'A 20 per cent discount and VAT exemption for senior citizens on medicine, medical and dental services, transport, restaurants and funeral services, plus free flu and pneumonia vaccines for indigent seniors.',
    notCovered: 'A valid senior citizen ID is required, and the discount applies to the senior\u2019s own consumption, not to a whole group bill.',
    say: [
      'RA 9994 po. Senior citizen po ako — 20 percent discount at VAT exempt.',
      'Heto po ang senior citizen ID ko.'
    ],
    provision: null, sectionRef: null,
    agencies: ['DSWD', 'DTI', 'DOH'],
    kw: ['senior','senior citizen','matanda','discount','20 percent','vat','id','osca','gamot','libreng gamot','ayaw ibigay ang discount','pension','grocery'] },

  { ra: '11916', year: 2022,
    name: 'Increased Social Pension for Indigent Senior Citizens',
    tl: 'Dagdag na Social Pension ng Senior',
    protects: 'Raises the monthly social pension paid to indigent senior citizens through the DSWD.',
    notCovered: 'It is for indigent seniors who qualify under the DSWD assessment. It is not a universal pension.',
    say: [
      'RA 11916 po. Indigent senior po — paano po mag-apply ng social pension?',
      'Magkano na po ang buwanang social pension ngayon?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DSWD', 'DILG'],
    kw: ['social pension','senior','pension','indigent','mahirap','dswd','buwanang','ayuda','matanda','osca','listahan'] },

  { ra: '10173', year: 2012,
    name: 'Data Privacy Act',
    tl: 'Batas sa Pagkapribado ng Datos',
    protects: 'Your personal information may only be collected and used with your consent and for a declared purpose. You can ask to see it, correct it, object to its use, and complain to the National Privacy Commission.',
    notCovered: 'Journalism, research and certain government functions have exemptions. A breach notice is not automatic compensation.',
    say: [
      'RA 10173 po, ang Data Privacy Act. Ano po ang purpose ng pagkolekta ng data ko?',
      'Gusto ko pong makita, itama o ipatanggal ang personal data ko.'
    ],
    provision: null, sectionRef: null,
    agencies: ['NPC', 'CHR'],
    kw: ['data privacy','personal data','privacy','leak','breach','consent','id','picture','ipinost','pinakalat','npc','hindi ako pumayag','text scam','contacts'] },

  { ra: '11862', year: 2022,
    name: 'Expanded Anti-Trafficking in Persons Act',
    tl: 'Batas Laban sa Trafficking',
    protects: 'Strengthens the anti-trafficking law: recruiting, transporting or harbouring a person for exploitation is a crime, the victim is never liable, and online trafficking is covered.',
    notCovered: 'Consent is not a defence for the trafficker, but a case still needs evidence and takes time to build.',
    say: [
      'RA 11862 po. Trafficking po ito — gusto ko pong i-report sa 1343 Actionline.',
      'Biktima po ako, hindi po ako ang may kasalanan dito.'
    ],
    provision: null, sectionRef: null,
    agencies: ['IACAT', 'DOJ', 'DSWD', 'PNP'],
    kw: ['trafficking','tipid','ipinagbili','recruitment','illegal recruiter','abroad','pinangakuan ng trabaho','prostitution','online','1343','biktima','napadpad','pinigil ang passport'] },

  { ra: '11930', year: 2022,
    name: 'Anti-Online Sexual Abuse or Exploitation of Children (OSAEC) Act',
    tl: 'Batas Laban sa OSAEC',
    protects: 'Online sexual abuse and exploitation of children is a crime, with duties on internet service providers, platforms and money transfer services to block, preserve and report.',
    notCovered: 'Investigation runs through law enforcement. Taking content down is a separate request to the platform.',
    say: [
      'RA 11930 po, ang OSAEC Act. Gusto ko pong i-report ang online abuse na ito.',
      'Saan po ang PNP Anti-Cybercrime Group o ang NBI?'
    ],
    provision: null, sectionRef: null,
    agencies: ['PNP', 'NBI', 'DSWD', 'DOJ'],
    kw: ['osaec','online abuse','child','bata','cybersex','livestream','nude','pornography','sextortion','internet','isp','report','facebook','telegram','nakita ko'] },

  { ra: '11648', year: 2022,
    name: 'Raising the Age of Sexual Consent',
    tl: 'Pagtaas ng Age of Sexual Consent',
    protects: 'Raises the age of sexual consent from 12 to 16, so sexual activity with a child under 16 is statutory rape regardless of apparent consent.',
    notCovered: 'A narrow close-in-age exception exists. Read it with RA 7610 and the Revised Penal Code.',
    say: [
      'RA 11648 po. 16 na po ang age of sexual consent.',
      'Menor de edad po ang bata — ipapa-report ko po ito.'
    ],
    provision: null, sectionRef: null,
    agencies: ['PNP', 'DSWD', 'PAO', 'DOJ'],
    kw: ['age of consent','16','menor','minor','statutory rape','rape','bata','sexual','consent','close in age','under 16','pedophile'] },

  { ra: '11596', year: 2021,
    name: 'Prohibition of Child Marriage Law',
    tl: 'Batas Laban sa Child Marriage',
    protects: 'Marrying, arranging or officiating the marriage of anyone under 18 is a crime, including informal or customary unions.',
    notCovered: 'It criminalises the act and those who facilitate it. Support for the child afterwards comes through the DSWD.',
    say: [
      'RA 11596 po. Bawal po ang kasal ng wala pang 18 taong gulang.',
      'Pakiulat po ito sa DSWD at sa barangay.'
    ],
    provision: null, sectionRef: null,
    agencies: ['DSWD', 'PNP', 'VAWC', 'DOJ'],
    kw: ['child marriage','kasal','under 18','menor','pinakasalan','arranged','customary','pamilya','pinipilit','ikakasal','bata'] },

  { ra: '12021', year: 2024,
    name: 'Magna Carta of Filipino Seafarers',
    tl: 'Magna Carta ng Marino',
    protects: 'Rights of seafarers to fair and timely wages, safe working conditions, self-organisation, medical care, repatriation and free legal assistance.',
    notCovered: 'Claims are usually pursued through the Department of Migrant Workers and the NLRC rather than directly in court.',
    say: [
      'RA 12021 po, ang Magna Carta of Filipino Seafarers.',
      'Hindi po ako nabayaran ng sahod — saan po ako magsusumbong sa DMW?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DMW', 'DOLE', 'PAO'],
    kw: ['seafarer','marino','barko','ship','manning agency','sahod','wages','hindi binayaran','repatriation','medical','contract','ofw','nlrc','sakit sa barko'] },

  { ra: '11641', year: 2021,
    name: 'Department of Migrant Workers Act',
    tl: 'Batas sa Department of Migrant Workers',
    protects: 'Creates one department responsible for overseas Filipino workers, from recruitment rules to repatriation and reintegration.',
    notCovered: 'A reorganisation law. The substantive rights of an OFW sit in the Migrant Workers Act and the employment contract.',
    say: [
      'RA 11641 po. DMW na po ang ahensya para sa OFW.',
      'Saan po ang DMW office dito, at paano po magreklamo laban sa agency?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DMW', 'DOLE', 'PAO'],
    kw: ['ofw','dmw','poea','overseas','abroad','agency','recruiter','illegal recruitment','repatriation','uwi','sahod','employer','kontrata'] },

  { ra: '11188', year: 2019,
    name: 'Special Protection of Children in Situations of Armed Conflict',
    tl: 'Proteksyon ng Bata sa Armadong Sigalot',
    protects: 'Children must not be recruited, used, attacked or detained in armed conflict, and schools and hospitals must not be used for military purposes.',
    notCovered: 'Applies in situations of armed conflict. Ordinary child protection cases go under RA 7610.',
    say: [
      'RA 11188 po. Bawal pong gamitin ang bata sa armadong labanan.',
      'Bawal po gawing kampo ang paaralan.'
    ],
    provision: null, sectionRef: null,
    agencies: ['CHR', 'DSWD', 'DILG'],
    kw: ['armed conflict','bata','child soldier','recruit','military','rebel','evacuation','bakwit','school','paaralan','ginawang kampo','giyera'] },

  { ra: '10368', year: 2013,
    name: 'Human Rights Victims Reparation and Recognition Act',
    tl: 'Batas sa Reparasyon ng Biktima ng Martial Law',
    protects: 'Recognition and monetary reparation for victims of human rights violations during the martial law period, and a permanent roll of victims.',
    notCovered: 'The claims period has closed. What remains is recognition, memorialisation and the historical record.',
    say: [
      'RA 10368 po. Kinikilala po ng batas ang mga biktima ng martial law.'
    ],
    provision: null, sectionRef: null,
    agencies: ['CHR'],
    kw: ['martial law','marcos','reparation','biktima','victim','torture','desaparecido','claims board','recognition','memorial','1972','1986'] },

  { ra: '10353', year: 2012,
    name: 'Anti-Enforced or Involuntary Disappearance Act',
    tl: 'Batas Laban sa Sapilitang Pagkawala',
    protects: 'Enforced disappearance is a distinct crime. There is no exception for a state of war or emergency, and an order from a superior is not a defence.',
    notCovered: 'A criminal statute. Finding the person is pursued through habeas corpus and amparo, which are separate court remedies.',
    say: [
      'RA 10353 po. Nawawala po ang kapamilya ko matapos kunin — gusto ko pong magreklamo.',
      'Saan po ang CHR office dito?'
    ],
    provision: null, sectionRef: null,
    agencies: ['CHR', 'PAO', 'NBI', 'DOJ'],
    kw: ['desaparecido','disappearance','nawawala','kinuha','abducted','dinukot','military','police','habeas corpus','amparo','hindi makita','missing'] },

  { ra: '9745', year: 2009,
    name: 'Anti-Torture Act',
    tl: 'Batas Laban sa Torture',
    protects: 'Torture and cruel, inhuman or degrading treatment are crimes. A person in custody has the right to a physical and psychological examination by their own doctor.',
    notCovered: 'A criminal statute against the acts. Compensation is a separate claim.',
    say: [
      'RA 9745 po, ang Anti-Torture Act. Karapatan ko pong magpa-medical examination.',
      'Gusto ko pong tawagan ang CHR at ang PAO.'
    ],
    provision: null, sectionRef: null,
    agencies: ['CHR', 'PAO', 'NBI'],
    kw: ['torture','binugbog','pinahirapan','custody','pulis','detention','medical examination','cruel','inhuman','pinilit','confession','sapilitan'] },

  { ra: '9344', year: 2006,
    name: 'Juvenile Justice and Welfare Act',
    tl: 'Batas sa Hustisya para sa Kabataan',
    protects: 'A child in conflict with the law goes through diversion and intervention, not an adult jail, and must be kept separate from adult detainees at every stage.',
    notCovered: 'Amended by RA 10630. Serious offences by older children still go through court proceedings.',
    say: [
      'RA 9344 po. Bata po siya — hindi po dapat ikulong kasama ng matatanda.',
      'Dapat po may social worker at diversion proceedings.'
    ],
    provision: null, sectionRef: null,
    agencies: ['DSWD', 'PAO', 'PNP', 'CHR'],
    kw: ['juvenile','bata','child in conflict with the law','cicl','minor','nakulong','diversion','social worker','age of responsibility','15','kulungan','rehabilitation'] },

  { ra: '9346', year: 2006,
    name: 'Act Prohibiting the Death Penalty',
    tl: 'Batas na Nagbabawal sa Parusang Kamatayan',
    protects: 'Abolishes the death penalty in the Philippines and converts the sentences of those on death row to reclusion perpetua.',
    notCovered: 'A sentencing law. It does not reopen or review a conviction.',
    say: [
      'RA 9346 po. Wala na pong death penalty sa Pilipinas.'
    ],
    provision: null, sectionRef: null,
    agencies: ['CHR', 'PAO', 'DOJ'],
    kw: ['death penalty','bitay','parusang kamatayan','reclusion perpetua','death row','abolition','capital punishment'] },

  { ra: '8371', year: 1997,
    name: 'Indigenous Peoples\u2019 Rights Act (IPRA)',
    tl: 'Batas sa Karapatan ng Katutubo',
    protects: 'Recognises ancestral domains and ancestral lands, the right to self-governance and cultural integrity, and requires free and prior informed consent before any project on indigenous land.',
    notCovered: 'Titling and FPIC processes run through the NCIP and are slow. Overlapping claims are common.',
    say: [
      'RA 8371 po, ang IPRA. Ancestral domain po ito — kailangan po ng FPIC.',
      'Nagbigay po ba ng free and prior informed consent ang komunidad namin?'
    ],
    provision: null, sectionRef: null,
    agencies: ['NCIP', 'CHR', 'DAR'],
    kw: ['ipra','katutubo','indigenous','lumad','ip','ancestral domain','ancestral land','cadt','fpic','consent','mining','kultura','tribo','lupa'] }

  ]},

/* ============================================================
   MONEY AND BUYING
   ============================================================ */
{ id: 'consumer', name: 'Money & buying', tl: 'Pera at Pamimili',
  blurb: 'Shopping, online sellers, loans, prices and warranties.',
  icon: 'consumer', hue: 'grape', acts: [

  { ra: '7394', year: 1992,
    name: 'Consumer Act of the Philippines',
    tl: 'Batas Pangkonsyumer',
    protects: 'Product quality and safety, honest labels, a price tag on everything sold, a warranty you can actually enforce, and a right to complain and be heard.',
    notCovered: 'Different products are handled by different agencies. Food and medicine go to the FDA, most other goods to the DTI.',
    say: [
      'RA 7394 po, ang Consumer Act. May warranty po ito — gusto ko pong ipa-repair, palitan o i-refund.',
      'Pwede po bang makita ang price tag? Required po ito sa batas.'
    ],
    provision: null, sectionRef: null,
    agencies: ['DTI', 'FDA', 'PAO'],
    kw: ['consumer','warranty','sira','defective','refund','palit','replacement','price tag','presyo','label','deceptive','niloko','reklamo','dti','tindahan','resibo','no return no exchange'] },

  { ra: '11967', year: 2023,
    name: 'Internet Transactions Act',
    tl: 'Batas sa Transaksyon sa Internet',
    protects: 'Online sellers and platforms are accountable for what is sold through them, and the E-Commerce Bureau can order takedowns and act on your complaint.',
    notCovered: 'It covers commercial online transactions. A private sale between two individuals is harder to reach.',
    say: [
      'RA 11967 po, ang Internet Transactions Act. May pananagutan po ang platform dito.',
      'Gusto ko pong magsumbong sa DTI E-Commerce Bureau tungkol sa online seller na ito.'
    ],
    provision: null, sectionRef: null,
    agencies: ['DTI', 'PAO'],
    kw: ['online','shopee','lazada','tiktok shop','facebook','seller','scam','niloko','hindi dumating','fake','online shopping','platform','e-commerce','refund','cod','return'] },

  { ra: '11765', year: 2022,
    name: 'Financial Products and Services Consumer Protection Act',
    tl: 'Batas sa Proteksyon ng Consumer sa Pananalapi',
    protects: 'Banks, lenders, insurers, investment firms and e-wallets must disclose terms clearly, treat you fairly, and answer your complaint. Regulators can order restitution.',
    notCovered: 'It does not forgive a debt you genuinely owe. Abusive collection is the thing it reaches.',
    say: [
      'RA 11765 po. May karapatan po akong malaman ang buong interes at bayarin bago pumirma.',
      'Abusive collection po ito — magsusumbong po ako sa BSP o sa SEC.'
    ],
    provision: null, sectionRef: null,
    agencies: ['BSP', 'SEC', 'IC', 'PAO'],
    kw: ['loan','utang','online lending','5-6','interest','interes','collection','harassment ng collector','bank','gcash','e-wallet','insurance','investment','scam','hidden charges','nagbabanta','pinagkakalat ang utang'] },

  { ra: '7581', year: 1992,
    name: 'The Price Act',
    tl: 'Batas sa Presyo',
    protects: 'Hoarding, profiteering and cartels in basic necessities are illegal, and prices can be frozen automatically in an area under a state of calamity.',
    notCovered: 'It covers basic necessities and prime commodities on the official list. Ordinary price increases outside those are not illegal.',
    say: [
      'RA 7581 po, ang Price Act. Nasa price freeze po ba ang bayan natin ngayon?',
      'Sobra po ang presyo nito — magsusumbong po ako sa DTI.'
    ],
    provision: null, sectionRef: null,
    agencies: ['DTI', 'DA', 'DILG'],
    kw: ['presyo','price','mahal','overprice','hoarding','profiteering','price freeze','calamity','bagyo','typhoon','bigas','basic necessities','cartel','sobra ang singil','noche buena'] }

  ]},

/* ============================================================
   FARMING AND FISHING
   ============================================================ */
{ id: 'agri', name: 'Farming & fishing', tl: 'Agrikultura',
  blurb: 'Land, crops, fisherfolk, credit and farm prices.',
  icon: 'agri', hue: 'clay', acts: [

  { ra: '6657', year: 1988,
    name: 'Comprehensive Agrarian Reform Law (CARL)',
    tl: 'Batas sa Repormang Agraryo',
    protects: 'Agricultural land is distributed to the farmers who till it, with security of tenure and support services, under the Comprehensive Agrarian Reform Programme.',
    notCovered: 'Coverage, retention limits and exemptions are fought case by case at the DAR, and a dispute can run for years.',
    say: [
      'RA 6657 po, ang CARL. Beneficiary po ako — ano po ang status ng CLOA namin?',
      'Saan po ang DAR municipal office dito?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DAR', 'PAO'],
    kw: ['carp','carl','agrarian','lupa','land','farmer','magsasaka','cloa','emancipation patent','tenant','kasama','pinapaalis','ejectment','titulo','reform'] },

  { ra: '9700', year: 2009,
    name: 'CARP Extension with Reforms (CARPER)',
    tl: 'Pagpapalawig ng CARP',
    protects: 'Extends land acquisition and distribution under CARP and strengthens the support services and the rights of agrarian reform beneficiaries.',
    notCovered: 'The acquisition period has lapsed. What remains are pending cases and the support-service provisions.',
    say: [
      'RA 9700 po, ang CARPER. Pending po ang coverage ng lupa namin — ano po ang susunod?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DAR', 'PAO'],
    kw: ['carper','carp extension','agrarian','lupa','notice of coverage','beneficiary','arb','support services','pending','dar','magsasaka'] },

  { ra: '11953', year: 2023,
    name: 'New Agrarian Emancipation Act',
    tl: 'Bagong Batas sa Emansipasyon ng Magsasaka',
    protects: 'Condones roughly 57 billion pesos of unpaid land amortisation, interest and penalties owed by about 610,000 agrarian reform beneficiaries, and releases their titles.',
    notCovered: 'It condones the agrarian land debt itself. Other loans a farmer owes are untouched.',
    say: [
      'RA 11953 po. Condoned na po ang utang namin sa lupa — saan po kukunin ang titulo?',
      'Agrarian reform beneficiary po ako. Kasama po ba ako sa condonation?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DAR', 'LBP'],
    kw: ['condonation','utang sa lupa','amortization','land bank','titulo','title','arb','beneficiary','emancipation','57 billion','burado ang utang','magsasaka'] },

  { ra: '11203', year: 2019,
    name: 'Rice Tariffication Law',
    tl: 'Batas sa Taripa ng Bigas',
    protects: 'Replaces rice import quotas with tariffs, and channels the tariff revenue into the Rice Competitiveness Enhancement Fund for seed, machinery, credit and training for rice farmers.',
    notCovered: 'It opened rice imports, which pushed farmgate prices down. The fund is support, not a price guarantee.',
    say: [
      'RA 11203 po. Rice farmer po ako — paano po mag-avail ng RCEF seed at makinarya?',
      'Saan po ang PhilRice o ang DA office dito?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DA', 'LBP'],
    kw: ['bigas','rice','palay','tariff','import','rcef','seed','binhi','makinarya','tractor','farmgate price','mababa ang presyo ng palay','philrice','credit'] },

  { ra: '12078', year: 2024,
    name: 'Amendments to the Rice Tariffication Law',
    tl: 'Pagbabago sa Batas sa Taripa ng Bigas',
    protects: 'Extends and enlarges the Rice Competitiveness Enhancement Fund and restores the NFA\u2019s role in buying palay and managing buffer stock.',
    notCovered: 'An amendment. The tariff system itself remains in RA 11203.',
    say: [
      'RA 12078 po. Extended na po ang RCEF — paano po ang pagbenta ng palay sa NFA?',
      'Magkano po ang buying price ng NFA ngayon?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DA', 'NFA'],
    kw: ['rcef','nfa','palay','bigas','buying price','buffer stock','extension','rice fund','magsasaka','benta ng palay','taripa'] },

  { ra: '12022', year: 2024,
    name: 'Anti-Agricultural Economic Sabotage Act',
    tl: 'Batas Laban sa Sabotahe sa Agrikultura',
    protects: 'Treats large-scale smuggling, hoarding, profiteering and cartels in agricultural and fishery products as economic sabotage, a non-bailable offence.',
    notCovered: 'It targets large-scale operations. A small trader\u2019s mark-up is a Price Act matter, not sabotage.',
    say: [
      'RA 12022 po. Smuggling at hoarding po ito ng agricultural products.',
      'Saan po ako pwedeng magsumbong tungkol sa smuggled na produkto?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DA', 'DOJ', 'DTI'],
    kw: ['smuggling','puslit','hoarding','cartel','profiteering','sabotage','agricultural','bigas','sibuyas','onion','karne','import','non-bailable','sindikato'] },

  { ra: '11321', year: 2019,
    name: 'Sagip Saka Act',
    tl: 'Batas sa Sagip Saka',
    protects: 'Government agencies and local governments may buy farm and fishery products directly from farmers and fisherfolk without public bidding, and the income from those sales is tax exempt.',
    notCovered: 'Direct purchase is an option for the buying agency, not an obligation to buy from you.',
    say: [
      'RA 11321 po, ang Sagip Saka Act. Pwede po kayong bumili ng direkta sa amin, walang bidding.',
      'Paano po maging accredited na farmer enterprise?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DA', 'DILG'],
    kw: ['sagip saka','direct purchase','walang bidding','lgu','benta','farmer enterprise','cooperative','tax exempt','gulay','isda','palengke','presyo'] },

  { ra: '11901', year: 2022,
    name: 'Agriculture, Fisheries and Rural Development Financing Enhancement Act',
    tl: 'Batas sa Pagpopondo sa Agrikultura at Pangisdaan',
    protects: 'Requires banks to set aside a share of their loanable funds for agriculture, fisheries and rural development, which is what widens credit for farmers and fisherfolk.',
    notCovered: 'It sets a lending quota on banks. You still have to qualify for the loan.',
    say: [
      'RA 11901 po. May agri-agra credit po dapat ang bangko — paano po mag-apply?',
      'Saan po ang Land Bank o ACPC window para sa maliit na magsasaka?'
    ],
    provision: null, sectionRef: null,
    agencies: ['LBP', 'DA', 'BSP'],
    kw: ['loan','utang','credit','pautang','bangko','bank','agri-agra','land bank','acpc','puhunan','capital','magsasaka','mangingisda','collateral','interes'] },

  { ra: '8550', year: 1998,
    name: 'Philippine Fisheries Code',
    tl: 'Kodigo sa Pangisdaan',
    protects: 'Reserves municipal waters within fifteen kilometres of the shoreline for small-scale fisherfolk, and sets the rules on licences, gear and protected species.',
    notCovered: 'Enforcement in municipal waters belongs to the local government. Commercial encroachment is a recurring problem.',
    say: [
      'RA 8550 po. Municipal waters po ito — para po sa maliliit na mangingisda.',
      'May commercial fishing vessel po sa loob ng 15 km — saan po ako magsusumbong?'
    ],
    provision: null, sectionRef: null,
    agencies: ['BFAR', 'DA', 'DILG'],
    kw: ['isda','fish','mangingisda','fisherfolk','municipal waters','15 km','commercial fishing','bangka','lambat','illegal fishing','dynamite','bfar','permit','pangisdaan'] },

  { ra: '10654', year: 2015,
    name: 'Amendment to the Fisheries Code',
    tl: 'Pagbabago sa Kodigo sa Pangisdaan',
    protects: 'Much stronger penalties for illegal, unreported and unregulated fishing, with vessel monitoring and clearer enforcement powers.',
    notCovered: 'Heavy penalties fall on commercial operators. Small-scale fisherfolk were given lighter graduated fines.',
    say: [
      'RA 10654 po. Illegal fishing po ito — may penalty po ito sa batas.',
      'Saan po ang BFAR office dito?'
    ],
    provision: null, sectionRef: null,
    agencies: ['BFAR', 'DA'],
    kw: ['illegal fishing','iuu','dynamite','cyanide','penalty','multa','vessel','commercial','bfar','monitoring','poaching','foreign vessel'] },

  { ra: '8435', year: 1997,
    name: 'Agriculture and Fisheries Modernization Act (AFMA)',
    tl: 'Batas sa Modernisasyon ng Agrikultura',
    protects: 'The framework for modernising agriculture and fisheries: irrigation, post-harvest facilities, research, extension and credit, with networks of protected agricultural areas.',
    notCovered: 'A framework and funding law. It creates programmes rather than an individual entitlement.',
    say: [
      'RA 8435 po, ang AFMA. Ano pong programa ang available sa DA dito?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DA', 'DAR'],
    kw: ['afma','modernization','irrigation','patubig','post harvest','dryer','warehouse','extension','research','saka','napocor','programa','da'] },

  { ra: '10068', year: 2010,
    name: 'Organic Agriculture Act',
    tl: 'Batas sa Organikong Agrikultura',
    protects: 'Promotes organic farming with certification, research and extension support, and a National Organic Agriculture Programme.',
    notCovered: 'Certification costs and requirements were a barrier for small farmers, which RA 11511 later tried to ease.',
    say: [
      'RA 10068 po. Organic farmer po ako — paano po ang certification?',
      'May suporta po ba ang DA para sa organic inputs?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DA'],
    kw: ['organic','organiko','certification','pesticide','natural farming','compost','noap','sertipiko','gulay','sustainable','walang kemikal'] },

  { ra: '11511', year: 2020,
    name: 'Amendment to the Organic Agriculture Act',
    tl: 'Pagbabago sa Batas sa Organikong Agrikultura',
    protects: 'Adds participatory guarantee systems so small organic farmers can be certified without the cost of third-party certification.',
    notCovered: 'A participatory guarantee system is recognised locally. Export markets may still require third-party certification.',
    say: [
      'RA 11511 po. Pwede po ang participatory guarantee system para sa amin.',
      'Paano po sumali sa PGS group dito?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DA'],
    kw: ['pgs','participatory guarantee','organic','certification','mahal ang sertipiko','small farmer','maliit na magsasaka','third party','organiko'] },

  { ra: '7900', year: 1995,
    name: 'High-Value Crops Development Act',
    tl: 'Batas sa Pagpapaunlad ng High-Value Crops',
    protects: 'Promotes the production and marketing of high-value crops, with credit, extension and infrastructure support for farmers who shift to them.',
    notCovered: 'A promotion law. It does not guarantee a buyer or a price for your harvest.',
    say: [
      'RA 7900 po. High-value crops po ang itinatanim namin — ano pong suporta ang pwede?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DA', 'LBP'],
    kw: ['high value crops','gulay','prutas','coffee','cacao','mango','credit','extension','marketing','suporta','da','pananim'] },

  { ra: '10816', year: 2016,
    name: 'Farm Tourism Development Act',
    tl: 'Batas sa Farm Tourism',
    protects: 'Recognises farm tourism as an enterprise, with accreditation, incentives and training for farmers who open their farms to visitors.',
    notCovered: 'Incentives follow accreditation with the Department of Tourism and the DA.',
    say: [
      'RA 10816 po. Gusto po naming gawing farm tourism site ang sakahan namin.',
      'Paano po mag-accredit sa DOT at DA?'
    ],
    provision: null, sectionRef: null,
    agencies: ['DA', 'DOT'],
    kw: ['farm tourism','agritourism','turista','accreditation','incentive','training','sakahan','bisita','dot','negosyo','dagdag kita'] },

  { ra: '12215', year: 2025,
    name: 'Philippine Agriculturists Act',
    tl: 'Batas sa mga Agriculturist',
    protects: 'Creates the Professional Regulatory Board of Agriculture and a licensure examination, so agriculture becomes a regulated profession with a register you can check.',
    notCovered: 'It regulates the profession. It changes nothing about land, credit or prices.',
    say: [
      'RA 12215 po. Licensed agriculturist po ba kayo?',
      'Kailan po ang licensure exam para sa agriculture?'
    ],
    provision: null, sectionRef: null,
    agencies: ['PRC', 'DA'],
    kw: ['agriculturist','licensure','prc','board exam','profession','lisensya','registered','agriculture graduate','regulatory board'] }

  ]}

];

/* ---------- derived views ----------
   The categories carry presentation, the flat list carries lookup. Each
   act is given its category id and its LawPhil link here, so neither has
   to be repeated on 86 rows by hand. */
const LIB_CATS = LIBRARY.map(c => Object.assign({}, c, {
  acts: c.acts.map(a => Object.assign({ cat: c.id, url: a.url || lawphil(a.ra, a.year) }, a, { cat: c.id }))
}));
const LIB_ALL = LIB_CATS.reduce((all, c) => all.concat(c.acts), []);
const LIB_COUNT = LIB_ALL.length;

function libCat(id) { return LIB_CATS.find(c => c.id === id) || null; }
function libByRA(ra) { return LIB_ALL.find(a => a.ra === String(ra)) || null; }

/* A plain substring search for the library screen, separate from the
   matcher in data.js: here someone is looking for a law they can already
   name, not describing a problem. */
function libSearch(raw) {
  const q = String(raw || '').trim().toLowerCase();
  if (q.length < 2) return [];
  return LIB_ALL.filter(a =>
    a.ra.indexOf(q) === 0 ||
    a.name.toLowerCase().indexOf(q) > -1 ||
    a.tl.toLowerCase().indexOf(q) > -1 ||
    a.protects.toLowerCase().indexOf(q) > -1
  ).slice(0, 40);
}

window.JuanLibrary = { LIBRARY, LIB_CATS, LIB_ALL, LIB_COUNT, libCat, libByRA, libSearch };
