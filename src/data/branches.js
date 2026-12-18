// Branches. mapQuery is what Google Maps searches for when "Get directions" is clicked
// (an address, or "lat,lng").

export const branches = [
  {
    id: 'head-office',
    name: { en: 'Head Office', mr: 'मुख्य कार्यालय' },
    address: 'Main Road, Near Bus Stand, Your City, Maharashtra 400000',
    phone: '+91 20 0000 0001',
    hours: 'Mon–Sat · 10:00 am – 6:00 pm',
    mapQuery: 'Your City, Maharashtra',
    isHead: true,
  },
  {
    id: 'market-yard',
    name: { en: 'Market Yard Branch', mr: 'मार्केट यार्ड शाखा' },
    address: 'Shop 4, Market Yard, Your City, Maharashtra 400001',
    phone: '+91 20 0000 0002',
    hours: 'Mon–Sat · 9:30 am – 5:30 pm',
    mapQuery: 'Market Yard, Maharashtra',
  },
  {
    id: 'station-road',
    name: { en: 'Station Road Branch', mr: 'स्टेशन रोड शाखा' },
    address: 'Station Road, Opp. Post Office, Your City, Maharashtra 400002',
    phone: '+91 20 0000 0003',
    hours: 'Mon–Sat · 10:00 am – 6:00 pm',
    mapQuery: 'Station Road, Maharashtra',
  },
  {
    id: 'village',
    name: { en: 'Village Branch', mr: 'ग्रामीण शाखा' },
    address: 'Gram Panchayat Road, Your Village, Taluka, Maharashtra 400010',
    phone: '+91 20 0000 0004',
    hours: 'Mon–Sat · 10:00 am – 5:00 pm',
    mapQuery: 'Maharashtra',
  },
];
