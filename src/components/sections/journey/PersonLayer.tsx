import React from 'react';
import { motion, MotionValue } from 'framer-motion';

interface PersonLayerProps {
  translateY: MotionValue<number>;
  scale: MotionValue<number>;
}

export const PersonLayer: React.FC<PersonLayerProps> = ({ translateY, scale }) => {
  return (
    // Outer: one-time entrance. Inner: scroll-driven camera motion.
    <motion.div
      initial={{ opacity: 0, filter: 'blur(8px)', y: 20 }}
      animate={{ opacity: 1, filter: 'blur(0px)', y: 0, transitionEnd: { filter: 'none' } }}
      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
      className="absolute inset-0 z-30 pointer-events-none overflow-hidden"
    >
      {/* Scales around the feet (the ground-contact line) so camera zoom never lifts or buries them */}
      <motion.div
        style={{ y: translateY, scale }}
        className="w-full h-full origin-[50%_73.5%] will-change-transform"
      >
        {/* -7.3vh lifts the boots (row 640 of 672) onto the foreground's snow edge (~73% of viewport
            height). Both images fill by height at desktop aspect ratios, so the fit holds across 1280–1920. */}
        <img
          src="/person-behind-clean.png"
          alt="Person standing before mountain"
          className="w-full h-full object-cover object-center scale-[0.38] -translate-y-[7.3vh] origin-[50%_72%] select-none drop-shadow-2xl"
          loading="eager"
        />
      </motion.div>
    </motion.div>
  );
};

export default PersonLayer;
