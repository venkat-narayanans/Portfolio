import React, { useCallback, useEffect, useRef, useState } from 'react';

export interface ScrambledTextProps {
  children: string;
  radius?: number;
  duration?: number;
  speed?: number;
  scrambleChars?: string;
  intro?: boolean;
  /** When this value flips to true (e.g. laser sweep passes), triggers a fresh decode pass. */
  trigger?: boolean;
  className?: string;
}

export const ScrambledText: React.FC<ScrambledTextProps> = ({
  children,
  duration = 0.8,
  speed = 0.5,
  scrambleChars = '01/\\#*',
  intro = false,
  trigger = false,
  className = '',
}) => {
  const [displayText, setDisplayText] = useState(children);
  const rafRef = useRef<number | null>(null);
  const prevTriggerRef = useRef(trigger);

  const runScramble = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }

    const target = children;
    const chars = scrambleChars.length > 0 ? scrambleChars : '01#/*';
    const totalMs = Math.max(duration * 1000, 180);
    const frameInterval = Math.max(16, Math.round(45 * (1 - Math.min(speed, 0.9) * 0.65)));
    const start = performance.now();
    let lastTick = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / totalMs, 1);

      if (now - lastTick >= frameInterval || progress >= 1) {
        lastTick = now;
        const resolvedCount = Math.floor(progress * target.length);
        let out = '';

        for (let i = 0; i < target.length; i++) {
          const ch = target[i];
          if (ch === ' ') {
            out += ' ';
          } else if (i < resolvedCount || progress >= 1) {
            out += ch;
          } else {
            out += chars[Math.floor(Math.random() * chars.length)];
          }
        }
        setDisplayText(out);
      }

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setDisplayText(target);
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(step);
  }, [children, duration, speed, scrambleChars]);

  useEffect(() => {
    if (intro) {
      runScramble();
    }
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [intro, runScramble]);

  useEffect(() => {
    if (trigger && !prevTriggerRef.current) {
      runScramble();
    }
    prevTriggerRef.current = trigger;
  }, [trigger, runScramble]);

  return (
    <span
      onMouseEnter={runScramble}
      className={`inline-block ${className}`}
    >
      {displayText}
    </span>
  );
};

export default ScrambledText;
