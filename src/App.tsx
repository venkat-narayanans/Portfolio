import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hero } from './components/hero/Hero';
import { AboutSection } from './components/sections/AboutSection';
import { BentoSkills } from './components/sections/BentoSkills';
import { ProjectsShowcase } from './components/sections/ProjectsShowcase';
import { TimelineSection } from './components/sections/TimelineSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { ContactSection } from './components/sections/ContactSection';
import { JourneyPage } from './components/sections/JourneyPage';
import { BeyondCodePage } from './components/sections/BeyondCodePage';
import GradientMenu from './components/ui/gradient-menu';
import type { PageId } from './components/ui/gradient-menu';

export const App: React.FC = () => {
  const [activePage, setActivePage] = useState<PageId>('home');

  // Scroll to top of window whenever active page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage]);

  // Page view renderer switcher
  const renderActivePage = () => {
    switch (activePage) {
      case 'home':
        return <Hero onNavigate={setActivePage} />;
      case 'about':
        return <AboutSection onNavigate={setActivePage} />;
      case 'journey':
        return <JourneyPage onNavigate={setActivePage} />;
      case 'beyond-code':
        return <BeyondCodePage onNavigate={setActivePage} />;
      case 'skills':
        return (
          <div className="pt-8 pb-24">
            <BentoSkills />
          </div>
        );
      case 'projects':
        return (
          <div className="pt-8 pb-24">
            <ProjectsShowcase />
          </div>
        );
      case 'experience':
        return (
          <div className="pt-8 pb-24">
            <TimelineSection />
          </div>
        );
      case 'achievements':
        return (
          <div className="pt-8 pb-24">
            <AchievementsSection />
          </div>
        );
      case 'contact':
        return (
          <div className="pt-8 pb-24">
            <ContactSection />
          </div>
        );
      default:
        return <Hero onNavigate={setActivePage} />;
    }
  };

  return (
    <div className="relative min-h-screen bg-[#02040a] text-slate-100 selection:bg-sky-500/30 selection:text-sky-200 flex flex-col justify-between overflow-x-clip">
      {/* Main Dynamic Page Container */}
      <main className="relative z-10 flex-1 flex flex-col justify-center w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 12, scale: 0.995 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.995 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            {renderActivePage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Gradient Bottom Dock Bar (Primary Navigation across all pages except immersive Journey) */}
      {activePage !== 'journey' && (
        <GradientMenu isDock activePage={activePage} onSelectPage={setActivePage} />
      )}
    </div>
  );
};

export default App;
