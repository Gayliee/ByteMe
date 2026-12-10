/* ============================================================
   JUAN RIGHTS — the law library
   Every Republic Act in the catalogue, grouped the way the source
   document groups them. This is the BROWSE layer.

   The ten acts in data.js are the ANSWER layer: those have the
   plain-language summary, the lines you can say out loud, the limits,
   and the keywords the matcher scores against. Everything here that
   does not have a full card yet shows its one-line summary and a link
   to the official text, and says plainly that the full card is not
   written.

   TO ADD A LAW: drop a row into the right category. The shape is
     [ RA number, year, title, what it does ]
   all strings except the year. Nothing else to change — the counts,
   the search and the category screens all read from this file.
   If the act later gets a full card in data.js, it links up by RA
   number on its own.

   Source: "Republic Acts of the Philippines by Category", prepared
   December 2026 from the Official Gazette, LawPhil, PCO and news
   reports. Summaries are that document's wording, condensed. They
   describe what an act does; they are not quotations from it.
   ============================================================ */

const LIBRARY = [
  {
    id: 'health',
    name: 'Healthcare',
    tl: 'Kalusugan',
    blurb: 'Hospitals, PhilHealth, medicine and mental health.',
    icon: 'health',
    hue: 'rose',
    acts: [
      ['12293', 2025, 'Upgrading Quirino Province Medical Center', 'Upgrades QPMC to a Level III general hospital.'],
      ['12210', 2025, 'Hospital capacity laws (PGH, Lucena, Wao, Bacoor)', 'PGH to 2,200 beds, creates a 100-bed Lucena City Hospital, and expands the Wao District and Southern Tagalog Regional Hospitals. RA 12210 to 12213.'],
      ['11959', 2023, 'Regional Specialty Centers Act', 'Heart, cancer and other specialty centers inside DOH regional hospitals.'],
      ['11900', 2022, 'Vaporized Nicotine and Non-Nicotine Products Regulation Act', 'Regulates vapes and heated tobacco.'],
      ['11712', 2022, 'Public Health Emergency Benefits for Health Care Workers', 'Benefits and allowances for health workers during a public health emergency.'],
      ['11463', 2019, 'Malasakit Centers Act', 'One-stop desks inside hospitals for medical and financial help.'],
      ['11332', 2020, 'Mandatory Reporting of Notifiable Diseases', 'Disease surveillance and response.'],
      ['11223', 2019, 'Universal Health Care Act', 'Automatically enrolls every Filipino in PhilHealth and strengthens the health system.'],
      ['11215', 2019, 'National Integrated Cancer Control Act', 'A national cancer program and a Cancer Assistance Fund.'],
      ['11210', 2019, '105-Day Expanded Maternity Leave Law', 'Extends paid maternity leave to 105 days.'],
      ['11166', 2018, 'Philippine HIV and AIDS Policy Act', 'The updated national HIV and AIDS response.'],
      ['11148', 2018, 'Kalusugan at Nutrisyon ng Mag-Nanay Act', 'Health and nutrition care for the first 1,000 days of life.'],
      ['11036', 2018, 'Mental Health Act', 'The first national mental health law.'],
      ['10932', 2017, 'Anti-Hospital Deposit Law', 'Hospitals may not demand a deposit before emergency treatment. Amends RA 8344.'],
      ['10611', 2013, 'Food Safety Act', 'Food safety regulation.'],
      ['10354', 2012, 'Responsible Parenthood and Reproductive Health Act', 'Access to reproductive health services and education.'],
      ['10351', 2012, 'Sin Tax Reform Act', 'Higher taxes on alcohol and tobacco, funding health programs.'],
      ['10028', 2010, 'Expanded Breastfeeding Promotion Act', 'Lactation stations and breastfeeding support.'],
      ['9711', 2009, 'Food and Drug Administration Act', 'Strengthens the FDA.'],
      ['9502', 2008, 'Cheaper and Quality Medicines Act', 'Lowers medicine prices and promotes generics.'],
      ['9439', 2007, 'Anti-Hospital Detention Law', 'A patient may not be held in a hospital over an unpaid bill.'],
      ['7875', 1995, 'National Health Insurance Act', 'Creates PhilHealth.']
    ]
  },
  {
    id: 'education',
    name: 'Education',
    tl: 'Edukasyon',
    blurb: 'School, enrolment, tuition and learners with disabilities.',
    icon: 'education',
    hue: 'sky',
    acts: [
      ['12327', 2026, 'Basic Education Voucher Assistance (BEVA) Act', 'Government vouchers for qualified K-12 learners enrolling in participating private schools. Creates the Bureau of Private Education under DepEd.'],
      ['12325', 2026, 'Enhancing Universal Access to Quality Tertiary Education', 'Amends RA 10931. Expands TES to cover internship and RLE, licensure exam costs, and allowances for students with disabilities.'],
      ['12322', 2026, 'Amendment to the Enhanced Basic Education Act', 'Gives DepEd flexibility in teaching methods and requires a curriculum review every five years.'],
      ['12321', 2026, 'Last Mile and GIDA Schools Act', 'Supports public schools in remote, isolated and disadvantaged areas, targeting a school within 3 km of learners.'],
      ['12199', 2025, 'Early Childhood Care and Development (ECCD) System Act', 'At least one Child Development Center per barangay, with inclusive care for children 0 to 5.'],
      ['12028', 2024, 'Academic Recovery and Accessible Learning (ARAL) Program Act', 'A national tutoring and learning-recovery program for learners who fall behind.'],
      ['11997', 2024, 'Kabalikat sa Pagtuturo Act', 'An annual teaching allowance for public school teachers.'],
      ['11899', 2022, 'Second Congressional Commission on Education (EDCOM 2) Act', 'Creates a commission to review the whole education system.'],
      ['11713', 2022, 'Excellence in Teacher Education Act', 'Strengthens the Teacher Education Council and teacher training.'],
      ['11650', 2022, 'Inclusive Education Act', 'Inclusive education and learning resource centers for learners with disabilities.'],
      ['11510', 2020, 'Alternative Learning System Act', 'Institutionalizes ALS for out-of-school youth and adults.'],
      ['10931', 2017, 'Universal Access to Quality Tertiary Education Act', 'Free tuition at SUCs, LUCs and state tech-voc schools. Creates TES and a student loan program.'],
      ['10687', 2015, 'UniFAST Act', 'Unifies and manages government student financial assistance programs.'],
      ['10627', 2013, 'Anti-Bullying Act', 'Requires every school to have an anti-bullying policy and to act on reports.'],
      ['10533', 2013, 'Enhanced Basic Education Act (K to 12)', 'Adds kindergarten and senior high school to basic education.'],
      ['10157', 2012, 'Kindergarten Education Act', 'Makes kindergarten compulsory and part of basic education.'],
      ['9155', 2001, 'Governance of Basic Education Act', 'Renames DECS to DepEd and sets basic education governance.'],
      ['8545', 1998, 'Expanded GASTPE Act', 'Expands assistance to students and teachers in private education through vouchers and ESC.'],
      ['7796', 1994, 'TESDA Act', 'Creates TESDA for technical-vocational education and training.'],
      ['7722', 1994, 'Higher Education Act', 'Creates the Commission on Higher Education (CHED).'],
      ['7687', 1994, 'Science and Technology Scholarship Act', 'The basis of DOST-SEI scholarships for science and technology students.']
    ]
  },
  {
    id: 'rights',
    name: 'Human rights',
    tl: 'Karapatang Pantao',
    blurb: 'Safety, abuse, harassment, privacy and protection.',
    icon: 'rights',
    hue: 'leaf',
    acts: [
      ['12021', 2024, 'Magna Carta of Filipino Seafarers', 'Rights of seafarers to fair wages, safe work, self-organization, medical care and free legal help.'],
      ['11930', 2022, 'Anti-Online Sexual Abuse or Exploitation of Children (OSAEC) Act', 'Penalizes online sexual abuse of children and sets duties for internet and payment providers.'],
      ['11916', 2022, 'Increased Social Pension for Indigent Senior Citizens', 'Raises the monthly social pension of indigent seniors.'],
      ['11862', 2022, 'Expanded Anti-Trafficking in Persons Act', 'Strengthens the anti-trafficking law, RA 9208 as amended by RA 10364.'],
      ['11648', 2022, 'Raising the Age of Sexual Consent', 'Raises the age of sexual consent from 12 to 16.'],
      ['11641', 2021, 'Department of Migrant Workers Act', 'Creates the DMW to protect OFWs.'],
      ['11596', 2021, 'Prohibition of Child Marriage Law', 'Bans and penalizes the marriage of anyone under 18.'],
      ['11313', 2019, 'Safe Spaces Act (Bawal Bastos Law)', 'Penalizes gender-based harassment in streets, online, at work and in school.'],
      ['11188', 2019, 'Special Protection of Children in Situations of Armed Conflict', 'Protects children in armed conflict.'],
      ['10754', 2016, 'Expanded Benefits for Persons with Disability', 'VAT exemption and other benefits for PWDs.'],
      ['10368', 2013, 'Human Rights Victims Reparation and Recognition Act', 'Reparation for victims of martial law abuses.'],
      ['10353', 2012, 'Anti-Enforced or Involuntary Disappearance Act', 'Criminalizes enforced disappearances.'],
      ['10173', 2012, 'Data Privacy Act', 'Protects personal information and creates the National Privacy Commission.'],
      ['9994', 2010, 'Expanded Senior Citizens Act', 'Discounts and benefits for senior citizens.'],
      ['9745', 2009, 'Anti-Torture Act', 'Criminalizes torture and cruel treatment.'],
      ['9710', 2009, 'Magna Carta of Women', 'A comprehensive women’s rights law against discrimination.'],
      ['9346', 2006, 'Act Prohibiting the Death Penalty', 'Abolishes the death penalty.'],
      ['9344', 2006, 'Juvenile Justice and Welfare Act', 'Sets the minimum age of criminal responsibility and child-sensitive justice.'],
      ['9262', 2004, 'Anti-Violence Against Women and Their Children Act', 'Penalizes physical, sexual, psychological and economic abuse of women and children.'],
      ['8371', 1997, 'Indigenous Peoples’ Rights Act (IPRA)', 'Recognizes the rights of indigenous peoples to ancestral domains and culture.'],
      ['7610', 1992, 'Special Protection of Children Against Abuse, Exploitation and Discrimination Act', 'The main child protection law.'],
      ['7438', 1992, 'Rights of Persons Arrested, Detained or Under Custodial Investigation', 'Guarantees the right to counsel and to be informed of your rights.'],
      ['7277', 1992, 'Magna Carta for Persons with Disability', 'The rights and privileges of PWDs.']
    ]
  },
  {
    id: 'consumer',
    name: 'Money & buying',
    tl: 'Pera at Pamimili',
    blurb: 'Shopping, online sellers, loans, prices and warranties.',
    icon: 'consumer',
    hue: 'grape',
    acts: [
      ['11967', 2023, 'Internet Transactions Act', 'Covers e-commerce, online shopping and the accountability of digital platforms.'],
      ['11765', 2022, 'Financial Products and Services Consumer Protection Act', 'Covers banking, loans, insurance, investments and e-wallets.'],
      ['7581', 1992, 'The Price Act', 'Covers price stabilization, hoarding, profiteering and price freezes on basic necessities and prime commodities.'],
      ['7394', 1992, 'Consumer Act of the Philippines', 'The main law on product safety, warranties, deceptive sales, labeling, price tags and consumer redress.']
    ]
  },
  {
    id: 'agri',
    name: 'Farming & fishing',
    tl: 'Agrikultura',
    blurb: 'Land, crops, fisherfolk, credit and farm prices.',
    icon: 'agri',
    hue: 'clay',
    acts: [
      ['12215', 2025, 'Philippine Agriculturists Act', 'Creates the Professional Regulatory Board of Agriculture and a licensure exam for agriculturists.'],
      ['12078', 2024, 'Amendments to the Rice Tariffication Law', 'Extends RCEF support to rice farmers and strengthens rice industry support.'],
      ['12022', 2024, 'Anti-Agricultural Economic Sabotage Act', 'Treats large-scale smuggling, hoarding, profiteering and cartels in farm and fishery products as economic sabotage. Repeals RA 10845.'],
      ['11953', 2023, 'New Agrarian Emancipation Act', 'Condoned about PHP 57 billion in agrarian reform debts of about 610,000 farmers.'],
      ['11901', 2022, 'Agriculture, Fisheries and Rural Development Financing Enhancement Act', 'Expands credit for farmers, fisherfolk and rural development.'],
      ['11511', 2020, 'Amendment to the Organic Agriculture Act', 'Updates organic farming rules and certification.'],
      ['11321', 2019, 'Sagip Saka Act', 'The Farmers and Fisherfolk Enterprise Development Program, with direct government buying from farmers.'],
      ['11203', 2019, 'Rice Tariffication Law', 'Replaces rice import quotas with tariffs and creates the Rice Competitiveness Enhancement Fund (RCEF).'],
      ['10816', 2016, 'Farm Tourism Development Act', 'Promotes farm tourism.'],
      ['10654', 2015, 'Amendment to the Fisheries Code', 'Stronger penalties against illegal, unreported and unregulated fishing.'],
      ['10068', 2010, 'Organic Agriculture Act', 'Promotes organic agriculture.'],
      ['9700', 2009, 'CARP Extension with Reforms (CARPER)', 'Extends and reforms land distribution under CARP.'],
      ['8550', 1998, 'Philippine Fisheries Code', 'The main law on fisheries and aquatic resources.'],
      ['8435', 1997, 'Agriculture and Fisheries Modernization Act (AFMA)', 'The blueprint for modernizing agriculture and fisheries.'],
      ['7900', 1995, 'High-Value Crops Development Act', 'Promotes the production of high-value crops.'],
      ['6657', 1988, 'Comprehensive Agrarian Reform Law (CARL)', 'Distributes agricultural land to farmers under CARP.']
    ]
  }
];

/* ---- derived helpers ---- */

/* Rows become objects once, at load, so every screen reads the same shape. */
const LIB_CATS = LIBRARY.map(c => ({
  id: c.id, name: c.name, tl: c.tl, blurb: c.blurb, icon: c.icon, hue: c.hue,
  acts: c.acts.map(r => ({ ra: r[0], year: r[1], title: r[2], does: r[3], cat: c.id }))
}));

const LIB_ALL = LIB_CATS.reduce((all, c) => all.concat(c.acts), []);
const LIB_COUNT = LIB_ALL.length;

function libCat(id) { return LIB_CATS.find(c => c.id === id) || null; }
function libByRA(ra) { return LIB_ALL.find(a => a.ra === String(ra)) || null; }

/* Plain substring search over number, title and summary. Deliberately not the
   scorer in data.js: that one is tuned to score a sentence someone types under
   pressure against a handful of acts with hand-written keywords. This one is a
   library index, and a library index should just find the words you typed. */
function libSearch(raw) {
  const q = String(raw || '').toLowerCase().trim();
  if (q.length < 2) return [];
  const digits = q.replace(/[^\d]/g, '');
  return LIB_ALL.filter(a =>
    (digits.length >= 3 && a.ra.indexOf(digits) === 0) ||
    a.title.toLowerCase().indexOf(q) >= 0 ||
    a.does.toLowerCase().indexOf(q) >= 0
  ).slice(0, 40);
}

window.JuanLibrary = { LIB_CATS, LIB_ALL, LIB_COUNT, libCat, libByRA, libSearch };
