// Home page hero slides (3). Each slide shows a navy panel on the right: a line icon,
// one large figure and a short label. To use a real photo instead, set image: 'images/banners/x.jpg'
// on the slide; it then appears in the same place.
// Rates are read from the scheme data, so they stay in step with the rest of the site.

import { siteConfig } from './siteConfig';
import { dailyScheme } from './deposits';
import { loans } from './loans';

const lowestLoanRate = Math.min(...loans.filter((l) => l.rateType === 'pa' && l.rateMin != null).map((l) => l.rateMin));

export const heroSlides = [
  {
    title: siteConfig.tagline,
    text: {
      en: 'Jai Maa Sharda Co-op. Credit Society, serving members since 1987–88.',
      mr: 'जय माँ शारदा को-ऑप. क्रेडिट सोसायटी, 1987–88 पासून सभासदांच्या सेवेत.',
    },
    panel: {
      icon: 'ShieldCheck',
      figure: { en: 'Since 1987–88', mr: '1987–88 पासून' },
      label: { en: 'Serving members', mr: 'सभासदांच्या सेवेत' },
    },
    cta: { label: { en: 'Loan schemes', mr: 'कर्ज योजना' }, href: '#loans' },
    cta2: { label: { en: 'Deposit schemes', mr: 'ठेव योजना' }, href: '#deposits' },
  },
  {
    title: dailyScheme.tagline,
    text: {
      en: `Daily Collection Scheme: save a fixed amount every day and earn ${dailyScheme.rateMin}% p.a. interest.`,
      mr: `दैनिक ठेव संकलन योजना: दररोज ठराविक बचत करा आणि वार्षिक ${dailyScheme.rateMin}% व्याज मिळवा.`,
    },
    panel: {
      icon: 'PiggyBank',
      figure: { en: `${dailyScheme.rateMin}% p.a.`, mr: `वार्षिक ${dailyScheme.rateMin}%` },
      label: { en: 'Daily Collection', mr: 'दैनिक ठेव संकलन' },
    },
    cta: { label: { en: 'Daily Collection Scheme', mr: 'दैनिक ठेव संकलन योजना' }, href: '#deposit-daily-collection' },
    cta2: { label: { en: 'Calculate your savings', mr: 'आपली बचत मोजा' }, href: '#calc-daily' },
  },
  {
    title: siteConfig.taglines.dreams,
    text: {
      en: `Personal, vehicle, property and gold loans from ${lowestLoanRate}% p.a., with quick processing and flexible instalments.`,
      mr: `वैयक्तिक, वाहन, मालमत्ता आणि सोने तारण कर्ज, वार्षिक ${lowestLoanRate}% पासून, जलद प्रक्रिया आणि लवचिक हप्त्यांसह.`,
    },
    panel: {
      icon: 'HandCoins',
      figure: { en: `from ${lowestLoanRate}% p.a.`, mr: `वार्षिक ${lowestLoanRate}% पासून` },
      label: { en: 'Loans', mr: 'कर्ज' },
    },
    cta: { label: { en: 'View all loans', mr: 'सर्व कर्ज योजना' }, href: '#loans' },
    cta2: { label: { en: 'Contact us', mr: 'संपर्क करा' }, href: '#contact' },
  },
];
