// ─────────────────────────────────────────────────────────────
//  SOCIETY DETAILS — name, contact, taglines, registration.
//  Text fields can be a plain string or { en: '...', mr: '...' }.
//  A value of null means "not known yet": the site shows "Details coming soon".
//  Theme colours are in src/styles/index.css (:root variables).
// ─────────────────────────────────────────────────────────────

export const siteConfig = {
  name: {
    en: 'Jai Maa Sharda Co-op. Credit Society Ltd.',
    mr: 'जय माँ शारदा को-ऑप. क्रेडिट सोसायटी लि.',
  },
  shortName: { en: 'Jai Maa Sharda Credit Society', mr: 'जय माँ शारदा क्रेडिट सोसायटी' },

  // Main tagline (under the logo, page title)
  tagline: { en: 'Trust… Cooperation… Prosperity…', mr: 'विश्वास… सहकार्य… समृद्धी…' },
  // Other taglines (hero, banners, footer)
  taglines: {
    savings: { en: 'Your Savings – Your Progress!', mr: 'आपली बचत – आपली प्रगती!' },
    dreams: { en: 'Your Dreams… Our Support…!', mr: 'स्वप्न तुमचे… साथ आमची…!' },
    trust: { en: 'With the support of your trust…!', mr: 'आपल्या विश्वासाची साथ…!' },
    drops: { en: 'Drop by drop, savings grow into wealth!', mr: 'थेंब थेंब साचते, बचतीतून संपत्ती वाढते!' },
  },

  // Logo image in /public/images (relative path, so it works from any folder). null = drawn emblem.
  logo: 'images/logo.png',
  established: { en: '1987–88', mr: '1987–88' },
  registrationNo: 'बीओएम/डब्लूपी/आरएसआर/सी/आर/११०८/सन ८७-८८',

  // Phones: first one is the main number (top bar, call button)
  phones: [
    { number: '+91 84339 63171', href: '+918433963171', label: { en: 'Main', mr: 'मुख्य' }, status: 'tbc' },
    { number: '+91 99303 30474', href: '+919930330474', label: { en: 'Daily collection', mr: 'दैनिक ठेव संकलन' }, status: 'tbc' },
  ],
  whatsapp: '918433963171', // country code + number, no "+" or spaces — TBC: confirm this number uses WhatsApp

  // Not known yet → shown as "Details coming soon"
  email: 'jmsharda29@gmail.com',
  hours: null,
  address: null,

  social: {
    facebook: null,
    instagram: null,
    youtube: null,
  },

  // Shown once in the footer while parts of the site are placeholders. Set to null when complete.
  demoNote: {
    en: 'Some details (address, timings, board members, deposit rates) are still being added.',
    mr: 'काही माहिती (पत्ता, वेळा, संचालक मंडळ, ठेवींचे व्याजदर) लवकरच उपलब्ध होईल.',
  },
};

export const mainPhone = siteConfig.phones[0];
