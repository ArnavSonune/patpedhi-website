// ─────────────────────────────────────────────────────────────
//  DEPOSIT SCHEMES — cards, menu, detail pages, rate table and the
//  Daily Collection calculator read from this file.
//  Same fields as loans.js (no category). Extra, optional:
//    featured      true = highlighted in the menu and on the home page
//    example       { daily, days } worked example (figures are calculated)
//    collection    { amounts: [...], days: [...] } deposit-only table
//    instructions  [{ icon, en, mr }] "member instructions" list
// ─────────────────────────────────────────────────────────────

export const deposits = [
  {
    slug: 'daily-collection',
    icon: 'PiggyBank',
    featured: true,
    name: { en: 'Daily Collection Scheme', mr: 'दैनिक ठेव बचत योजना' },
    tagline: { en: "Today's small savings, tomorrow's big wealth", mr: 'आजची छोटी बचत, उद्याची मोठी संपत्ती' },
    tagline2: { en: 'Safe savings, a strong future', mr: 'सुरक्षित बचत, सशक्त भविष्य' },
    rateMin: 5, rateMax: 5, rateType: 'pa', interestType: 'simple',
    // No fixed period: members can continue as long as they like
    periodText: { en: 'No fixed limit', mr: 'कालावधीची मर्यादा नाही' },
    features: [
      { icon: 'CalendarDays', en: 'Fixed daily deposit facility', mr: 'दररोज ठराविक रक्कम जमा करण्याची सुविधा' },
      { icon: 'Clock', en: 'Save at your convenience', mr: 'आपल्या सोयीनुसार बचत' },
      { icon: 'Target', en: 'Builds financial discipline', mr: 'आर्थिक शिस्त लागते' },
      { icon: 'BookOpen', en: 'Every deposit entered in your passbook', mr: 'प्रत्येक जमा रकमेची पासबुकमध्ये नोंद' },
      { icon: 'HandCoins', en: 'Amount returned on maturity with interest as per rules', mr: 'मुदतपूर्तीनंतर नियमानुसार व्याजासह रक्कम परत' },
    ],
    instructions: [
      { icon: 'Clock', en: 'Deposit your amount on time', mr: 'ठरलेली रक्कम वेळेवर जमा करा' },
      { icon: 'Receipt', en: 'Always collect a receipt', mr: 'प्रत्येक वेळी पावती घ्या' },
      { icon: 'BookOpen', en: 'Check the entry in your passbook', mr: 'पासबुकमधील नोंद तपासा' },
      { icon: 'Info', en: "Understand the scheme's terms and conditions", mr: 'योजनेचे नियम व अटी समजून घ्या' },
    ],
    example: { daily: 100, days: 365 },
    collection: { amounts: [50, 100, 200, 500], days: [100, 200, 300] },
    status: 'confirmed',
  },
  {
    slug: 'savings',
    icon: 'Wallet',
    name: { en: 'Savings Account', mr: 'बचत ठेव खाते' },
    tagline: { en: 'Save Today, Secure Your Tomorrow!', mr: 'आजची बचत, उद्याचे सुरक्षित भविष्य!' },
    summary: { en: 'A savings account for your everyday needs.', mr: 'दैनंदिन व्यवहारांसाठी बचत खाते.' },
    // Paragraphs shown at the top of the scheme page
    description: {
      en: [
        'Jai Maa Sharda Credit Society encourages the habit of saving money and building a secure financial future.',
        'Our Savings Account facility is designed to help members save regularly, manage their money and develop financial discipline.',
      ],
      mr: [
        'जय माँ शारदा क्रेडिट सोसायटी आपल्या सभासदांमध्ये नियमित बचतीची सवय निर्माण करण्यासाठी बचत ठेव खाते सुविधा उपलब्ध करून देते.',
        'आपल्या कष्टाच्या पैशांची योग्य बचत करून भविष्यातील आर्थिक गरजा पूर्ण करण्यासाठी बचत खाते हा एक उत्तम पर्याय आहे.',
      ],
    },
    rateMin: null, rateMax: null,
    periodMin: null, periodMax: null, periodUnit: 'year',
    featuresTitle: { en: 'Key Benefits', mr: 'बचत खाते सुविधेची वैशिष्ट्ये' },
    features: [
      { icon: 'Repeat', en: 'Encourages regular savings habits.', mr: 'नियमित बचतीची सवय लावा.' },
      { icon: 'Smile', en: 'Easy and convenient savings facility.', mr: 'सोपी आणि सुलभ बचत सुविधा.' },
      { icon: 'ShieldCheck', en: 'Safe and systematic money management.', mr: 'पैशांचे योग्य नियोजन.' },
      { icon: 'Users', en: 'Member-friendly services.', mr: 'सभासदांसाठी सोयीस्कर सेवा.' },
      { icon: 'Percent', en: 'Attractive interest benefits as per applicable society rules.', mr: 'संस्थेच्या नियमानुसार आकर्षक व्याजदर.' },
    ],
    // Closing line under the name, at the end of the page
    closing: { en: 'Your Savings, Your Security, Your Future!', mr: 'थोडी थोडी बचत, भविष्यासाठी मोठी संपत्ती!' },
    status: 'tbc',
  },
  {
    slug: 'fixed',
    icon: 'Landmark',
    name: { en: 'Fixed Deposit', mr: 'मुदत ठेव' },
    tagline: null,
    summary: { en: 'Deposit a lump sum for a fixed period.', mr: 'ठराविक कालावधीसाठी एकरकमी ठेव.' },
    rateMin: null, rateMax: null,
    periodMin: null, periodMax: null, periodUnit: 'year',
    features: [],
    status: 'tbc',
  },
  {
    slug: 'recurring',
    icon: 'Repeat',
    name: { en: 'Recurring Deposit', mr: 'आवर्ती ठेव' },
    tagline: null,
    summary: { en: 'Save a fixed amount every month.', mr: 'दरमहा ठराविक रकमेची बचत.' },
    rateMin: null, rateMax: null,
    periodMin: null, periodMax: null, periodUnit: 'month',
    features: [],
    status: 'tbc',
  },
];

export const dailyScheme = deposits.find((d) => d.slug === 'daily-collection');
