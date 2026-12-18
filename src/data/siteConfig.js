// ─────────────────────────────────────────────────────────────
//  ALL SOCIETY-SPECIFIC DETAILS LIVE HERE (and in the other data/ files).
//  For a new patpedhi: change this file, the data files and the images.
//  Text fields can be a plain string or { en: '...', mr: '...' }.
//  Theme colours are in src/styles/index.css (:root variables).
// ─────────────────────────────────────────────────────────────

export const siteConfig = {
  name: {
    en: 'Demo Nagari Sahakari Patsanstha Ltd.',
    mr: 'डेमो नागरी सहकारी पतसंस्था मर्या.',
  },
  shortName: { en: 'Demo Patsanstha', mr: 'डेमो पतसंस्था' },
  tagline: {
    en: 'Your trusted partner in savings and credit',
    mr: 'बचत आणि कर्जासाठी आपला विश्वासू साथीदार',
  },
  // Path to a logo image in /public/images, e.g. '/images/logo.png'. null = drawn emblem.
  logo: null,
  established: 1995,
  registration: {
    en: 'Registered under the Maharashtra Co-operative Societies Act, 1960 · Reg. No. XXXX/XXXX',
    mr: 'महाराष्ट्र सहकारी संस्था अधिनियम, 1960 अंतर्गत नोंदणीकृत · नोंदणी क्र. XXXX/XXXX',
  },

  phone: '+91 20 0000 0000',
  phoneHref: '+912000000000',
  whatsapp: '910000000000', // country code + number, no "+" or spaces
  email: 'info@example.com',
  hours: {
    en: 'Mon–Sat · 10:00 am – 6:00 pm',
    mr: 'सोम–शनि · सकाळी 10:00 – सायं. 6:00',
  },
  address: {
    en: 'Head Office, Main Road, Your City, Maharashtra 400000',
    mr: 'मुख्य कार्यालय, मेन रोड, आपले शहर, महाराष्ट्र 400000',
  },

  social: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    youtube: 'https://youtube.com/',
  },

  // Extra rate for senior citizens on term deposits (shown on cards & tables)
  seniorExtra: 0.5,

  // Shown once in the footer while the site has sample content. Set to null when live.
  demoNote: {
    en: 'Demo website: names, rates, figures and photos are sample content.',
    mr: 'डेमो वेबसाइट: नावे, व्याजदर, आकडे आणि फोटो नमुना स्वरूपात आहेत.',
  },
};
