import React, { useMemo, useRef } from 'react';
import { motion, transform, useScroll, useTransform, type MotionValue } from 'framer-motion';

export interface ScrollRevealProps {
  children: string;
  mode?: 'scrub' | 'reveal';
  enableBlur?: boolean;
  baseOpacity?: number;
  baseRotation?: number;
  blurStrength?: number;
  className?: string;
  textClassName?: string;
  /** Optional external scroll progress (useful inside sticky cinema viewports). */
  progress?: MotionValue<number>;
  /** Start/end progress range within `progress` where focus-pull completes. */
  progressRange?: [number, number];
}

interface ScrubWordProps {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  range: [number, number];
  enableBlur: boolean;
  baseOpacity: number;
  blurStrength: number;
}

const ScrubWord: React.FC<ScrubWordProps> = ({
  word,
  index,
  total,
  progress,
  range,
  enableBlur,
  baseOpacity,
  blurStrength,
}) => {
  const [rangeStart, rangeEnd] = range;
  const span = Math.max(rangeEnd - rangeStart, 0.001);
  const wordWindow = span * 0.55;
  const stagger = total > 1 ? ((span - wordWindow) * index) / (total - 1) : 0;
  const start = rangeStart + stagger;
  const end = Math.min(rangeEnd, start + wordWindow);

  const opacity = useTransform(progress, (p) =>
    transform(p, [start, end], [baseOpacity, 1])
  );
  const y = useTransform(progress, (p) =>
    transform(p, [start, end], [10, 0])
  );
  const filter = useTransform(progress, (p) => {
    if (!enableBlur) return 'blur(0px)';
    const blurVal = transform(p, [start, end], [blurStrength, 0]);
    return `blur(${blurVal.toFixed(2)}px)`;
  });

  return (
    <motion.span
      style={{ opacity, y, filter }}
      className="inline-block will-change-[opacity,filter,transform]"
    >
      {word}
    </motion.span>
  );
};

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  mode = 'scrub',
  enableBlur = true,
  baseOpacity = 0.15,
  baseRotation = 0,
  blurStrength = 6,
  className = '',
  textClassName = '',
  progress: externalProgress,
  progressRange = [0, 1],
}) => {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress: localProgress } = useScroll({
    target: containerRef,
    offset: ['start 90%', 'start 35%'],
  });

  const activeProgress = externalProgress ?? localProgress;
  const words = useMemo(() => children.split(/\s+/).filter(Boolean), [children]);

  const rotation = useTransform(activeProgress, (p) =>
    baseRotation === 0 ? 0 : transform(p, progressRange, [baseRotation, 0])
  );

  if (mode === 'reveal') {
    return (
      <motion.h2
        ref={containerRef}
        initial={{
          opacity: baseOpacity,
          rotate: baseRotation,
          filter: enableBlur ? `blur(${blurStrength}px)` : 'blur(0px)',
        }}
        whileInView={{
          opacity: 1,
          rotate: 0,
          filter: 'blur(0px)',
        }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`${className} ${textClassName}`}
      >
        {children}
      </motion.h2>
    );
  }

  return (
    <motion.h2
      ref={containerRef}
      style={baseRotation !== 0 ? { rotate: rotation, transformOrigin: '0% 50%' } : undefined}
      className={`flex flex-wrap gap-x-[0.26em] gap-y-1 ${className} ${textClassName}`}
    >
      {words.map((word, idx) => (
        <ScrubWord
          key={`${word}-${idx}`}
          word={word}
          index={idx}
          total={words.length}
          progress={activeProgress}
          range={progressRange}
          enableBlur={enableBlur}
          baseOpacity={baseOpacity}
          blurStrength={blurStrength}
        />
      ))}
    </motion.h2>
  );
};

export default ScrollReveal;
