import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ArchitecturalVision } from './components/ArchitecturalVision';
import { ResidencesSection } from './components/ResidencesSection';
import { AmenitiesSection } from './components/AmenitiesSection';
import { LocationSection } from './components/LocationSection';
import { LaunchContentHub } from './components/LaunchContentHub';
import { SeoEcosystemSection } from './components/SeoEcosystemSection';
import { FaqSection } from './components/FaqSection';
import { PrivateViewingSection } from './components/PrivateViewingSection';
import { InquiryModal } from './components/InquiryModal';
import { FloatingConcierge } from './components/FloatingConcierge';
import { Reveal } from './components/Reveal';

export function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState('Private Viewing Request');

  const handleOpenInquiry = (context: string) => {
    setModalContext(context);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#0E1619]">
      <Navbar onOpenInquiry={handleOpenInquiry} />
      <main>
        <Hero onOpenInquiry={handleOpenInquiry} />
        <Reveal><ArchitecturalVision /></Reveal>
        <Reveal><ResidencesSection onOpenInquiry={handleOpenInquiry} /></Reveal>
        <Reveal><AmenitiesSection /></Reveal>
        <Reveal><LocationSection /></Reveal>
        <Reveal><LaunchContentHub onOpenInquiry={handleOpenInquiry} /></Reveal>
        <Reveal><SeoEcosystemSection onOpenInquiry={handleOpenInquiry} /></Reveal>
        <Reveal><FaqSection /></Reveal>
        <Reveal><PrivateViewingSection /></Reveal>
      </main>
      <InquiryModal
        isOpen={modalOpen}
        context={modalContext}
        onClose={() => setModalOpen(false)}
      />
      <FloatingConcierge />
    </div>
  );
}

export default App;
