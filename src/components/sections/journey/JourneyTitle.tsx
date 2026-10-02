import React from 'react';
import { motion, MotionValue } from 'framer-motion';

interface JourneyTitleProps {
  translateY: MotionValue<number>;
  opacity: MotionValue<number>;
}

export const JourneyTitle: React.FC<JourneyTitleProps> = ({ translateY, opacity }) => {
  return (
    // Outer: one-time entrance. Inner: scroll-driven camera motion.
    <motion.div
      initial={{ opacity: 0, filter: 'blur(16px)', y: 30 }}
      animate={{ opacity: 1, filter: 'blur(0px)', y: 0, transitionEnd: { filter: 'none' } }}
      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
      className="absolute inset-0 z-20 pointer-events-none"
    >
      <motion.div
        style={{ y: translateY, opacity }}
        className="w-full h-full flex items-center justify-center pb-24 sm:pb-36 lg:pb-44 will-change-transform"
      >
        <h1 className="text-[80px] sm:text-[115px] md:text-[145px] lg:text-[180px] xl:text-[210px] font-black tracking-[0.22em] text-white/95 drop-shadow-[0_25px_60px_rgba(0,0,0,0.9)] uppercase select-none font-sans leading-none pl-[0.22em]">
          JOURNEY
        </h1>
      </motion.div>
    </motion.div>
  );
};

export default JourneyTitle;
