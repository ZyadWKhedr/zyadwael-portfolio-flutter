import React from 'react';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import SelectedWork from '@/components/sections/SelectedWork';
import { TeamWorkSection } from '@/components/sections/TeamWorkSection';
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
        {/* 1. Hero + Interactive Mobile Preview */}
        <HeroSection />
        {/* 2. Featured Projects */}
        <SelectedWork />
        {/* 3. Client Projects */}
        <TeamWorkSection />
        {/* 4. About Me & Experience */}
        <AboutSection />
        {/* 5. Technical Skills */}
        <SkillsSection />
        {/* 6. Open Source */}
        <OpenSourceBlock />
        {/* 7. Technical Articles */}
        <WritingSection />
        {/* 8. Services & Development Process */}
        <ServicesSection />
        {/* 9. Contact */}
        <ContactSection />
      </main>

      <Footer />
      <AiAssistant />
    </div>
  );
};

export default Index;
