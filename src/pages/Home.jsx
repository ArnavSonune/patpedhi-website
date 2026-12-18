import HeroSlider from '../components/home/HeroSlider';
import QuickLinks from '../components/home/QuickLinks';
import DailyFeature from '../components/home/DailyFeature';
import LoanCategories from '../components/home/LoanCategories';
import WhyChooseUs from '../components/home/WhyChooseUs';
import SchemeCards from '../components/home/SchemeCards';
import GalleryTeaser from '../components/home/GalleryTeaser';
import ContactBlock from '../components/home/ContactBlock';

// Home page sections in order (top bar, header, footer and floating buttons are in App.jsx)
export default function Home() {
  return (
    <>
      <HeroSlider />
      <QuickLinks />
      <DailyFeature />
      <LoanCategories />
      <WhyChooseUs />
      <SchemeCards kind="deposit" limit={4} />
      <GalleryTeaser />
      <ContactBlock />
    </>
  );
}
