import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  number?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  number,
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}) => {
  const isCenter = align === 'center';

  return (
    <div className={`relative mb-12 lg:mb-16 ${isCenter ? 'text-center' : 'text-left'} ${className}`}>
      {/* Top Eyebrow / Label */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5 }}
        className={`flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-sky-400 ${
          isCenter ? 'justify-center' : 'justify-start'
        }`}
      >
        {number && <span className="rounded bg-sky-500/10 px-2 py-0.5 text-sky-400 border border-sky-500/20">{number}</span>}
        {eyebrow && <span>{eyebrow}</span>}
        <span className="h-px w-8 bg-sky-500/40" />
      </motion.div>

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-slate-100"
      >
        {title}
      </motion.h2>

      {/* Subtitle */}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`mt-4 max-w-2xl text-base text-slate-400 sm:text-lg leading-relaxed ${isCenter ? 'mx-auto' : ''}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};
