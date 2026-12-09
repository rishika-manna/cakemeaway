import { useCallback, useState } from 'react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StoryAndCollection } from './components/StoryAndCollection';
import { BentoAndCustomProcess } from './components/BentoAndCustomProcess';
import { GalleryAndValues } from './components/GalleryAndValues';
import { OrderingEnquiryAndFaq } from './components/OrderingEnquiryAndFaq';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#FFF8EE] text-[#3D2822]">
      <Preloader onComplete={handleIntroComplete} />
      <Navbar />
      <main>
        <HeroSection introDone={introDone} />
        <StoryAndCollection />
        <BentoAndCustomProcess />
        <GalleryAndValues />
        <OrderingEnquiryAndFaq />
        <FinalCtaAndFooter />
      </main>
      <FloatingWhatsApp />
    </div>
  );
}
