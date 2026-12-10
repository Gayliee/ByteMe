/* ============================================================
   JUAN RIGHTS — agencies, examples and the matcher

   The acts themselves live in js/library.js, which loads first. This
   file holds the offices you can ring, the example queries on the home
   screen, and the keyword matcher that turns "bayad muna bago gamutin"
   into a Republic Act number.
   ============================================================ */

/* ---------- Who to call ----------
   NOTHING HERE IS VERIFIED YET. Every number still has to be checked
   against the agency's own published page, and VERIFIED_ON below stays
   null until that pass is done. The contacts screen says so on screen,
   because a wrong hotline on a legal-rights app is worse than no hotline. */
const AGENCIES = {
  CHR:     { code: 'CHR',   short: 'CHR',        name: 'Commission on Human Rights',             tel: '(02) 8294-8704', web: 'chr.gov.ph' },
  DOH:     { code: 'DOH',   short: 'DOH',        name: 'Department of Health',                   tel: '1555',           web: 'doh.gov.ph' },
  PH:      { code: 'PHIC',  short: 'PhilHealth', name: 'Philippine Health Insurance Corporation',tel: '(02) 8441-7442', web: 'philhealth.gov.ph' },
  FDA:     { code: 'FDA',   short: 'FDA',        name: 'Food and Drug Administration',           tel: '(02) 8857-1900', web: 'fda.gov.ph' },
  DEPED:   { code: 'DepEd', short: 'DepEd',      name: 'Department of Education',                tel: '(02) 8636-1663', web: 'deped.gov.ph' },
  CHED:    { code: 'CHED',  short: 'CHED',       name: 'Commission on Higher Education',         tel: '(02) 8988-0001', web: 'ched.gov.ph' },
  TESDA:   { code: 'TESDA', short: 'TESDA',      name: 'Technical Education and Skills Development Authority', tel: '(02) 8887-7777', web: 'tesda.gov.ph' },
  UNIFAST: { code: 'UniFAST', short: 'UniFAST',  name: 'Unified Student Financial Assistance System', tel: 'Through your school registrar', web: 'unifast.gov.ph' },
  DOST:    { code: 'DOST',  short: 'DOST-SEI',   name: 'Science Education Institute',            tel: '(02) 8837-2071', web: 'sei.dost.gov.ph' },
  DOLE:    { code: 'DOLE',  short: 'DOLE',       name: 'Department of Labor and Employment',     tel: '1349',           web: 'dole.gov.ph' },
  DMW:     { code: 'DMW',   short: 'DMW',        name: 'Department of Migrant Workers',          tel: '(02) 8722-1144', web: 'dmw.gov.ph' },
  PAO:     { code: 'PAO',   short: 'PAO',        name: 'Public Attorney’s Office',          tel: '(02) 8929-9436', web: 'pao.gov.ph' },
  DOJ:     { code: 'DOJ',   short: 'DOJ',        name: 'Department of Justice',                  tel: '(02) 8523-8481', web: 'doj.gov.ph' },
  NBI:     { code: 'NBI',   short: 'NBI',        name: 'National Bureau of Investigation',       tel: '(02) 8523-8231', web: 'nbi.gov.ph' },
  VAWC:    { code: 'VAWC',  short: 'Barangay VAWC desk', name: 'Your barangay hall',             tel: 'Ask at the barangay hall', web: '' },
  PNP:     { code: 'PNP',   short: 'PNP Women & Children desk', name: 'Philippine National Police', tel: '117',        web: 'pnp.gov.ph' },
  PCW:     { code: 'PCW',   short: 'PCW',        name: 'Philippine Commission on Women',         tel: '(02) 8735-1654', web: 'pcw.gov.ph' },
  DSWD:    { code: 'DSWD',  short: 'DSWD',       name: 'Department of Social Welfare and Development', tel: '(02) 8931-8101', web: 'dswd.gov.ph' },
  NCDA:    { code: 'NCDA',  short: 'NCDA',       name: 'National Council on Disability Affairs', tel: '(02) 8951-6033', web: 'ncda.gov.ph' },
  NCIP:    { code: 'NCIP',  short: 'NCIP',       name: 'National Commission on Indigenous Peoples', tel: '(02) 8373-9787', web: 'ncip.gov.ph' },
  NPC:     { code: 'NPC',   short: 'Privacy Commission', name: 'National Privacy Commission',    tel: '(02) 8234-2228', web: 'privacy.gov.ph' },
  IACAT:   { code: '1343',  short: '1343 Actionline', name: 'Inter-Agency Council Against Trafficking', tel: '1343', web: '1343actionline.ph' },
  DILG:    { code: 'DILG',  short: 'DILG',       name: 'Department of the Interior and Local Government', tel: '(02) 8876-3454', web: 'dilg.gov.ph' },
  DTI:     { code: 'DTI',   short: 'DTI',        name: 'Department of Trade and Industry',       tel: '1-384',          web: 'dti.gov.ph' },
  BSP:     { code: 'BSP',   short: 'BSP',        name: 'Bangko Sentral ng Pilipinas',            tel: '(02) 8708-7087', web: 'bsp.gov.ph' },
  SEC:     { code: 'SEC',   short: 'SEC',        name: 'Securities and Exchange Commission',     tel: '(02) 8818-0923', web: 'sec.gov.ph' },
  IC:      { code: 'IC',    short: 'Insurance Commission', name: 'Insurance Commission',         tel: '(02) 8523-8461', web: 'insurance.gov.ph' },
  DA:      { code: 'DA',    short: 'DA',         name: 'Department of Agriculture',              tel: '(02) 8928-8741', web: 'da.gov.ph' },
  BFAR:    { code: 'BFAR',  short: 'BFAR',       name: 'Bureau of Fisheries and Aquatic Resources', tel: '(02) 8929-8074', web: 'bfar.da.gov.ph' },
  DAR:     { code: 'DAR',   short: 'DAR',        name: 'Department of Agrarian Reform',          tel: '(02) 8928-7031', web: 'dar.gov.ph' },
  NFA:     { code: 'NFA',   short: 'NFA',        name: 'National Food Authority',                tel: '(02) 8928-8061', web: 'nfa.gov.ph' },
  LBP:     { code: 'LBP',   short: 'Land Bank',  name: 'Land Bank of the Philippines',           tel: '(02) 8405-7000', web: 'landbank.com' },
  DOT:     { code: 'DOT',   short: 'DOT',        name: 'Department of Tourism',                  tel: '(02) 8459-5200', web: 'tourism.gov.ph' },
  PRC:     { code: 'PRC',   short: 'PRC',        name: 'Professional Regulation Commission',     tel: '(02) 8310-0026', web: 'prc.gov.ph' }
};

/* Set this to the date the whole directory was checked, agency by agency.
   The contacts screen reads it and tells the truth either way. */
const VERIFIED_ON = null;

/* The corpus. library.js defines it; this file only reads it. */
const ACTS = window.JuanLibrary.LIB_ALL;

/* Example queries for the home screen, half Taglish. `expect` is the act
   each one should surface, which is what makes them a regression test as
   well as a prompt: if one stops matching, the keyword list drifted. */
const EXAMPLES = [
  { text: 'Bayad muna daw bago tingnan sa ER', expect: '10932' },
  { text: 'Hindi ako paaalisin hangga’t hindi nagbabayad', expect: '9439' },
  { text: 'Ayaw tanggapin ng school ang anak kong may autism', expect: '11650' },
  { text: 'Kailangan daw ng lawyer bago mag-report ng VAWC', expect: '9262' },
  { text: 'May singil pa rin ang state university ko', expect: '10931' },
  { text: 'Someone catcalled me on the street', expect: '11313' },
  { text: 'Hindi dumating ang binili ko online', expect: '11967' },
  { text: 'Nagbabanta ang online lending collector', expect: '11765' },
  { text: 'Ayaw ibigay ang senior citizen discount', expect: '9994' },
  { text: 'Mababa ang presyo ng palay ngayon', expect: '11203' }
];

/* ---------- The matcher ----------
   A scored keyword match over the index. Rare and longer phrases weigh
   more. Deliberately not embeddings: when it picks the wrong law we can
   see which phrase caused it and fix that phrase. */
/* Queries and keywords go through the same normaliser, so a keyword
   written "e-wallet" or "agri-agra" still matches what someone types.
   Without this the hyphen in a keyword silently stops it from ever
   matching and nothing tells you, which is the kind of bug that hides in
   a list of a thousand keywords. */
function norm(raw) {
  return String(raw || '').toLowerCase()
    .replace(/[’']/g, '’')
    .replace(/[^\p{L}\p{N}’\s]/gu, ' ')
    .replace(/\s+/g, ' ').trim();
}

function scoreQuery(raw) {
  const q = ' ' + norm(raw) + ' ';
  if (q.trim().length < 3) return [];

  return ACTS.map(act => {
    let score = 0;
    const hits = [];
    for (const k of act.kw) {
      const n = norm(k);
      if (q.indexOf(n) >= 0) {
        /* Weigh the normalised form, so "e-wallet" is scored as the two
           distinctive words it is rather than as one short token. */
        const words = n.split(' ').length;
        const weight = (words > 1 ? 3 : 0) + (n.length > 8 ? 2 : n.length > 5 ? 1.5 : 1);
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

const actByRA = ra => ACTS.find(a => a.ra === String(ra)) || null;

if (typeof window !== 'undefined') {
  window.JuanData = { AGENCIES, ACTS, EXAMPLES, VERIFIED_ON, scoreQuery, actByRA };
}
