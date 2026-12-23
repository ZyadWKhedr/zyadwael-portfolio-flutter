import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Navigation from '@/components/layout/Navigation';
import ClosingBanner from '@/components/layout/ClosingBanner';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import SelectedWork from '@/components/sections/SelectedWork';
import TryMyAppsSection from '@/components/sections/TryMyAppsSection';
import ThingsIveBuilt from '@/components/sections/ThingsIveBuilt';
import WritingSection from '@/components/sections/WritingSection';
import AboutSection from '@/components/sections/AboutSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ContactSection from '@/components/sections/ContactSection';
import AiAssistant from '@/components/AiAssistant';

const MOTION_STORAGE_KEY = 'portfolio_pause_motion';

const Index: React.FC = () => {
  const [motionPaused, setMotionPaused] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(MOTION_STORAGE_KEY) === '1') {
        setMotionPaused(true);
      }
    } catch {
      // Ignore storage read error
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('motion-paused', motionPaused);
    try {
      localStorage.setItem(MOTION_STORAGE_KEY, motionPaused ? '1' : '0');
    } catch {
      // Ignore storage write error
    }
  }, [motionPaused]);

  return (
    <MotionConfig reducedMotion={motionPaused ? 'always' : 'user'}>
      <div className="min-h-screen bg-canvas text-ink transition-colors duration-200 relative selection:bg-accent selection:text-accent-fg">
        <Navigation />

        <main id="main-content" tabIndex={-1} className="outline-none">
          <HeroSection />
          <SelectedWork />
          <TryMyAppsSection />
          <ThingsIveBuilt />
          <WritingSection />
          <AboutSection />
          <SkillsSection />
          <ServicesSection />
          <ContactSection />
          <ClosingBanner
            motionPaused={motionPaused}
            onToggleMotion={() => setMotionPaused((prev) => !prev)}
          />
        </main>

        <Footer />
        <AiAssistant />
      </div>
    </MotionConfig>
  );
};

export default Index;
