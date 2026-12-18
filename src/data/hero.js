// Home page hero slides. art: one of 'savings' | 'gold' | 'home' | 'farm' | 'trust'
// (drawn illustrations in components/home/HeroArt.jsx). To use a photo instead, set image: '/images/banners/x.jpg'.

export const heroSlides = [
  {
    art: 'savings',
    title: { en: 'Grow your savings with term deposits', mr: 'मुदत ठेवींसह आपली बचत वाढवा' },
    text: {
      en: 'Earn up to 9.25% p.a., with 0.50% extra for senior citizens.',
      mr: 'वार्षिक 9.25% पर्यंत व्याज, ज्येष्ठ नागरिकांना 0.50% जास्त.',
    },
    cta: { label: { en: 'View deposit schemes', mr: 'ठेव योजना पहा' }, href: '#deposits' },
    cta2: { label: { en: 'FD calculator', mr: 'मुदत ठेव कॅल्क्युलेटर' }, href: '#calc-fd' },
  },
  {
    art: 'gold',
    title: { en: 'Gold loan in about 30 minutes', mr: 'सुमारे 30 मिनिटांत सोनेतारण कर्ज' },
    text: {
      en: 'Up to 75% of your gold value, with your ornaments kept safe in our locker.',
      mr: 'सोन्याच्या मूल्याच्या 75% पर्यंत कर्ज, दागिने लॉकरमध्ये सुरक्षित.',
    },
    cta: { label: { en: 'Gold loan details', mr: 'सोनेतारण कर्ज माहिती' }, href: '#loan-gold' },
    cta2: { label: { en: 'EMI calculator', mr: 'ईएमआय कॅल्क्युलेटर' }, href: '#calc-emi' },
  },
  {
    art: 'home',
    title: { en: 'Your own home or shop, made easier', mr: 'स्वतःचे घर किंवा दुकान, आता सोपे' },
    text: {
      en: 'Loans to buy, build or renovate, with up to 15 years to repay.',
      mr: 'खरेदी, बांधकाम किंवा नूतनीकरणासाठी 15 वर्षांपर्यंत परतफेड.',
    },
    cta: { label: { en: 'Home loan details', mr: 'गृह कर्ज माहिती' }, href: '#loan-home-shop' },
  },
  {
    art: 'farm',
    title: { en: 'Loans for farmers and rural business', mr: 'शेतकरी आणि ग्रामीण व्यवसायासाठी कर्ज' },
    text: {
      en: 'Crop, tractor and pipeline loans with repayment that follows the harvest.',
      mr: 'पीक, ट्रॅक्टर आणि पाइपलाइन कर्ज, हंगामानुसार परतफेड.',
    },
    cta: { label: { en: 'Agriculture loan details', mr: 'शेती कर्ज माहिती' }, href: '#loan-agriculture' },
  },
  {
    art: 'trust',
    title: { en: 'Serving our members since 1995', mr: '1995 पासून सभासदांच्या सेवेत' },
    text: {
      en: 'A local co-operative society built on the trust of thousands of families.',
      mr: 'हजारो कुटुंबांच्या विश्वासावर उभी असलेली स्थानिक सहकारी संस्था.',
    },
    cta: { label: { en: 'About us', mr: 'आमच्याविषयी' }, href: '#about' },
    cta2: { label: { en: 'Find a branch', mr: 'शाखा शोधा' }, href: '#branches' },
  },
];
