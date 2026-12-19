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
import { SiteFooter } from './components/SiteFooter';
import { Reveal } from './components/Reveal';
import { RouteLandingPage } from './components/RouteLandingPage';
import { findProgrammaticRoute } from './data/programmaticRoutes';

interface AppProps {
  initialSlug?: string;
}

export function App({ initialSlug = '' }: AppProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState('Private Viewing Request');
  const activeRoute = initialSlug ? findProgrammaticRoute(initialSlug) : undefined;

  const handleOpenInquiry = (context: string) => {
    setModalContext(context);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#0E1619]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#C5A059] focus:text-[#0E1619] focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>
      <Navbar onOpenInquiry={handleOpenInquiry} />
      <main id="main-content">
        {activeRoute ? (
          <>
            <Hero
              onOpenInquiry={handleOpenInquiry}
              eyebrow={activeRoute.h1Eyebrow}
              headline={activeRoute.h1Headline}
              accent={activeRoute.h1Accent}
              summary={activeRoute.focusSummary}
            />
            <RouteLandingPage route={activeRoute} onOpenInquiry={handleOpenInquiry} />
            <Reveal><PrivateViewingSection /></Reveal>
          </>
        ) : (
          <>
            <Hero onOpenInquiry={handleOpenInquiry} />
            <Reveal><ArchitecturalVision /></Reveal>
            <Reveal><ResidencesSection onOpenInquiry={handleOpenInquiry} /></Reveal>
            <Reveal><AmenitiesSection /></Reveal>
            <Reveal><LocationSection /></Reveal>
            <Reveal><LaunchContentHub onOpenInquiry={handleOpenInquiry} /></Reveal>
            <Reveal><SeoEcosystemSection onOpenInquiry={handleOpenInquiry} /></Reveal>
            <Reveal><FaqSection /></Reveal>
            <Reveal><PrivateViewingSection /></Reveal>
          </>
        )}
      </main>
      <SiteFooter />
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
