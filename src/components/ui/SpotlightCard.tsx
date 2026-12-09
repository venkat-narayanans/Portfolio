import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  tiltEnabled?: boolean;
  shape?: 'circle' | 'beam';
  grain?: number;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(56, 189, 248, 0.12)',
  tiltEnabled = false,
  shape = 'circle',
  grain = 0,
  onClick,
  onMouseEnter: externalMouseEnter,
  onMouseLeave: externalMouseLeave,
}) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setPosition({ x, y });

    if (tiltEnabled) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateXVal = ((y - centerY) / centerY) * -6; // max 6 deg
      const rotateYVal = ((x - centerX) / centerX) * 6; // max 6 deg
      setRotateX(rotateXVal);
      setRotateY(rotateYVal);
    }
  };

  const handleMouseEnter = () => {
    setOpacity(1);
    externalMouseEnter?.();
  };

  const handleMouseLeave = () => {
    setOpacity(0);
    setRotateX(0);
    setRotateY(0);
    externalMouseLeave?.();
  };

  const isBeam = shape === 'beam';

  return (
    <motion.div
      ref={divRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: tiltEnabled ? 'preserve-3d' : 'flat',
      }}
      animate={{
        rotateX: tiltEnabled ? rotateX : 0,
        rotateY: tiltEnabled ? rotateY : 0,
      }}
      transition={{ type: 'spring', damping: 20, stiffness: 200, mass: 0.5 }}
      className={`relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/60 p-6 backdrop-blur-md transition-all duration-300 hover:border-sky-500/30 ${className}`}
    >
      {/* Top Stage Beam (React Bits beam mode) */}
      {isBeam && (
        <>
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[1px] z-10 opacity-70"
            style={{
              background: `linear-gradient(90deg, transparent 5%, ${spotlightColor} 50%, transparent 95%)`,
            }}
          />
          <div
            className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-[140%] h-56 z-10 transition-opacity duration-500"
            style={{
              opacity: opacity > 0 ? 1 : 0.65,
              background: `conic-gradient(from 180deg at 50% 0%, transparent 130deg, ${spotlightColor} 180deg, transparent 230deg)`,
              filter: 'blur(18px)',
            }}
          />
        </>
      )}

      {/* Subtle Film Grain Overlay */}
      {grain > 0 && (
        <div
          className="pointer-events-none absolute inset-0 z-10 mix-blend-overlay"
          style={{
            opacity: grain,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />
      )}

      {/* Dynamic Cursor Spotlight Overlay */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-10"
        style={{
          opacity,
          background: isBeam
            ? `radial-gradient(360px 260px at ${position.x}px 0px, ${spotlightColor}, transparent 75%)`
            : `radial-gradient(400px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 80%)`,
        }}
      />

      {/* Subtle Specular Border Highlight */}
      <div
        className="pointer-events-none absolute inset-0 z-20 rounded-2xl transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(300px circle at ${position.x}px ${position.y}px, rgba(255, 255, 255, 0.14), transparent 80%)`,
          maskImage: 'linear-gradient(black, black) content-box, linear-gradient(black, black)',
          maskComposite: 'exclude',
          padding: '1px',
        }}
      />

      <div className="relative z-20">{children}</div>
    </motion.div>
  );
};

export default SpotlightCard;
