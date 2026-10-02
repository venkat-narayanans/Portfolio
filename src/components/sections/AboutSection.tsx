import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BlurText } from '../ui/BlurText';
import { TextType } from '../ui/TextType';
import { FoldText } from '../ui/FoldText';
import { Prism } from '../ui/Prism';
import { DitherVeil } from '../ui/DitherVeil';
import BorderGlow from '../ui/BorderGlow';
import type { PageId } from '../ui/MacOSDock';
import { Compass, Sparkles, ArrowUpRight, X, Briefcase, GraduationCap, Award, Cpu, Lightbulb, Rocket, HeartHandshake } from 'lucide-react';

interface AboutSectionProps {
  onNavigate?: (page: PageId) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigate }) => {
  // Step 1: BlurText
  // Step 2: TextType (starts ONLY after BlurText completes)
  // Step 3: FoldText (starts ONLY after TextType completes)
  const [step, setStep] = useState<number>(1);
  const [activeModal, setActiveModal] = useState<'journey' | 'beyond-code' | null>(null);

  const handleBlurTextComplete = useCallback(() => {
    setStep((prev) => (prev < 2 ? 2 : prev));
  }, []);

  const handleTextTypeComplete = useCallback(() => {
    setStep((prev) => (prev < 3 ? 3 : prev));
  }, []);

  return (
    <section id="about" className="relative w-full min-h-[calc(100vh-80px)] overflow-hidden bg-[#02040a] text-slate-100 flex flex-col justify-center py-10 px-4 sm:px-8 lg:px-14">
      {/* Official React Bits Prism Background Component - Placed behind the left side */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-start overflow-hidden opacity-90">
        <div style={{ width: '100%', height: '650px', position: 'relative' }}>
          <Prism
            animationType="3drotate"
            timeScale={0.7}
            height={2.7}
            baseWidth={2.7}
            scale={3.6}
            hueShift={0}
            colorFrequency={1.6}
            noise={0.05}
            glow={1}
          />
        </div>
      </div>

      {/* Subtle ambient background glow */}
      <div className="pointer-events-none absolute left-10 top-1/4 z-0 h-[450px] w-[450px] rounded-full bg-sky-600/10 blur-[140px]" />
      <div className="pointer-events-none absolute right-1/4 bottom-1/4 z-0 h-[450px] w-[450px] rounded-full bg-violet-600/10 blur-[140px]" />

      {/* Main Grid Container (2 Columns on Large Screens) */}
      <div className="relative z-10 mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

        {/* LEFT COLUMN: Text Content Layer + Interactive Buttons */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6 sm:space-y-7 pr-0 lg:pr-4">

          {/* Step 1: Heading BlurText */}
          <div className="w-full">
            <BlurText
              text="I’M DRAWN TO THE QUESTIONS THAT DON’T HAVE EASY ANSWERS."
              delay={35}
              animateBy="words"
              direction="top"
              onAnimationComplete={handleBlurTextComplete}
              className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] xl:text-[36px] font-extrabold uppercase leading-[1.15] tracking-tight text-white drop-shadow-md text-justify"
            />
          </div>

          {/* Step 2: TextType (Appears ONLY after BlurText completes) */}
          <div className="w-full min-h-[80px]">
            {step >= 2 && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                <TextType
                  text="I'm an AI/ML engineer and builder exploring intelligent systems, automation, and emerging technology. I learn by building, breaking, and trying again — always looking for the next interesting problem to solve."
                  typingSpeed={14}
                  pauseDuration={100000}
                  showCursor={true}
                  cursorCharacter="|"
                  loop={false}
                  onAnimationComplete={handleTextTypeComplete}
                  className="text-sm sm:text-base md:text-lg lg:text-[18px] text-slate-300 leading-relaxed font-normal text-justify max-w-3xl"
                />
              </motion.div>
            )}
          </div>

          {/* Step 3: FoldText (Appears ONLY after TextType completes typing) */}
          <div className="w-full min-h-[60px] pt-1">
            {step >= 3 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <FoldText
                  text="I don't have the whole map yet. And that's exactly what makes the journey interesting."
                  splitBy="char"
                  hinge="top"
                  trigger="auto"
                  duration={0.55}
                  stagger={0.03}
                  ease="power3.out"
                  perspective={700}
                  creaseShading={0.5}
                  fontSize="clamp(20px, 2.2vw, 30px)"
                  fontWeight={800}
                  color="#f7f2e8"
                  className="leading-snug tracking-tight"
                />
              </motion.div>
            )}
          </div>

          {/* Action Buttons: Journey & Beyond Code with BorderGlow */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 sm:gap-5 pt-2"
          >
            {/* 1st Button: Journey */}
            <BorderGlow
              edgeSensitivity={35}
              glowColor="200 90 75"
              backgroundColor="#090d16"
              borderRadius={18}
              glowRadius={30}
              glowIntensity={1.2}
              coneSpread={28}
              animated={true}
              colors={['#38bdf8', '#818cf8', '#c084fc']}
              fillOpacity={0.6}
              className="group cursor-pointer transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
              onClick={() => {
                if (onNavigate) {
                  onNavigate('journey');
                } else {
                  setActiveModal('journey');
                }
              }}
            >
              <div className="flex items-center gap-3 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-100 select-none">
                <Compass className="w-5 h-5 text-sky-400 group-hover:rotate-45 transition-transform duration-300" />
                <span>Journey</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-sky-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </BorderGlow>

            {/* 2nd Button: Beyond Code */}
            <BorderGlow
              edgeSensitivity={35}
              glowColor="320 90 75"
              backgroundColor="#090d16"
              borderRadius={18}
              glowRadius={30}
              glowIntensity={1.2}
              coneSpread={28}
              animated={true}
              colors={['#f472b6', '#c084fc', '#fb923c']}
              fillOpacity={0.6}
              className="group cursor-pointer transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
              onClick={() => onNavigate?.('beyond-code')}
            >
              <div className="flex items-center gap-3 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-100 select-none">
                <Sparkles className="w-5 h-5 text-pink-400 group-hover:scale-110 transition-transform duration-300" />
                <span>Beyond Code</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-pink-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </BorderGlow>
          </motion.div>

        </div>

        {/* RIGHT COLUMN: DitherVeil Component aligned to screen */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end items-center w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full max-w-[540px] h-[400px] sm:h-[500px] lg:h-[580px] relative rounded-2xl overflow-hidden border border-slate-800/80 bg-slate-950/50 shadow-2xl shadow-violet-950/20 backdrop-blur-sm"
          >
            <DitherVeil
              src="https://images.unsplash.com/photo-1737071371043-761e02b1ef95?q=80&w=1400&auto=format&fit=crop"
              pattern="floyd"
              pixelSize={2}
              inkColor="#120f17"
              paperColor="#f4f1ea"
              revealRadius={200}
              softness={0.6}
              linger={1}
            />
          </motion.div>
        </div>

      </div>

      {/* Interactive Modals */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/95 p-6 sm:p-8 text-slate-100 shadow-2xl shadow-sky-950/40"
            >
              {/* Modal Close Button */}
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {activeModal === 'journey' ? (
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500/10 border border-sky-500/30 text-sky-400">
                      <Compass className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">The Journey So Far</h3>
                      <p className="text-xs font-mono text-sky-400">EXPLORATION & EVOLUTION</p>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    From initial curious lines of code to engineering multi-agent LLM systems and enterprise infrastructure, my path is driven by continuous learning and pushing technical boundaries.
                  </p>

                  <div className="space-y-3.5 mb-6">
                    <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-950/50 border border-slate-800">
                      <GraduationCap className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-semibold text-slate-200">Foundational Computer Science</div>
                        <div className="text-xs text-slate-400">Deep grounding in algorithms, systems architecture, data structures, and machine learning fundamentals.</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-950/50 border border-slate-800">
                      <Cpu className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-semibold text-slate-200">AI & Intelligent Automation</div>
                        <div className="text-xs text-slate-400">Building agentic workflows, autonomous code execution pipelines, and computer vision models.</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-950/50 border border-slate-800">
                      <Briefcase className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-semibold text-slate-200">Enterprise Scale Engineering</div>
                        <div className="text-xs text-slate-400">Delivering production-grade applications, security research insights, and scalable software solutions.</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-2 border-t border-slate-800">
                    <button
                      onClick={() => {
                        setActiveModal(null);
                        onNavigate?.('experience');
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-xs font-semibold text-slate-950 hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      <span>Explore Full Experience</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pink-500/10 border border-pink-500/30 text-pink-400">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">Beyond Code</h3>
                      <p className="text-xs font-mono text-pink-400">PHILOSOPHY, MINDSET & EXPLORATION</p>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    Great engineering goes beyond writing clean syntax — it's about curiosity, design aesthetics, rapid iteration, and solving meaningful human challenges.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    <div className="p-3.5 rounded-xl bg-slate-950/50 border border-slate-800">
                      <Lightbulb className="w-5 h-5 text-amber-400 mb-1.5" />
                      <div className="text-sm font-semibold text-slate-200">Curiosity First</div>
                      <div className="text-xs text-slate-400 mt-1">Drawn to unsolved problems, edge cases, and emerging technologies.</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-950/50 border border-slate-800">
                      <Award className="w-5 h-5 text-pink-400 mb-1.5" />
                      <div className="text-sm font-semibold text-slate-200">Hackathon Spirit</div>
                      <div className="text-xs text-slate-400 mt-1">Transforming abstract concepts into working prototypes in hours.</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-950/50 border border-slate-800">
                      <Rocket className="w-5 h-5 text-violet-400 mb-1.5" />
                      <div className="text-sm font-semibold text-slate-200">Agentic Frontier</div>
                      <div className="text-xs text-slate-400 mt-1">Pioneering AI systems that think, tool-call, and execute autonomously.</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-950/50 border border-slate-800">
                      <HeartHandshake className="w-5 h-5 text-cyan-400 mb-1.5" />
                      <div className="text-sm font-semibold text-slate-200">User Impact</div>
                      <div className="text-xs text-slate-400 mt-1">Combining visual elegance with robust system design.</div>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-2 border-t border-slate-800">
                    <button
                      onClick={() => {
                        setActiveModal(null);
                        onNavigate?.('skills');
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-violet-600 text-xs font-semibold text-white hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      <span>Explore Skills & Tech</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default AboutSection;


