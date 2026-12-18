import HeroSlider from '../components/home/HeroSlider';
import QuickLinks from '../components/home/QuickLinks';
import SchemeCards from '../components/home/SchemeCards';
import GalleryTeaser from '../components/home/GalleryTeaser';
import ContactBlock from '../components/home/ContactBlock';

// Home page sections in order (top bar, header, footer and floating buttons are in App.jsx)
export default function Home() {
  return (
    <>
      <HeroSlider />
      <QuickLinks />
      <SchemeCards kind="deposit" limit={6} />
      <SchemeCards kind="loan" limit={6} />
      <GalleryTeaser />
      <ContactBlock />
    </>
  );
}
