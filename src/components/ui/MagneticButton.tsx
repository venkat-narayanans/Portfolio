import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  onClick?: () => void;
  href?: string;
  icon?: React.ReactNode;
  download?: boolean | string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  variant = 'primary',
  onClick,
  href,
  icon,
  download,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);

    // Magnetic pull factor (0.25)
    setPosition({ x: middleX * 0.25, y: middleY * 0.25 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-gradient-to-r from-sky-500 to-blue-600 text-slate-950 font-semibold shadow-lg shadow-sky-500/20 hover:shadow-sky-500/40 hover:from-sky-400 hover:to-blue-500 border border-sky-400/40';
      case 'secondary':
        return 'bg-slate-900/80 text-sky-300 border border-sky-500/30 backdrop-blur-md hover:bg-slate-800/90 hover:border-sky-400/60 shadow-lg shadow-sky-950/40';
      case 'outline':
        return 'bg-transparent text-slate-200 border border-slate-700 hover:border-sky-400 hover:text-sky-300';
      case 'ghost':
        return 'bg-transparent text-slate-400 hover:text-slate-100 hover:bg-slate-800/50';
      default:
        return '';
    }
  };

  const { x, y } = position;

  const content = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      animate={{ x, y }}
      transition={{ type: 'spring', stiffness: 350, damping: 20, mass: 0.5 }}
      className={`group relative inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm tracking-wide transition-colors duration-200 cursor-pointer ${getVariantStyles()} ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {icon && <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">{icon}</span>}
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} download={download} onClick={onClick} className="inline-block">
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} type="button" className="inline-block bg-transparent p-0 border-0">
      {content}
    </button>
  );
};
