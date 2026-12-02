// Content lives here so it is easy to update without touching the pages.
// Placeholders from Instagram/LinkedIn until the board sends the real lists.

export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const img = (n: string) => `${base}/img/${n}.webp`;
export const url = (p = '') => `${base}/${p}`;

// Live domain. Used for canonical/og:url and shown in the footer.
export const DOMAIN = 'cbsmarketinglab.com';
export const SITE_URL = `https://${DOMAIN}`;

export const EMAIL = 'general.marketinglab@gmail.com';
export const DOMAIN_EMAIL = 'digital@cbsmarketinglab.com';
export const CVR = '46430336';
export const PARTNER_EMAIL = 'marketinglab.partnerships@gmail.com';

export const socials = [
  { name: 'Instagram', handle: '@marketinglab', href: 'https://www.instagram.com/marketinglab/' },
  { name: 'LinkedIn', handle: 'CBS Marketing Lab', href: 'https://www.linkedin.com/company/marketinglab-copenhagen/' },
];

export type Event = { date: string; title: string; with: string; place: string; photo: string; tone: 'sage' | 'paper' | 'mauve'; blurb: string };
export const upcoming: Event[] = [];
export const gcal = (e: { title: string; place: string; blurb: string; iso?: string }) => {
  if (!e.iso) return '';
  const d = e.iso.replace(/[-:]/g, '');
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(e.title)}&dates=${d}/${d}&location=${encodeURIComponent(e.place)}&details=${encodeURIComponent(e.blurb)}`;
};
export const past: Event[] = [
  { date: '08.10.2026', title: 'AI in marketing', with: 'Bold Scandinavia', place: 'Station', photo: 'event-bold-talk', tone: 'paper', blurb: '' },
  { date: '08.10.2026', title: 'Station Community Dinner', with: 'Bold Scandinavia / NoA', place: 'Station', photo: 'dinner', tone: 'sage', blurb: '' },
  { date: '27.04.2026', title: 'Building brands with creative distinctiveness', with: 'Christian Langballe, Bold', place: 'Arena at Station', photo: 'poster-bold', tone: 'mauve', blurb: 'A talk by Bold’s Co-CEO & Executive Creative Director.' },
  { date: '2021', title: 'Is the future plant-based?', with: 'Nielsen x Arla', place: 'CBS', photo: 'listening', tone: 'paper', blurb: '' },
  { date: '2018', title: 'The Agency', with: 'Dziobak Larp Studios', place: 'CBS', photo: 'camera', tone: 'sage', blurb: 'A reality-fiction simulation of life inside a media agency. Yes, really.' },
];

// Logo files in public/img/partners/<file>.svg. Partners without a file show as a wordmark.
export const partnerLogos: Record<string, string> = {
  NoA: 'noa', "L'Oréal": 'loreal', 'Google x WeStart': 'google', DEPT: 'dept',
  Nielsen: 'nielsen', Arla: 'arla', Mimer: 'mimer', 'Female Invest': 'female-invest',
};
export const partners = ['Bold Scandinavia', 'NoA', "L'Oréal", 'Google x WeStart', 'DEPT', 'Nielsen', 'Arla', 'Mimer', 'Female Invest'];

export const perks = ['real company cases', 'new friends', 'a CV that pops', 'citizenship point', 'a say from day one'];

export const faq = [
  { q: 'Who can apply?', a: 'CBS students with an interest in marketing.' },
  { q: 'When can I apply?', a: 'Open positions are posted on Instagram and LinkedIn. Follow @marketinglab so you don’t miss them.' },
  { q: 'Which teams are there?', a: 'Partnerships, Operations, Marketing, Digital and Finance.' },
  { q: 'What do I get?', a: 'Hands-on experience with real companies, ambitious people around you and a student citizenship point.' },
];

export const nav = [
  { href: url(''), label: 'start', note: 'back to the top', key: 'home' },
  { href: url('about/'), label: 'who we are', note: 'the people & the plan', key: 'about' },
  { href: url('events/'), label: 'events', note: "don't miss the next one", key: 'events' },
  { href: url('partners/'), label: 'partners', note: 'got a brief?', key: 'partners' },
  { href: url('join/'), label: 'join us', note: 'your CV called', key: 'join' },
  { href: url('contact/'), label: 'say hi', note: "we don't bite", key: 'contact' },
];

// Board: the six heads. Portraits from the 2026 photoshoot (public/img/head-<name>.webp).
export const board: { key: string; role: string; name: string; photo?: string; linkedin?: string }[] = [
  { key: 'president', role: 'President', name: 'Arshdip Kang', photo: 'head-arshdip' },
  { key: 'partnerships', role: 'VP & Head of Partnerships', name: 'Vanessa Begovic', photo: 'head-vanessa' },
  { key: 'marketing', role: 'Head of Marketing', name: 'Neda Elze Stundzyte', photo: 'head-neda' },
  { key: 'operations', role: 'Head of Operations', name: 'Tuva Lagerdahl Bauer', photo: 'head-tuva' },
  { key: 'finance', role: 'Head of Finance', name: 'Nicola Moletta', photo: 'head-nicola' },
  { key: 'digital', role: 'Head of Digital', name: 'Eric Sjölin', photo: 'head-eric' },
];

// From the partnership brochure 2026/27
export const MEMBERS = 21;
export const teams = ['Partnerships', 'Operations', 'Marketing', 'Digital', 'Finance'];
export const vision = 'A marketing industry that learns from its next generation, not just recruits from it.';
export const mission = 'We bring CBS students and the marketing industry together around real challenges. Our members work on the problems companies face today, and companies get fresh perspectives from the generation they want to reach.';
export const values = [
  { title: 'Practice over theory', text: '', note: 'so: case work with real briefs' },
  { title: 'Debate over consensus', text: '', note: 'so: panel debates' },
  { title: 'Craft in every detail', text: '', note: 'so: we design every poster ourselves' },
];
