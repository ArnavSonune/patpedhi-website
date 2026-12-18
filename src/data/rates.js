// Term deposit interest slabs (% p.a.). Senior citizen rate = rate + siteConfig.seniorExtra.
// Other deposit and loan rates come from deposits.js and loans.js.

export const ratesEffectiveFrom = '1 December 2026';

export const fdSlabs = [
  { period: { en: '46 to 90 days', mr: '46 ते 90 दिवस' }, rate: 6.0 },
  { period: { en: '91 to 180 days', mr: '91 ते 180 दिवस' }, rate: 7.0 },
  { period: { en: '181 to 364 days', mr: '181 ते 364 दिवस' }, rate: 7.75 },
  { period: { en: '1 year to under 2 years', mr: '1 ते 2 वर्षांपेक्षा कमी' }, rate: 8.5 },
  { period: { en: '2 years to under 3 years', mr: '2 ते 3 वर्षांपेक्षा कमी' }, rate: 9.0 },
  { period: { en: '3 years to 5 years', mr: '3 ते 5 वर्षे' }, rate: 9.25 },
];
