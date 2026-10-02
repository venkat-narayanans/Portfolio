import React from 'react';
import { motion, MotionValue } from 'framer-motion';

interface MountainLayerProps {
  translateY: MotionValue<number>;
  scale: MotionValue<number>;
}

export const MountainLayer: React.FC<MountainLayerProps> = ({ translateY, scale }) => {
  return (
    // Outer: one-time entrance. Inner: scroll-driven camera motion.
    <motion.div
      initial={{ opacity: 0, filter: 'blur(8px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      className="absolute inset-0 z-10 pointer-events-none overflow-hidden"
    >
      <motion.div
        style={{ y: translateY, scale }}
        className="w-full h-full origin-[50%_40%] will-change-transform"
      >
        <img
          src="/Mountain-clean.png"
          alt="Snowy Mountain"
          className="w-full h-full object-cover object-center scale-105 select-none"
          loading="eager"
        />
      </motion.div>
    </motion.div>
  );
};

export default MountainLayer;
