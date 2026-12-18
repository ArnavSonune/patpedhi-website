// Deposit schemes. One entry = one card + one detail page (#deposit-<slug>).
// icon: any lucide-react icon name (https://lucide.dev/icons).
// rate: number (% p.a.) shown on cards, or null if not applicable.

export const deposits = [
  {
    slug: 'saving',
    icon: 'Wallet',
    name: { en: 'Saving Deposit', mr: 'बचत ठेव' },
    short: {
      en: 'Everyday savings account with interest on your daily balance.',
      mr: 'दैनंदिन शिलकीवर व्याज देणारे बचत खाते.',
    },
    rate: 4.0,
    minAmount: 500,
    tenure: 'No fixed tenure',
    features: [
      'Interest calculated on daily balance',
      'Cheque book and passbook facility',
      'SMS alerts on every transaction',
      'Nomination facility available',
    ],
  },
  {
    slug: 'current',
    icon: 'Store',
    name: { en: 'Current Deposit', mr: 'चालू ठेव' },
    short: {
      en: 'For traders and businesses with many transactions every day.',
      mr: 'व्यापारी आणि व्यावसायिकांसाठी चालू खाते.',
    },
    rate: null,
    minAmount: 2000,
    tenure: 'No fixed tenure',
    features: [
      'Unlimited deposits and withdrawals',
      'Cheque book facility',
      'Suitable for shops, firms and businesses',
      'Account statement on request',
    ],
  },
  {
    slug: 'daily',
    icon: 'CalendarDays',
    name: { en: 'Daily Deposit (Pigmy)', mr: 'दैनिक ठेव (पिग्मी)' },
    short: {
      en: 'Save a small amount every day, collected at your doorstep.',
      mr: 'दररोज थोडी बचत, आपल्या दारात संकलन.',
    },
    rate: 5.0,
    minAmount: 20,
    tenure: '12 months',
    features: [
      'Daily collection by our agent at your shop or home',
      'Start with as little as ₹20 a day',
      'Loan facility against the balance',
      'Ideal for small traders and vendors',
    ],
  },
  {
    slug: 'recurring',
    icon: 'Repeat',
    name: { en: 'Recurring Deposit', mr: 'आवर्त ठेव' },
    short: {
      en: 'Deposit a fixed amount every month and get a lump sum at maturity.',
      mr: 'दरमहा ठराविक रक्कम भरा, मुदतीअंती एकरकमी रक्कम मिळवा.',
    },
    rate: 8.5,
    minAmount: 100,
    tenure: '12 to 120 months',
    features: [
      'Monthly instalment from ₹100',
      'Choose a tenure from 1 to 10 years',
      'Loan up to 90% of the balance',
      'Extra rate for senior citizens',
    ],
  },
  {
    slug: 'fixed',
    icon: 'Landmark',
    name: { en: 'Term / Fixed Deposit', mr: 'मुदत ठेव' },
    short: {
      en: 'Lock in a higher rate for a fixed period, from 46 days to 5 years.',
      mr: '46 दिवस ते 5 वर्षांसाठी जास्त व्याजदर.',
    },
    rate: 9.25,
    minAmount: 1000,
    tenure: '46 days to 60 months',
    showSlabs: true,
    features: [
      'Higher returns than a saving account',
      'Interest paid monthly, quarterly or at maturity',
      'Loan up to 90% of the deposit',
      '0.50% extra for senior citizens',
      'Auto-renewal on request',
    ],
  },
  {
    slug: 'mis',
    icon: 'HandCoins',
    name: { en: 'Monthly Income Scheme', mr: 'मासिक प्राप्ती योजना' },
    short: {
      en: 'Invest once and receive interest in your account every month.',
      mr: 'एकदा गुंतवणूक करा, दरमहा व्याज मिळवा.',
    },
    rate: 8.5,
    minAmount: 10000,
    tenure: '36 to 60 months',
    features: [
      'Fixed monthly income credited to your saving account',
      'Good for retired members and pensioners',
      'Principal returned at maturity',
      'Nomination facility available',
    ],
  },
  {
    slug: 'double',
    icon: 'TrendingUp',
    name: { en: 'Double Deposit', mr: 'दामदुप्पट ठेव' },
    short: {
      en: 'Your deposit doubles at maturity.',
      mr: 'मुदतीअंती आपली ठेव दुप्पट.',
    },
    rate: 9.0,
    minAmount: 5000,
    tenure: '96 months',
    features: [
      'Amount doubles in 96 months',
      'One-time investment',
      'Loan facility against the deposit',
      'Certificate issued on deposit',
    ],
  },
  {
    slug: 'lakhpati',
    icon: 'Banknote',
    name: { en: 'Lakhpati Deposit', mr: 'लखपती ठेव' },
    short: {
      en: 'Small monthly savings that grow into ₹1 lakh.',
      mr: 'छोट्या मासिक बचतीतून ₹1 लाख.',
    },
    rate: 8.5,
    minAmount: 700,
    tenure: '84 to 120 months',
    features: [
      'Fixed monthly instalment',
      'Receive ₹1,00,000 at maturity',
      'Choose your instalment and tenure',
      'Loan facility against the balance',
    ],
  },
  {
    slug: 'balkalyan',
    icon: 'Baby',
    name: { en: 'Balkalyan Deposit', mr: 'बालकल्याण ठेव' },
    short: {
      en: "Save for your child's education and future.",
      mr: 'मुलांच्या शिक्षणासाठी आणि भविष्यासाठी बचत.',
    },
    rate: 8.75,
    minAmount: 200,
    tenure: 'Until the child turns 18',
    features: [
      'Account in the name of a minor, run by a guardian',
      'Higher rate for long-term saving',
      'Lump sum for education or marriage',
      'Flexible monthly instalment',
    ],
  },
];

export const depositDocuments = [
  'Membership form and share amount',
  'Aadhaar card',
  'PAN card',
  'Two passport-size photographs',
  'Address proof (light bill, ration card, etc.)',
];
