// Branches. address / hours / mapQuery: null = "Details coming soon".
// mapQuery is what Google Maps searches for when "Get directions" is clicked.

export const branches = [
  {
    id: 'head-office',
    name: { en: 'Head Office', mr: 'मुख्य कार्यालय' },
    address: null, // TBC
    phone: '+91 84339 63171',
    hours: {
      en: 'Monday to Friday, 10 am – 4 pm. Closed on 2nd and 4th Saturday.',
      mr: 'सोमवार ते शुक्रवार, सकाळी 10 ते दुपारी 4. दुसरा व चौथा शनिवार बंद.',
    },
    mapQuery: null, // TBC
    isHead: true,
  },
];
