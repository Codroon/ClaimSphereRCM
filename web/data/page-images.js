// Every photo on the site, assigned to exactly one place.
//
// The client asked that no image repeat anywhere on the site, so images are
// hand-picked per page and per slot rather than drawn from a shared pool. All are
// free-licence Unsplash photos (images.unsplash.com, not Unsplash+).
//
// The duplicate check at the bottom throws when this module loads, so a repeated
// photo fails `next build` (and shows an error in dev). When adding a page,
// service, specialty or blog post, add a NEW photo id here; do not reuse one.

// Home page sections. Listed here so no other page can reuse them.
export const HOME_IMAGES = {
  hero: "photo-1622253692010-333f2da6031d", // provider in scrubs
  howItWorks: "photo-1521737604893-d14cc237f11d", // team meeting
  whyChooseUs: "photo-1594824476967-48c8b964273f", // physician portrait
  freeAudit: "photo-1454165804606-c3d57bc86b40", // paperwork and laptop
};

// Service detail pages. The hero holds the lead form, so each page has two photos.
export const SERVICE_IMAGES = {
  "revenue-cycle-management": {
    overview: "photo-1551288049-bebda4e38f71", // analytics dashboard on laptop
    why: "photo-1653566031535-bcf33e1c2893", // team around a table with laptops
  },
  "medical-billing-services": {
    overview: "photo-1772588627327-1eeddcf73c11", // reviewing documents with calculator and laptop
    why: "photo-1741707040287-7c0228b2fca7", // billing specialist at a computer
  },
  "medical-billing-audit": {
    overview: "photo-1637763723578-79a4ca9225f7", // magnifying glass over a document
    why: "photo-1775163024488-e88e4a71179f", // two people reviewing documents
  },
  "eligibility-verification": {
    overview: "photo-1764727291644-5dcb0b1a0375", // front-desk reception
    why: "photo-1691934310598-27528df21f9c", // staff member working at a desk computer
  },
  "denial-management": {
    overview: "photo-1771758249853-415175dc29b9", // stack of claim paperwork
    why: "photo-1758876201901-68f8f413bf4c", // specialist at desk with laptop and notebook
  },
  "credentialing-services": {
    overview: "photo-1638636241638-aef5120c5153", // framed diploma with seal
    why: "photo-1681505531034-8d67054e07f6", // handshake over a signed agreement
  },
  "medical-coding": {
    overview: "photo-1652787542567-f86c0b4c0269", // notebook, stethoscope and laptop
    why: "photo-1783115259399-3a5a3e0e4592", // typing into a data spreadsheet
  },
};

// Specialty detail pages: hero + overview show the specialty itself; `why` is a
// billing / team photo for the "Why ClaimSphere" section.
export const SPECIALTY_IMAGES = {
  "mental-health": {
    hero: "photo-1758273241086-f3585ef8c2f8", // therapist listening in a counseling session
    overview: "photo-1714976694609-6cf681844f18", // therapy session with clipboard
    why: "photo-1758691736548-073bc97cdff4", // presenting to colleagues
  },
  "home-health": {
    hero: "photo-1765896387387-0538bc9f997e", // nurse with elderly patient at home
    overview: "photo-1762955911431-4c44c7c3f408", // caregiver with elderly couple
    why: "photo-1758873269811-4e62e346b4b7", // team collaborating
  },
  chiropractic: {
    hero: "photo-1768507423533-b87b62769758", // chiropractor adjusting upper back and neck
    overview: "photo-1539815208687-a0f05e15d601", // spinal chart on a clipboard
    why: "photo-1675270855267-3c73bfd13849", // specialist working on a laptop
  },
  "family-practice": {
    hero: "photo-1758691463354-055e4d72e5fc", // doctor with mother and son
    overview: "photo-1758691462666-6470b740f544", // doctor with grandfather and grandson
    why: "photo-1758691461888-b74515208d7a", // doctor typing in the office
  },
  "primary-care": {
    hero: "photo-1631217868264-e5b90bb7e133", // doctor talking with a patient in clinic
    overview: "photo-1666214277730-e9c7e755e5a3", // consultation in an exam room
    why: "photo-1519494026892-80bbd2d6fd0d", // clinic reception
  },
  "internal-medicine": {
    hero: "photo-1758691462413-b07dee2933fe", // taking an elderly patient's blood pressure
    overview: "photo-1631815590016-ebce183022ce", // physician listening with stethoscope
    why: "photo-1758691461990-03b49d969495", // doctor writing on a patient chart
  },
  cardiology: {
    hero: "photo-1624727828489-a1e03b79bba8", // clinician with heart-shaped stethoscope
    overview: "photo-1618939304347-e91b1f33d2ab", // anatomical heart model
    why: "photo-1762427354051-a9bdb181ae3b", // desk with calculator, charts and binders
  },
  orthopedics: {
    hero: "photo-1649751361457-01d3a696c7e6", // leg examination
    overview: "photo-1769204978162-55d6fdb408ce", // shoulder x-ray
    why: "photo-1745420052490-285dbfa1cf4d", // two medical professionals in discussion
  },
  dermatology: {
    hero: "photo-1713085085470-fba013d67e65", // clinician performing a skin treatment
    overview: "photo-1676312754401-d97fe43c2c4b", // skin check with a magnifying glass
    why: "photo-1763038311036-6d18805537e5", // analyst with charts on a laptop
  },
  pediatrics: {
    hero: "photo-1632053002928-1919605ee6f7", // young child being examined
    overview: "photo-1758691462284-9eeec33fb0e7", // stethoscope check on a child
    why: "photo-1755189118414-14c8dacdb082", // three medical professionals
  },
  obgyn: {
    hero: "photo-1711313532327-2f47602eb6ba", // pregnant patient
    overview: "photo-1741900459435-1928471dcbcf", // ultrasound prints
    why: "photo-1758691462651-611d730c5272", // physician at her desk
  },
  neurology: {
    hero: "photo-1758691463110-697a814b2033", // two doctors reviewing a brain MRI
    overview: "photo-1631563019676-dade0dbdb8fc", // MRI scan series
    why: "photo-1708449903767-c4e97772c26e", // stethoscope on a calculator
  },
  oncology: {
    hero: "photo-1758691462071-757bca955439", // doctor comforting a patient
    overview: "photo-1763310225009-50214e3c99d9", // infusion IV line
    why: "photo-1758691736067-b309ee3ef7b9", // team presentation in a conference room
  },
  urology: {
    hero: "photo-1758691462863-9e1b8a863140", // doctor consulting with a patient
    overview: "photo-1784864624101-611116d9a0ae", // flexible scope used in urology procedures
    why: "photo-1748609160056-7b95f30041f0", // financial data on a tablet
  },
  dental: {
    hero: "photo-1777331903190-341a3dd0441b", // dentist talking to a patient
    overview: "photo-1588776814546-1ffcf47267a5", // dentist reviewing x-rays
    why: "photo-1664382953481-141e97ad9825", // walking a team through a process
  },
  gastroenterology: {
    hero: "photo-1758691462878-6edc3d3da1be", // physician consultation
    overview: "photo-1784864535284-fc27093e5863", // endoscope beside a monitor
    why: "photo-1758691463203-cce9d415b2b5", // two doctors reviewing a tablet
  },
  anesthesia: {
    hero: "photo-1551190822-a9333d879b1f", // surgical team in the operating room
    overview: "photo-1770836037704-44bd8c7b6978", // vital-signs monitor
    why: "photo-1688565631550-ff8aa569f71a", // clinician reviewing a monitor
  },
  "sleep-medicine": {
    hero: "photo-1758273239813-cecda76c6c19", // patient sleeping
    overview: "photo-1613796424665-07c3ac9180c2", // fingertip pulse oximeter, as used in sleep studies
    why: "photo-1762427907123-c7ab022a5de7", // desk with papers and calculator
  },
  dme: {
    hero: "photo-1764006145420-df3006edf060", // helping a patient in a wheelchair
    overview: "photo-1773227055624-07b515ba87c5", // caregiver with a patient using a walker
    why: "photo-1768158989131-64cbff67f292", // shelves of records binders
  },
};

// Blog posts, keyed by post id (data/blogs.js). The same photo is used for the
// post's hero, its listing card and its "related" card: that is one post.
export const BLOG_IMAGES = {
  1: "photo-1460925895917-afdab827c52f", // RCM overview: analytics on laptop
  2: "photo-1677442135703-1787eea5ce01", // AI in coding: circuit brain
  3: "photo-1709120395858-92f1c7c577f5", // AI and automation: "AI" on circuit board
  4: "photo-1591696205602-2f950c417cb9", // financial performance: line chart
  5: "photo-1713461983836-de0a45009424", // reducing denials: analytics and calculator
  6: "photo-1600880292203-757bb62b4baf", // outsourcing RCM: partnership
  7: "photo-1576091160550-2173dba999ef", // billing solutions: laptop and stethoscope
  8: "photo-1666214280557-f1b5022eb634", // reliable RCM: clinicians reviewing data
  9: "photo-1579621970563-ebec7560ff3e", // long-term success: growth
  10: "photo-1554224155-6726b3ff858f", // financial stability: accounting desk
  11: "photo-1560472354-b33ff0c44a43", // billing KPIs: KPI dashboard
  12: "photo-1554224154-26032ffc0d07", // AR management: documents and calculator
  13: "photo-1450101499163-c8848c66ca85", // clean claims: writing on paperwork
  14: "photo-1768055104910-8c8d213835fb", // audit checklist: writing a checklist
  15: "photo-1631217871099-88310a909a32", // eligibility: holding an insurance card
  16: "photo-1758691462848-31a39258dbd8", // prior authorization: doctor on the phone
  17: "photo-1652787545245-5e39748cdf97", // CPT codes: open medical reference book
  18: "photo-1579532582937-16c108930bf6", // denial codes: page of figures
  19: "photo-1714976694867-bc0e012fab70", // mental health quick reference: session
  20: "photo-1758691463384-771db2f192b3", // small practices: physician at desk
  21: "photo-1758273240403-052b3c99f636", // mental health billing guide: therapist
  22: "photo-1676313496173-e3b325353087", // modifiers: stethoscope on reference books
  23: "photo-1758691463620-188ca7c1a04f", // telehealth: video visit
  24: "photo-1603398938378-e54eab446dde", // urgent care: first-aid supplies
  25: "photo-1521791136064-7986c2920216", // onboarding: handshake
  26: "photo-1709534486708-fb8f94150d0a", // monthly report: calculator on report
  27: "photo-1524178232363-1fb2b075b655", // staff training: training session
  28: "photo-1666886573531-48d2e3c2b684", // patient balances: doctor explaining on tablet
  29: "photo-1778113048525-387745cbbc6c", // submitting clean claims: blank form
  30: "photo-1772122028843-9139d23af4fb", // physical therapy: therapist treating arm
  31: "photo-1606318313647-137d1f3b4d3c", // rule changes: reviewing printed policy
  32: "photo-1526304640581-d334cdbbf45e", // financial growth: finance
  33: "photo-1554224155-8d04cb21cd6c", // AR aging: phone and calculator
  34: "photo-1686061592689-312bbfb5c055", // RCM KPIs: bar chart on screen
  35: "photo-1589330694653-ded6df03f754", // credentialing: certificate with seal
  36: "photo-1686771416282-3888ddaf249b", // choosing a partner: handshake at laptop
  37: "photo-1666214277657-e60f05c40b04", // high-risk coding: reviewing scans
  38: "photo-1516841273335-e39b37888115", // multi-specialty groups: doctors in hallway
  39: "photo-1517245386807-bb43f82c33c4", // when to outsource: team discussion
  40: "photo-1625225233840-695456021cde", // hidden costs: calculator and pen
};

// ---- No photo may appear twice --------------------------------------------
(function assertUnique() {
  const seen = new Map();
  const dupes = [];
  const add = (id, where) => {
    if (seen.has(id)) dupes.push(`${id} (${seen.get(id)} and ${where})`);
    else seen.set(id, where);
  };
  for (const [k, id] of Object.entries(HOME_IMAGES)) add(id, `home.${k}`);
  for (const [slug, slots] of Object.entries(SERVICE_IMAGES))
    for (const [k, id] of Object.entries(slots)) add(id, `service ${slug}.${k}`);
  for (const [slug, slots] of Object.entries(SPECIALTY_IMAGES))
    for (const [k, id] of Object.entries(slots)) add(id, `specialty ${slug}.${k}`);
  for (const [postId, id] of Object.entries(BLOG_IMAGES)) add(id, `blog ${postId}`);
  if (dupes.length) {
    throw new Error(`data/page-images.js: photo used more than once:\n  ${dupes.join("\n  ")}`);
  }
})();
