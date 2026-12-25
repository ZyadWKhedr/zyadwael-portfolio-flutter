import React from 'react';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import TryMyAppsSection from '@/components/sections/TryMyAppsSection';
import AboutSection from '@/components/sections/AboutSection';
import SkillsSection from '@/components/sections/SkillsSection';
import SelectedWork from '@/components/sections/SelectedWork';
import ServicesSection from '@/components/sections/ServicesSection';
import WritingSection from '@/components/sections/WritingSection';
import ContactSection from '@/components/sections/ContactSection';
import AiAssistant from '@/components/AiAssistant';

const Index: React.FC = () => {
  return (
    <div className="min-h-screen bg-canvas text-ink relative selection:bg-accent selection:text-accent-fg">
      <Navigation />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection />
        <TryMyAppsSection />
        <AboutSection />
        <SkillsSection />
        <SelectedWork />
        <ServicesSection />
        <WritingSection />
        <ContactSection />
      </main>

      <Footer />
      <AiAssistant />
    </div>
  );
};

export default Index;
