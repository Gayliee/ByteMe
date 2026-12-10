/* ============================================================
   JUAN RIGHTS — seed corpus for Milestone 1
   Ten Republic Acts. Plain-language summaries written by Team Byte Me.
   Not legal advice.

   IMPORTANT, and deliberate:
   `provision` is null for every act. The brief's rule is verbatim-only
   citations — the operative provision is copied from stored statute text,
   never generated. Until the two-person legal read against LawPhil fills
   these in, the card shows a "quote pending" state with the source link
   instead of an invented quotation. A confident wrong quote is the one
   failure this product cannot afford.
   ============================================================ */

const AGENCIES = {
  CHR:   { code: 'CHR',   short: 'CHR',        name: 'Commission on Human Rights',            tel: '(02) 8294-8704', web: 'chr.gov.ph' },
  DOH:   { code: 'DOH',   short: 'DOH',        name: 'Department of Health',                   tel: '1555',            web: 'doh.gov.ph' },
  PH:    { code: 'PHIC',  short: 'PhilHealth', name: 'Philippine Health Insurance Corporation',tel: '(02) 8441-7442', web: 'philhealth.gov.ph' },
  DEPED: { code: 'DepEd', short: 'DepEd',      name: 'Department of Education',                tel: '(02) 8636-1663', web: 'deped.gov.ph' },
  CHED:  { code: 'CHED',  short: 'CHED',       name: 'Commission on Higher Education',         tel: '(02) 8988-0001', web: 'ched.gov.ph' },
  DOLE:  { code: 'DOLE',  short: 'DOLE',       name: 'Department of Labor and Employment',     tel: '1349',            web: 'dole.gov.ph' },
  PAO:   { code: 'PAO',   short: 'PAO',        name: 'Public Attorney’s Office',               tel: '(02) 8929-9436', web: 'pao.gov.ph' },
  VAWC:  { code: 'VAWC',  short: 'Barangay VAWC desk', name: 'Your barangay hall',             tel: 'Ask at the barangay hall', web: '' },
  PNP:   { code: 'PNP',   short: 'PNP Women & Children desk', name: 'Philippine National Police', tel: '117', web: 'pnp.gov.ph' },
  PCW:   { code: 'PCW',   short: 'PCW',        name: 'Philippine Commission on Women',         tel: '(02) 8735-1654', web: 'pcw.gov.ph' }
};

/* Every number above still needs checking against the agency's own published
   page before the demo. `VERIFIED_ON` is printed on screen so nobody mistakes
   an unchecked number for a confirmed one. */
const VERIFIED_ON = null; // set to e.g. '2026-12-08' once the directory pass is done

const SECTORS = [
  { id: 'health',    name: 'Healthcare',          tl: 'Kalusugan',  color: 'rose',  icon: 'cross' },
  { id: 'education', name: 'Education',           tl: 'Edukasyon',  color: 'sky',   icon: 'school' },
  { id: 'safety',    name: 'Safety & Protection', tl: 'Kaligtasan', color: 'leaf',  icon: 'shield' }
];

const ACTS = [
  {
    ra: '11223', year: 2019, sector: 'health',
    name: 'Universal Health Care Act',
    tl: 'Pangkalahatang Pangangalagang Pangkalusugan',
    protects: 'Automatic PhilHealth membership for all Filipinos, and a stated policy of protecting people from catastrophic health spending.',
    notCovered: 'Does not make every service free. Benefits still follow PhilHealth packages and eligibility rules.',
    say: [
      'Awtomatiko po akong miyembro ng PhilHealth sa ilalim ng RA 11223.',
      'Pwede po bang makita ang breakdown ng benefit package ko?'
    ],
    provision: null, sectionRef: 'Secs. 5 & 8',
    url: 'https://lawphil.net/statutes/repacts/ra2019/ra_11223_2019.html',
    agencies: ['PH', 'DOH'],
    kw: ['philhealth','phil health','member','membership','miyembro','gastos','libre','universal health','uhc','coverage','benefit','package','hindi covered','walang philhealth','contribution','hulog']
  },
  {
    ra: '10932', year: 2017, sector: 'health',
    name: 'Anti-Hospital Deposit Law',
    tl: 'Batas Laban sa Paniningil ng Deposito',
    protects: 'Hospitals and clinics may not demand a deposit or advance payment before giving basic emergency care.',
    notCovered: 'Covers emergency and serious cases only. It does not cancel the bill afterwards, and it does not forbid billing.',
    say: [
      'RA 10932 po, ang Anti-Hospital Deposit Law. Bawal pong humingi ng deposit bago ang emergency treatment.',
      'Emergency po ito. Hindi po kami tumatanggi sa bill — gamutin po muna, pag-usapan natin ang bayad pagkatapos.'
    ],
    provision: null, sectionRef: 'Sec. 1, amending RA 8344',
    url: 'https://lawphil.net/statutes/repacts/ra2017/ra_10932_2017.html',
    agencies: ['DOH', 'PH', 'PAO'],
    kw: ['deposit','deposito','bayad muna','magbayad muna','advance','downpayment','down payment','emergency','er','emergency room','ayaw gamutin','hindi tinitingnan','hindi ginagamot','tingnan','gamutin','walang pera','dinala sa ospital','inuna ang bayad','hinihingan','cash first','pay first']
  },
  {
    ra: '9439', year: 2007, sector: 'health',
    name: 'Anti-Hospital Detention Law',
    tl: 'Batas Laban sa Pagpigil sa Pasyente',
    protects: 'Patients may not be detained for unpaid bills. The law also addresses release of deceased patients, through a secured promissory note in qualifying cases.',
    notCovered: 'Excludes patients who stayed in private rooms. The debt remains owed — only the detention is barred.',
    say: [
      'RA 9439 po. Hindi po pwedeng pigilan ang pasyente dahil lang sa hindi pa bayad ang bill.',
      'Handa po akong pumirma ng promissory note para makalabas.'
    ],
    provision: null, sectionRef: 'Secs. 1–2',
    url: 'https://lawphil.net/statutes/repacts/ra2007/ra_9439_2007.html',
    agencies: ['DOH', 'PAO', 'CHR'],
    kw: ['paaalisin','hindi ako paaalisin','hindi pinapalabas','pigil','pinipigilan','detain','detention','hostage','labas','makalabas','discharge','promissory','promissory note','unpaid','hindi pa bayad','bill','utang sa ospital','hawak ang bangkay','hindi ibinibigay']
  },
  {
    ra: '11036', year: 2018, sector: 'health',
    name: 'Mental Health Act',
    tl: 'Batas sa Kalusugang Pangkaisipan',
    protects: 'Mental health services integrated into primary care, and protection against discrimination for people using those services.',
    notCovered: 'Does not entitle anyone to a specific facility, free medication, or a particular clinician.',
    say: [
      'RA 11036 po, ang Mental Health Act. Bawal po ang diskriminasyon dahil sa mental health condition.',
      'May karapatan po akong ma-refer sa mental health services sa primary care.'
    ],
    provision: null, sectionRef: 'Secs. 5 & 24',
    url: 'https://lawphil.net/statutes/repacts/ra2018/ra_11036_2018.html',
    agencies: ['DOH', 'CHR'],
    kw: ['mental','mental health','depress','depression','anxiety','isip','pagkabaliw','psychiatric','psychologist','counsel','counseling','stigma','discriminat','pinagtatawanan','sinisante','tinanggal sa trabaho dahil']
  },
  {
    ra: '10931', year: 2017, sector: 'education',
    name: 'Universal Access to Quality Tertiary Education Act',
    tl: 'Libreng Matrikula sa Kolehiyo',
    protects: 'Free tuition and other school fees in state universities and colleges, qualifying local universities, and state-run technical-vocational institutions.',
    notCovered: 'Does not cover private colleges, and does not cover living, transport, or board costs.',
    say: [
      'RA 10931 po. Libre po ang tuition at school fees sa SUC.',
      'Pwede po bang makita ang listahan ng mga bayarin na sakop ng free tuition?'
    ],
    provision: null, sectionRef: 'Secs. 4–6',
    url: 'https://lawphil.net/statutes/repacts/ra2017/ra_10931_2017.html',
    agencies: ['CHED', 'PAO'],
    kw: ['tuition','matrikula','libreng tuition','free tuition','school fees','bayarin','miscellaneous','college','kolehiyo','suc','state university','state u','luc','tesda','techvoc','enrollment fee','singil','pinapabayad ang school']
  },
  {
    ra: '11650', year: 2022, sector: 'education',
    name: 'Inclusive Education for Learners with Disabilities Act',
    tl: 'Inklusibong Edukasyon para sa mga May Kapansanan',
    protects: 'Schools and community learning centers must admit learners with disabilities and provide support services rather than refuse them.',
    notCovered: 'Does not by itself award damages against an individual. Enforcement runs through DepEd and CHED.',
    say: [
      'RA 11650 po. Kailangan pong tanggapin ang mga learner na may kapansanan at bigyan ng support services.',
      'Hindi po pwedeng tanggihan ang enrollment dahil lang sa kapansanan.'
    ],
    provision: null, sectionRef: 'Secs. 4 & 11',
    url: 'https://lawphil.net/statutes/repacts/ra2022/ra_11650_2022.html',
    agencies: ['DEPED', 'CHED', 'CHR'],
    kw: ['autism','autistic','disability','kapansanan','pwd','special needs','sped','special education','hindi tinanggap','ayaw tanggapin','tanggihan','accommodate','cannot accommodate','refuse','enroll','enrollment','deaf','bingi','bulag','blind','wheelchair','learner','adhd','down syndrome']
  },
  {
    ra: '10627', year: 2013, sector: 'education',
    name: 'Anti-Bullying Act of 2013',
    tl: 'Batas Laban sa Pambu-bully',
    protects: 'Elementary and secondary schools must adopt written anti-bullying policies covering cyberbullying, and must act on reports.',
    notCovered: 'Does not create a criminal offence on its own. The school’s own process is the remedy.',
    say: [
      'RA 10627 po. May obligasyon po ang paaralan na magkaroon ng anti-bullying policy at aksyunan ang report.',
      'Pwede po bang makita ang anti-bullying policy ng school at ang report form?'
    ],
    provision: null, sectionRef: 'Secs. 2–3',
    url: 'https://lawphil.net/statutes/repacts/ra2013/ra_10627_2013.html',
    agencies: ['DEPED'],
    kw: ['bully','bullying','binubully','binu-bully','pambubully','inaaway','tinutukso','cyberbully','cyberbullying','online bully','classmate','kaklase','school','paaralan','guro','teacher','walang ginagawa ang school','hindi inaksyunan']
  },
  {
    ra: '11313', year: 2019, sector: 'safety',
    name: 'Safe Spaces Act (Bawal Bastos)',
    tl: 'Batas Bawal Bastos',
    protects: 'Gender-based sexual harassment in streets and public spaces, online, at work, and in schools, with penalties that vary by setting.',
    notCovered: 'Scope is defined by the settings listed in the act. It is not a general remedy for every offensive act.',
    say: [
      'RA 11313 po, ang Safe Spaces Act. Bawal po ang gender-based harassment sa kalsada, online, sa trabaho at sa eskwelahan.',
      'Nire-report ko po ito. Pwede po ba ang blotter?'
    ],
    provision: null, sectionRef: 'Secs. 4, 11, 16 & 21',
    url: 'https://lawphil.net/statutes/repacts/ra2019/ra_11313_2019.html',
    agencies: ['PNP', 'DOLE', 'CHR'],
    kw: ['catcall','catcalling','bastos','pambabastos','harass','harassment','sexual harassment','sinipol','sinipulan','hinipuan','hinawakan','tinitigan','wolf whistle','kalsada','kalye','public','online','sent nudes','nag-send ng malaswa','pinagtripan','trabaho','workplace','boss','eskwelahan','catcalled']
  },
  {
    ra: '9262', year: 2004, sector: 'safety',
    name: 'Anti-Violence Against Women and Their Children Act',
    tl: 'Batas Laban sa Karahasan sa Kababaihan at mga Anak',
    protects: 'Protection for women and their children from physical, sexual, psychological, and economic abuse by a partner, former partner, or dating partner.',
    notCovered: 'Applies to that relationship. Abuse by a stranger falls under other laws, and the barangay desk can still take the report.',
    say: [
      'RA 9262 po. Pwede po akong humingi ng Barangay Protection Order dito mismo.',
      'Hindi po kailangan ng abogado para mag-report sa VAWC desk.'
    ],
    provision: null, sectionRef: 'Secs. 3, 5 & 14',
    url: 'https://lawphil.net/statutes/repacts/ra2004/ra_9262_2004.html',
    agencies: ['VAWC', 'PNP', 'PAO'],
    kw: ['asawa','mister','partner','boyfriend','bf','ex','dating','sinasaktan','sinaktan','binugbog','abuse','abuso','vawc','violence','karahasan','protection order','bpo','tpo','barangay','hindi binibigyan ng pera','pinagbabawalan','pananakot','threat','anak','children','lawyer muna','kailangan ng abogado']
  },
  {
    ra: '9710', year: 2009, sector: 'safety',
    name: 'Magna Carta of Women',
    tl: 'Magna Carta ng Kababaihan',
    protects: 'Non-discrimination and equal access to resources, employment, and representation, with agencies required to act on it.',
    notCovered: 'Sets state obligations rather than a direct personal claim in most situations.',
    say: [
      'RA 9710 po, ang Magna Carta of Women. Bawal po ang diskriminasyon batay sa kasarian.',
      'May obligasyon po ang ahensya na tugunan ito.'
    ],
    provision: null, sectionRef: 'Secs. 12–22',
    url: 'https://lawphil.net/statutes/repacts/ra2009/ra_9710_2009.html',
    agencies: ['PCW', 'CHR', 'DOLE'],
    kw: ['women','kababaihan','babae','discrimination','diskriminasyon','equal','pantay','trabaho','employment','buntis','pregnant','hindi tinanggap sa trabaho','maternity','representation','gender']
  }
];

/* Example queries for the home screen — half Taglish, per the Milestone 1 spec. */
const EXAMPLES = [
  { text: 'Bayad muna daw bago tingnan sa ER', expect: '10932' },
  { text: 'Hindi ako paaalisin hangga’t hindi nagbabayad', expect: '9439' },
  { text: 'Ayaw tanggapin ng school ang anak kong may autism', expect: '11650' },
  { text: 'Kailangan daw ng lawyer bago mag-report ng VAWC', expect: '9262' },
  { text: 'May singil pa rin ang state university ko', expect: '10931' },
  { text: 'Someone catcalled me on the street', expect: '11313' }
];

/* ---------- The matcher ----------
   A scored keyword match over the index. Rare / longer phrases weigh more.
   Deliberately not embeddings: when it picks the wrong law we can see which
   phrase caused it and fix that phrase. */
function scoreQuery(raw) {
  const q = ' ' + String(raw || '').toLowerCase()
    .replace(/[’']/g, '’')
    .replace(/[^\p{L}\p{N}’\s]/gu, ' ')
    .replace(/\s+/g, ' ') + ' ';

  if (q.trim().length < 3) return [];

  return ACTS.map(act => {
    let score = 0;
    const hits = [];
    for (const k of act.kw) {
      if (q.indexOf(' ' + k) >= 0 || q.indexOf(k + ' ') >= 0 || q.indexOf(k) >= 0) {
        const words = k.split(' ').length;
        const weight = (words > 1 ? 3 : 0) + (k.length > 8 ? 2 : k.length > 5 ? 1.5 : 1);
        score += weight;
        hits.push(k);
      }
    }
    if (q.indexOf('ra ' + act.ra) >= 0 || q.indexOf(act.ra) >= 0) score += 12;
    return { act, score, hits };
  })
  .filter(r => r.score >= 2)
  .sort((a, b) => b.score - a.score)
  .slice(0, 3);
}

const actByRA = ra => ACTS.find(a => a.ra === ra);
const sectorById = id => SECTORS.find(s => s.id === id);
const actsInSector = id => ACTS.filter(a => a.sector === id);

if (typeof window !== 'undefined') {
  window.JuanData = { AGENCIES, ACTS, SECTORS, EXAMPLES, VERIFIED_ON, scoreQuery, actByRA, sectorById, actsInSector };
}
