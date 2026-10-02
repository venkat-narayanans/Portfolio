import React from 'react';
import { motion, MotionValue } from 'framer-motion';

// The PNG carries a few stray opaque fragments floating in its transparent sky (rows < 950 of 1536),
// which showed up as grey smudges over the mountain. The real snow starts at row 965 at its highest,
// so masking out everything above ~60% of the image height removes them without touching the snow.
const SKY_MASK =
  '[mask-image:linear-gradient(to_bottom,transparent_60%,black_62.5%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_60%,black_62.5%)]';

interface ForegroundLayerProps {
  translateY: MotionValue<number>;
  scale: MotionValue<number>;
}

export const ForegroundLayer: React.FC<ForegroundLayerProps> = ({ translateY, scale }) => {
  return (
    // Outer: one-time entrance. Inner: scroll-driven camera motion.
    <motion.div
      initial={{ opacity: 0, filter: 'blur(6px)', y: 15 }}
      animate={{ opacity: 1, filter: 'blur(0px)', y: 0, transitionEnd: { filter: 'none' } }}
      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className="absolute inset-0 z-40 pointer-events-none"
    >
      {/* Same origin as the person (the feet line) so the ground they stand on stays locked to them */}
      <motion.div
        style={{ y: translateY, scale }}
        className="relative w-full h-full origin-[50%_73.5%] will-change-transform"
      >
        {/* Backing plate: the PNG has small cut-out holes in the snow that let the mountain show
            through. A slightly lowered, softened copy behind it fills them with neighbouring snow
            while its own top edge stays hidden below the sharp horizon. */}
        <img
          src="/foregrounf-clean.png"
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full object-cover object-bottom scale-105 translate-y-[1.5vh] blur-[2px] select-none ${SKY_MASK}`}
          loading="eager"
        />
        <img
          src="/foregrounf-clean.png"
          alt="Snowy Foreground"
          className={`relative w-full h-full object-cover object-bottom scale-105 select-none ${SKY_MASK}`}
          loading="eager"
        />
        {/* Bottom dark fade travels with the ground, so as the snowfield rises its edge dissolves
            into darkness; the solid block below keeps the lifted layer from exposing a gap */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#02040a] via-[#02040a]/80 to-transparent" />
        <div className="absolute left-0 right-0 top-full h-[60vh] -mt-px bg-[#02040a]" />
      </motion.div>
    </motion.div>
  );
};

export default ForegroundLayer;
