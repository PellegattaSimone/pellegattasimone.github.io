import React from 'react';
import { MotionConfig } from 'framer-motion';
import { SiteProvider } from './context/SiteContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { EuropeJourneyMap } from './components/EuropeJourneyMap';
import { TimelineAndAwards } from './components/TimelineAndAwards';
import { SkillsSection } from './components/SkillsSection';
import { BeyondCodeSection } from './components/BeyondCodeSection';
import { ContactFooter } from './components/ContactFooter';
import { TerminalModal } from './components/TerminalModal';
import { LocalGuideWidget } from './components/LocalGuideWidget';
import {
  ConfettiOverlay,
  CvPreviewModal,
  EasterEggModal,
  ToastStack,
} from './components/CvAndEggsModals';

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <SiteProvider>
        <div className="min-h-screen blueprint-bg text-[var(--fg)]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[var(--accent)] focus:text-white focus:font-semibold"
          >
            Skip to main content
          </a>

          <Navbar />

          <main id="main-content" tabIndex={-1}>
            <Hero />
            <ProjectsSection />
            <EuropeJourneyMap />
            <TimelineAndAwards />
            <SkillsSection />
            <BeyondCodeSection />
            <ContactFooter />
          </main>

          {/* Interactive Global Overlays */}
          <TerminalModal />
          <CvPreviewModal />
          <EasterEggModal />
          <LocalGuideWidget />
          <ConfettiOverlay />
          <ToastStack />
        </div>
      </SiteProvider>
    </MotionConfig>
  );
};

export default App;
