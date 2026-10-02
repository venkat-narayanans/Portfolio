import React, { useRef } from 'react';
import { motion, transform, useScroll, useTransform } from 'framer-motion';

export const JourneyStory: React.FC = () => {
  const openingRef = useRef<HTMLDivElement>(null);

  // Opening statement emerges as the pinned landscape recedes behind it
  const { scrollYProgress: openingProgress } = useScroll({
    target: openingRef,
    offset: ['start end', 'start 0.5'],
  });
  const openingOpacity = useTransform(openingProgress, (p) => transform(p, [0.15, 1], [0, 1]));
  const openingY = useTransform(openingProgress, [0, 1], [60, 0]);
  const openingBlur = useTransform(openingProgress, [0.15, 0.9], ['blur(10px)', 'blur(0px)']);

  return (
    // Negative top margin overlaps the tail of the pinned hero so the story rises out of the scene
    <div className="relative z-20 -mt-[50vh] w-full text-slate-100 px-6 sm:px-12 lg:px-16 pt-12 pb-48">
      <div className="max-w-4xl mx-auto space-y-32 sm:space-y-40 lg:space-y-48">
        
        {/* OPENING STATEMENT */}
        <motion.div
          ref={openingRef}
          style={{ opacity: openingOpacity, y: openingY, filter: openingBlur }}
          className="space-y-4"
        >
          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[84px] font-black uppercase tracking-tight text-white leading-[1.05]">
            I DIDN'T START WITH A PLAN.
          </h2>
          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[84px] font-black uppercase tracking-tight text-slate-400 leading-[1.05]">
            I STARTED WITH CURIOSITY.
          </h2>
        </motion.div>

        {/* SECTION 1 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8 text-xl sm:text-2xl lg:text-[22px] leading-relaxed text-slate-300 font-normal max-w-3xl"
        >
          <p>
            At first, I was simply trying to understand how things worked.
          </p>
          <div className="space-y-3 text-slate-300">
            <p>A few lines of code became small experiments.</p>
            <p>Those experiments became projects.</p>
          </div>
          <p className="text-slate-200 pt-2 font-medium">
            And somewhere between building, breaking, debugging, and starting again, I realized that creating things was how I learned best.
          </p>
        </motion.div>

        {/* SECTION 2 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8 text-xl sm:text-2xl lg:text-[22px] leading-relaxed text-slate-300 font-normal max-w-3xl"
        >
          <p className="text-slate-100 font-semibold text-2xl sm:text-3xl tracking-tight">
            Technology kept opening new doors.
          </p>
          <p>
            From software and web development, I found myself drawn deeper into AI, machine learning, computer vision, and automation — not just because they were interesting, but because they made it possible to turn ideas into systems that could actually see, understand, and act.
          </p>
        </motion.div>

        {/* SECTION 3 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-10 max-w-3xl"
        >
          <p className="text-xl sm:text-2xl lg:text-[22px] leading-relaxed text-slate-300">
            The more I built, the more my questions changed.
          </p>

          <div className="space-y-4 pt-2">
            <p className="text-slate-400 text-lg sm:text-xl font-mono uppercase tracking-wider">
              I stopped asking only:
            </p>
            <blockquote className="pl-6 border-l-2 border-slate-700 text-2xl sm:text-3xl text-slate-400 font-light">
              “How do I build this?”
            </blockquote>
          </div>

          <div className="space-y-4 pt-4">
            <p className="text-slate-400 text-lg sm:text-xl font-mono uppercase tracking-wider">
              I started asking:
            </p>
            <blockquote className="pl-6 border-l-4 border-sky-400 text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
              “What else could this become?”
            </blockquote>
          </div>
        </motion.div>

        {/* SECTION 4 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-xl sm:text-2xl lg:text-[22px] leading-relaxed text-slate-300 font-normal max-w-3xl"
        >
          <p>
            That curiosity took me from projects into hackathons, from experiments into intelligent systems, and eventually toward research — exploring areas like Agentic AI, multi-agent systems, automation, and intelligent decision-making.
          </p>
        </motion.div>

        {/* SECTION 5 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8 max-w-3xl"
        >
          <p className="text-xl sm:text-2xl lg:text-[22px] text-slate-300">
            There were plenty of things that didn't work.
          </p>

          <div className="space-y-3 pl-6 border-l-2 border-slate-800 text-lg sm:text-xl text-slate-400">
            <p>Some ideas were abandoned.</p>
            <p>Some projects broke.</p>
            <p>Some problems took far longer than expected.</p>
          </div>

          <p className="text-xl sm:text-2xl lg:text-[22px] leading-relaxed text-slate-100 font-medium pt-2">
            But every failure left something behind — a better question, a new skill, or a different way of thinking.
          </p>
        </motion.div>

        {/* CLOSING */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-10 pt-16 border-t border-slate-800/80"
        >
          <h3 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase text-white tracking-tight leading-[1.08]">
            I'M STILL FIGURING OUT WHERE ALL OF THIS LEADS.
          </h3>

          <div className="space-y-4 text-xl sm:text-2xl lg:text-3xl text-slate-300 font-light max-w-3xl">
            <p>And that's what makes the journey exciting.</p>
            <p>I'm not trying to follow a perfectly defined path.</p>
            <p className="text-3xl sm:text-5xl text-white font-bold tracking-tight pt-4">
              I'm building my way through it.
            </p>
          </div>
        </motion.div>

        {/* FINAL MOTTO */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="pt-24 pb-16 text-center border-t border-slate-800/50"
        >
          <p className="text-sm sm:text-base md:text-lg font-mono tracking-[0.3em] uppercase text-slate-400 font-medium">
            STILL CURIOUS. &nbsp;&bull;&nbsp; STILL BUILDING. &nbsp;&bull;&nbsp; STILL EXPLORING.
          </p>
        </motion.div>

      </div>
    </div>
  );
};

export default JourneyStory;
