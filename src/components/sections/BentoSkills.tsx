import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';
import { SKILLS } from '../../data/skills';
import type { Skill } from '../../data/skills';
import {
  BrainCircuit,
  Code2,
  Atom,
  Eye,
  Zap,
  Server,
  Container,
  GitBranch,
  FileCode,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
  BrainCircuit: <BrainCircuit className="h-6 w-6 text-sky-400" />,
  Code2: <Code2 className="h-6 w-6 text-amber-400" />,
  Atom: <Atom className="h-6 w-6 text-cyan-400" />,
  Eye: <Eye className="h-6 w-6 text-emerald-400" />,
  Zap: <Zap className="h-6 w-6 text-yellow-400" />,
  Server: <Server className="h-6 w-6 text-violet-400" />,
  Container: <Container className="h-6 w-6 text-blue-400" />,
  GitBranch: <GitBranch className="h-6 w-6 text-orange-400" />,
  FileCode: <FileCode className="h-6 w-6 text-yellow-300" />,
  ShieldCheck: <ShieldCheck className="h-6 w-6 text-indigo-400" />,
};

export const BentoSkills: React.FC = () => {
  return (
    <section id="skills" className="relative py-24 lg:py-32 bg-[#02040a]">
      {/* Background radial glow */}
      <div className="pointer-events-none absolute right-10 top-1/4 -z-10 h-80 w-80 rounded-full bg-cyan-600/10 blur-[100px]" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="02"
          eyebrow="TECHNICAL STACK"
          title="Engineered for Scalability, Precision & Speed."
          subtitle="A curated arsenal of artificial intelligence frameworks, modern web tools, and cloud infrastructure capabilities."
        />

        {/* Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {SKILLS.map((skill: Skill, index: number) => {
            const isLarge = skill.size === 'large';
            const isMedium = skill.size === 'medium';

            const colSpan = isLarge
              ? 'md:col-span-2 lg:col-span-2'
              : isMedium
              ? 'md:col-span-1 lg:col-span-2'
              : 'md:col-span-1 lg:col-span-1';

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={colSpan}
              >
                <SpotlightCard className="h-full flex flex-col justify-between p-6 group border-slate-800/80 bg-slate-950/70 hover:border-sky-500/40">
                  <div>
                    {/* Header Row: Icon + Highlight Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 group-hover:scale-110 group-hover:border-sky-500/30 transition-all duration-300">
                        {ICON_MAP[skill.iconName] || <Sparkles className="h-6 w-6 text-sky-400" />}
                      </div>

                      {skill.highlight && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/10 border border-sky-500/30 px-2.5 py-0.5 font-mono text-[10px] text-sky-300">
                          <Sparkles className="h-3 w-3" />
                          {skill.highlight}
                        </span>
                      )}
                    </div>

                    {/* Skill Title */}
                    <h3 className="text-lg font-bold text-slate-100 group-hover:text-sky-300 transition-colors">
                      {skill.name}
                    </h3>

                    {/* Description */}
                    <p className="mt-2 text-xs text-slate-400 leading-relaxed font-light">
                      {skill.description}
                    </p>
                  </div>

                  {/* Level Progress Indicator */}
                  <div className="mt-6 pt-4 border-t border-slate-800/60">
                    <div className="flex justify-between items-center text-[11px] font-mono mb-1.5">
                      <span className="text-slate-400">{skill.category}</span>
                      <span className="text-sky-400 font-semibold">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-900 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + index * 0.05, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-sky-500 via-indigo-500 to-cyan-400"
                      />
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
