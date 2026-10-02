import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';

export interface FoldTextProps {
  text: string;
  splitBy?: 'char' | 'words';
  hinge?: 'top' | 'bottom' | 'left' | 'right';
  trigger?: 'scroll' | 'hover' | 'auto';
  duration?: number;
  stagger?: number;
  ease?: string;
  perspective?: number;
  creaseShading?: number;
  fontSize?: string;
  fontWeight?: number | string;
  color?: string;
  className?: string;
}

export const FoldText: React.FC<FoldTextProps> = ({
  text = '',
  splitBy = 'char',
  hinge = 'top',
  trigger = 'scroll',
  duration = 0.65,
  stagger = 0.045,
  ease = 'power3.out',
  perspective = 700,
  creaseShading = 0.55,
  fontSize = 'clamp(28px, 3vw, 34px)',
  fontWeight = 800,
  color = '#f7f2e8',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const shadeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [inView, setInView] = useState(false);

  const words = text.split(' ');

  useEffect(() => {
    if (!containerRef.current) return;

    if (trigger === 'auto') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [trigger]);

  useEffect(() => {
    if (!inView) return;

    const validItems = itemsRef.current.filter(Boolean);
    const validShades = shadeRefs.current.filter(Boolean);

    if (validItems.length === 0) return;

    let initialRotationX = 0;
    let initialRotationY = 0;
    let transformOrigin = 'center top';

    if (hinge === 'top') {
      initialRotationX = -90;
      transformOrigin = '50% 0%';
    } else if (hinge === 'bottom') {
      initialRotationX = 90;
      transformOrigin = '50% 100%';
    } else if (hinge === 'left') {
      initialRotationY = 90;
      transformOrigin = '0% 50%';
    } else if (hinge === 'right') {
      initialRotationY = -90;
      transformOrigin = '100% 50%';
    }

    gsap.set(validItems, {
      rotationX: initialRotationX,
      rotationY: initialRotationY,
      transformOrigin: transformOrigin,
      opacity: 0,
    });

    if (validShades.length > 0) {
      gsap.set(validShades, { opacity: creaseShading });
    }

    gsap.to(validItems, {
      rotationX: 0,
      rotationY: 0,
      opacity: 1,
      duration: duration,
      stagger: stagger,
      ease: ease,
    });

    if (validShades.length > 0) {
      gsap.to(validShades, {
        opacity: 0,
        duration: duration,
        stagger: stagger,
        ease: ease,
      });
    }
  }, [inView, duration, stagger, ease, hinge, creaseShading]);

  let globalCharIndex = 0;

  return (
    <div
      ref={containerRef}
      className={`inline-flex flex-wrap ${className}`}
      style={{
        perspective: `${perspective}px`,
        fontSize,
        fontWeight,
        color,
        lineHeight: 1.25,
      }}
    >
      {words.map((word, wordIdx) => (
        <span
          key={wordIdx}
          className="inline-block whitespace-nowrap mr-[0.3em]"
        >
          {splitBy === 'char' ? (
            word.split('').map((char) => {
              const idx = globalCharIndex++;
              return (
                <span
                  key={idx}
                  className="relative inline-block"
                  style={{ perspective: `${perspective}px` }}
                >
                  <span
                    ref={(el) => {
                      itemsRef.current[idx] = el;
                    }}
                    className="inline-block relative transform-gpu"
                    style={{ willChange: 'transform, opacity' }}
                  >
                    {char}
                    <span
                      ref={(el) => {
                        shadeRefs.current[idx] = el;
                      }}
                      className="pointer-events-none absolute inset-0 rounded bg-black"
                      style={{ opacity: creaseShading, willChange: 'opacity' }}
                    />
                  </span>
                </span>
              );
            })
          ) : (
            (() => {
              const idx = globalCharIndex++;
              return (
                <span
                  key={idx}
                  className="relative inline-block"
                  style={{ perspective: `${perspective}px` }}
                >
                  <span
                    ref={(el) => {
                      itemsRef.current[idx] = el;
                    }}
                    className="inline-block relative transform-gpu"
                    style={{ willChange: 'transform, opacity' }}
                  >
                    {word}
                    <span
                      ref={(el) => {
                        shadeRefs.current[idx] = el;
                      }}
                      className="pointer-events-none absolute inset-0 rounded bg-black"
                      style={{ opacity: creaseShading, willChange: 'opacity' }}
                    />
                  </span>
                </span>
              );
            })()
          )}
        </span>
      ))}
    </div>
  );
};

export default FoldText;
