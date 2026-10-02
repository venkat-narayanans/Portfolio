import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { JourneyHero } from './journey/JourneyHero';
import { JourneyStory } from './journey/JourneyStory';
import type { PageId } from '../ui/MacOSDock';

interface JourneyPageProps {
  onNavigate?: (page: PageId) => void;
}

export const JourneyPage: React.FC<JourneyPageProps> = ({ onNavigate }) => {
  return (
    <section className="relative w-full min-h-screen bg-[#02040a] text-slate-100 flex flex-col justify-start selection:bg-sky-500/30 selection:text-sky-200">
      
      {/* Top Navigation Bar */}
      <div className="fixed top-6 left-6 z-50 pointer-events-none">
        <button
          onClick={() => onNavigate?.('home')}
          className="group pointer-events-auto flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 text-slate-300 hover:text-white hover:border-slate-700 backdrop-blur-md transition-all duration-200 shadow-2xl cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform text-slate-400 group-hover:text-white" />
          <span className="text-xs sm:text-sm font-semibold tracking-wide">Back</span>
        </button>
      </div>

      {/* Cinematic Hero Parallax */}
      <JourneyHero />

      {/* Journey Story Content */}
      <JourneyStory />

    </section>
  );
};

export default JourneyPage;
