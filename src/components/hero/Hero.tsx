import React from 'react';
import { motion } from 'framer-motion';
import GhostFibers from '../ui/GhostFibers';
import ProfileCard from '../ui/ProfileCard';
import { ArrowRight } from 'lucide-react';
import type { PageId } from '../ui/MacOSDock';

// 💡 USER PHOTO CONFIGURATION: Replace this URL or local image path when ready!
export const MY_PHOTO_URL = '/portfolio-img-png-clean.png';

interface HeroProps {
  onNavigate?: (page: PageId) => void;
}

const SKILL_BADGES = [
  { label: 'Hackathon Winner', accent: 'sky' },
  { label: 'AI/ML Engineer', accent: 'neutral' },
  { label: 'Builder', accent: 'neutral' },
  { label: 'Agentic AI', accent: 'indigo' },
  { label: 'Intelligent Automation', accent: 'neutral' },
  { label: 'Researcher', accent: 'neutral' },
  { label: 'Turning Ideas Into Systems', accent: 'cyan' },
  { label: 'Always Exploring What’s Next', accent: 'violet' },
];

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section className="relative w-full h-screen max-h-screen overflow-hidden flex items-center justify-center bg-[#02040a] px-4 sm:px-8 lg:px-16 py-6 select-text">
      {/* React Bits GhostFibers Shader Background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-90">
        <GhostFibers
          lineColor="#140E35"
          glowColor="#3437A0"
          speed={0.2}
          scale={2}
          rotation={0}
          rotationSpeed={0.25}
          layers={4}
          waveAmplitude={0.015}
          waveFrequency={3}
          waveSpeed={-0.45}
          layerSpeed={-0.08}
          twist={0.1}
          twistFrequency={5}
          twistSpeed={0.2}
          lineFrequency={5}
          lineSpacing={2}
          lineSharpness={2.5}
          glowFalloff={4}
          glowIntensity={0.5}
          brightness={1.5}
          blueBoost={0.99}
          vignette={0.71}
          grain={0.05}
          dpr={1}
        />
      </div>

      {/* Radial Vignette Overlay */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_25%,#02040a_95%)] opacity-85" />

      {/* Main Grid Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
        
        {/* LEFT COLUMN: Clean, Minimal Personal Bio */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-5 text-left pr-0 lg:pr-4">
          
          {/* Main Title Name */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-100 font-['Outfit'] uppercase leading-[1.05]">
              VENKAT <br />
              <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-indigo-300 bg-clip-text text-transparent">
                NARAYANAN
              </span>
            </h1>
          </motion.div>

          {/* Description Paragraph 1 */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg lg:text-xl text-slate-100 font-medium leading-relaxed font-['Plus_Jakarta_Sans']"
          >
            I engineer AI systems, intelligent applications, and experimental technologies that turn ambitious ideas into working realities.
          </motion.p>

          {/* Description Paragraph 2 */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-sm sm:text-base text-slate-300/90 font-normal leading-relaxed font-['Plus_Jakarta_Sans']"
          >
            From Agentic AI and Machine Learning to Computer Vision, Automation, and Emerging Technologies, I explore the space where engineering meets imagination.
          </motion.p>

          {/* Clean Separate Badge Boxes */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-2 pt-1 font-['Plus_Jakarta_Sans']"
          >
            {SKILL_BADGES.map((badge, idx) => {
              let colorStyles = 'bg-slate-900/80 border-slate-800 text-slate-200 hover:border-slate-700';
              if (badge.accent === 'sky') {
                colorStyles = 'bg-sky-500/10 border-sky-500/30 text-sky-300';
              } else if (badge.accent === 'indigo') {
                colorStyles = 'bg-indigo-500/10 border-indigo-500/30 text-indigo-300';
              } else if (badge.accent === 'cyan') {
                colorStyles = 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300';
              } else if (badge.accent === 'violet') {
                colorStyles = 'bg-violet-500/10 border-violet-500/30 text-violet-300';
              }

              return (
                <span
                  key={idx}
                  className={`px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-medium backdrop-blur-md transition-colors ${colorStyles}`}
                >
                  {badge.label}
                </span>
              );
            })}
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex items-center gap-3 pt-2"
          >
            <button
              onClick={() => onNavigate?.('projects')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-2.5 text-xs font-semibold text-slate-950 shadow-lg shadow-sky-500/20 hover:opacity-95 transition-all cursor-pointer"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <button
              onClick={() => onNavigate?.('contact')}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900/80 border border-slate-800 px-5 py-2.5 text-xs font-medium text-slate-200 hover:bg-slate-800 hover:border-sky-500/30 transition-all cursor-pointer backdrop-blur-md"
            >
              Get In Touch
            </button>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: ProfileCard with Glassmorphism */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <ProfileCard
            avatarUrl={MY_PHOTO_URL}
            name=""
            title="AI & ML Engineer"
            handle="venkat"
            status="Online"
            contactText="Contact Me"
            showUserInfo={true}
            enableTilt={true}
            enableMobileTilt={false}
            behindGlowEnabled={true}
            behindGlowColor="rgba(56, 189, 248, 0.25)"
            innerGradient="linear-gradient(135deg, rgba(255, 255, 255, 0.14) 0%, rgba(56, 189, 248, 0.1) 45%, rgba(139, 92, 246, 0.08) 100%)"
            onContactClick={() => onNavigate?.('contact')}
          />
        </motion.div>

      </div>
    </section>
  );
};

