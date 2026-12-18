// Board of directors and the chairman's message.
// photo: path in /public/images/directors/, e.g. '/images/directors/chairman.jpg'. null = initials.

export const directors = [
  { name: 'Chairman name', role: { en: 'Chairman', mr: 'अध्यक्ष' }, photo: null },
  { name: 'Vice chairman name', role: { en: 'Vice Chairman', mr: 'उपाध्यक्ष' }, photo: null },
  { name: 'Secretary name', role: { en: 'Secretary', mr: 'सचिव' }, photo: null },
  { name: 'Director name', role: { en: 'Director', mr: 'संचालक' }, photo: null },
  { name: 'Director name', role: { en: 'Director', mr: 'संचालक' }, photo: null },
  { name: 'Director name', role: { en: 'Director', mr: 'संचालक' }, photo: null },
  { name: 'Director name', role: { en: 'Director', mr: 'संचालक' }, photo: null },
  { name: 'Director name', role: { en: 'Woman Director', mr: 'महिला संचालिका' }, photo: null },
  { name: 'Manager name', role: { en: 'General Manager', mr: 'व्यवस्थापक' }, photo: null },
];

export const chairman = {
  name: 'Chairman name',
  photo: null,
  message: {
    en: [
      'Dear members,',
      'Since our society was founded, our aim has been simple: to give the people of our area a safe place for their savings and fair credit when they need it. Every rupee deposited with us is used to support local families, farmers and businesses.',
      'Over the years we have grown with the trust of our members. We have opened new branches, brought in core banking and SMS alerts, and kept our service personal.',
      'I thank our members, depositors, borrowers, staff and board of directors for their support, and I invite you to grow with us.',
    ],
    mr: [
      'प्रिय सभासद बंधू-भगिनींनो,',
      'संस्थेच्या स्थापनेपासून आमचे ध्येय एकच राहिले आहे: आपल्या परिसरातील लोकांना बचतीसाठी सुरक्षित ठिकाण आणि गरजेच्या वेळी योग्य कर्ज उपलब्ध करून देणे. आमच्याकडे ठेवलेला प्रत्येक रुपया स्थानिक कुटुंबे, शेतकरी आणि व्यावसायिकांच्या प्रगतीसाठी वापरला जातो.',
      'सभासदांच्या विश्वासावर संस्थेने अनेक वर्षांत प्रगती केली आहे. नवीन शाखा, कोअर बँकिंग आणि एसएमएस सुविधा सुरू करतानाही आम्ही आपली सेवा आपुलकीची ठेवली आहे.',
      'सर्व सभासद, ठेवीदार, कर्जदार, कर्मचारी आणि संचालक मंडळाचे मनःपूर्वक आभार. आपण सर्वांनी आमच्यासोबत प्रगती करावी, ही विनंती.',
    ],
  },
  quote: {
    en: 'Your trust is our greatest deposit.',
    mr: 'आपला विश्वास हीच आमची सर्वात मोठी ठेव.',
  },
};

export const vision = {
  en: 'To be the most trusted co-operative credit society in our region, helping every member save safely and grow with dignity.',
  mr: 'आपल्या परिसरातील सर्वात विश्वासार्ह सहकारी पतसंस्था बनणे आणि प्रत्येक सभासदाला सुरक्षित बचत व सन्मानाने प्रगती करण्यास मदत करणे.',
};

export const mission = {
  en: [
    'Offer safe deposit schemes with fair returns',
    'Give quick and transparent loans to members',
    'Support farmers, small traders and women entrepreneurs',
    'Bring modern banking to every branch',
    'Follow co-operative values in everything we do',
  ],
  mr: [
    'योग्य परतावा देणाऱ्या सुरक्षित ठेव योजना',
    'सभासदांना जलद आणि पारदर्शक कर्ज',
    'शेतकरी, लहान व्यापारी आणि महिला उद्योजकांना पाठबळ',
    'प्रत्येक शाखेत आधुनिक बँकिंग सुविधा',
    'प्रत्येक कामात सहकाराची मूल्ये',
  ],
};
