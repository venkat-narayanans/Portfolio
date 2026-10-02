import React, { useRef } from 'react';
import { motion, transform, useScroll, useTransform } from 'framer-motion';
import { MountainLayer } from './MountainLayer';
import { JourneyTitle } from './JourneyTitle';
import { PersonLayer } from './PersonLayer';
import { ForegroundLayer } from './ForegroundLayer';

// Scroll progress (0–1) across the pinned hero. The container is 240vh tall, so the
// scene stays pinned for 140vh of scrolling (~1260px at 1440×900). CAMERA marks the
// point (~900px) where the main depth move completes; the rest is the exit.
const CAMERA = 0.72;

// Function-form mapping keeps opacity on Framer's JS path. The keyframe form gets offloaded to a
// native ScrollTimeline, which stops applying once progress leaves 0–1 and snaps opacity back to 1.
const fade = (input: number[], output: number[]) => (p: number) => transform(p, input, output);

export const JourneyHero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Single scroll source for every layer in the hero
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Depth-ordered vertical travel: far layers move least.
  // The person stands on the foreground snow, so both share one ground motion. If the snow rose
  // faster than the person it would climb their legs and they'd appear to sink into it.
  // Mountain (far) < ground plane (person + snow) < JOURNEY (fastest, its own depth plane)
  const mountainY = useTransform(scrollYProgress, [0, CAMERA, 1], [0, -60, -95]);
  const groundY = useTransform(scrollYProgress, [0, CAMERA, 1], [0, -165, -255]);
  const journeyY = useTransform(scrollYProgress, [0, CAMERA, 1], [0, -220, -360]);

  // Camera pushing forward: nearer layers grow more than distant ones. Person and snow scale
  // around the same feet line, so their contact point never shifts.
  const mountainScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const personScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const foregroundScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  // Exit: title separates first, then the whole landscape recedes into darkness
  const journeyOpacity = useTransform(scrollYProgress, fade([0.5, 0.88], [1, 0]));
  const sceneOpacity = useTransform(scrollYProgress, fade([0.6, 1], [1, 0]));
  const indicatorOpacity = useTransform(scrollYProgress, fade([0, 0.08], [1, 0]));

  return (
    <div ref={containerRef} className="relative w-full h-[240vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#02040a]">
        <motion.div
          style={{ opacity: sceneOpacity }}
          className="relative w-full h-full"
        >
          {/* BACK LAYER 1: Huge Snowy Mountain (z-index 10) */}
          <MountainLayer translateY={mountainY} scale={mountainScale} />

          {/* LAYER 2: JOURNEY Typography (z-index 20) */}
          <JourneyTitle translateY={journeyY} opacity={journeyOpacity} />

          {/* LAYER 3: Person (z-index 30) - Small standing figure overlapping text */}
          <PersonLayer translateY={groundY} scale={personScale} />

          {/* FRONT LAYER 4: Foreground (z-index 40) */}
          <ForegroundLayer translateY={groundY} scale={foregroundScale} />
        </motion.div>

        {/* Scroll hint indicator */}
        <motion.div
          style={{ opacity: indicatorOpacity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none flex flex-col items-center gap-2"
        >
          <span className="text-xs font-mono tracking-[0.25em] text-slate-400 uppercase">
            Scroll to begin
          </span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-slate-300 to-transparent animate-pulse" />
        </motion.div>
      </div>
    </div>
  );
};

export default JourneyHero;
