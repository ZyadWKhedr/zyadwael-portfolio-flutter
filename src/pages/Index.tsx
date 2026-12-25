import React from 'react';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import SelectedWork from '@/components/sections/SelectedWork';
import { TeamWorkSection } from '@/components/sections/TeamWorkSection';
import TryMyAppsSection from '@/components/sections/TryMyAppsSection';
import AboutSection from '@/components/sections/AboutSection';
import SkillsSection from '@/components/sections/SkillsSection';
import { OpenSourceBlock } from '@/components/sections/OpenSourceBlock';
import WritingSection from '@/components/sections/WritingSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ContactSection from '@/components/sections/ContactSection';
import AiAssistant from '@/components/AiAssistant';

const Index: React.FC = () => {
  return (
    <div className="min-h-screen bg-canvas text-ink relative selection:bg-accent selection:text-accent-fg">
      <Navigation />

      <main id="main-content" tabIndex={-1} className="outline-none">
        {/* 1. Hero — Introduction */}
        <HeroSection />
        {/* 2. Featured Projects */}
        <SelectedWork />
        {/* 3. Client Work */}
        <TeamWorkSection />
        {/* 4. Interactive App Showcase */}
        <TryMyAppsSection />
        {/* 5. About Me & Experience */}
        <AboutSection />
        {/* 6. Technical Skills */}
        <SkillsSection />
        {/* 7. Open Source */}
        <OpenSourceBlock />
        {/* 8. Technical Writing */}
        <WritingSection />
        {/* 9. Services */}
        <ServicesSection />
        {/* 10. Contact */}
        <ContactSection />
      </main>

      <Footer />
      <AiAssistant />
    </div>
  );
};

export default Index;
