import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Warp } from '@paper-design/shaders-react';
import { SectionHeading } from '../ui/SectionHeading';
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
  Layers,
  Cpu,
} from 'lucide-react';
import FeaturesCards from '../ui/feature-shader-cards';

const ICON_MAP: Record<string, React.ReactNode> = {
  BrainCircuit: <BrainCircuit className="h-6 w-6 text-purple-400" />,
  Code2: <Code2 className="h-6 w-6 text-amber-400" />,
  Atom: <Atom className="h-6 w-6 text-cyan-400" />,
  Eye: <Eye className="h-6 w-6 text-emerald-400" />,
  Zap: <Zap className="h-6 w-6 text-yellow-400" />,
  Server: <Server className="h-6 w-6 text-violet-400" />,
  Container: <Container className="h-6 w-6 text-blue-400" />,
  GitBranch: <GitBranch className="h-6 w-6 text-orange-400" />,
  FileCode: <FileCode className="h-6 w-6 text-sky-300" />,
  ShieldCheck: <ShieldCheck className="h-6 w-6 text-indigo-400" />,
};

type ViewMode = 'skills' | 'features';

export const BentoSkills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [viewMode, setViewMode] = useState<ViewMode>('skills');

  const categories = ['All', 'AI & Data', 'Development', 'Systems & Automation', 'Specialized'];

  const filteredSkills = activeCategory === 'All'
    ? SKILLS
    : SKILLS.filter(s => s.category === activeCategory);

  const getShaderConfigForSkill = (index: number, category: string) => {
    let colors = [
      "hsl(215, 100%, 25%)",
      "hsl(190, 100%, 55%)",
      "hsl(230, 90%, 35%)",
      "hsl(180, 100%, 65%)"
    ];
    if (category === 'AI & Data') {
      colors = [
        "hsl(270, 100%, 25%)",
        "hsl(310, 100%, 55%)",
        "hsl(250, 90%, 35%)",
        "hsl(290, 100%, 65%)"
      ];
    } else if (category === 'Development') {
      colors = [
        "hsl(200, 100%, 25%)",
        "hsl(180, 100%, 60%)",
        "hsl(220, 90%, 35%)",
        "hsl(190, 100%, 70%)"
      ];
    } else if (category === 'Systems & Automation') {
      colors = [
        "hsl(150, 100%, 20%)",
        "hsl(170, 100%, 50%)",
        "hsl(130, 90%, 30%)",
        "hsl(160, 100%, 65%)"
      ];
    } else if (category === 'Specialized') {
      colors = [
        "hsl(330, 100%, 25%)",
        "hsl(350, 100%, 55%)",
        "hsl(310, 90%, 35%)",
        "hsl(340, 100%, 65%)"
      ];
    }

    const shapes: Array<"checks" | "stripes"> = ["checks", "stripes"];
    return {
      proportion: 0.3 + (index % 3) * 0.05,
      softness: 0.8 + (index % 4) * 0.1,
      distortion: 0.15 + (index % 3) * 0.03,
      swirl: 0.6 + (index % 5) * 0.08,
      swirlIterations: 8 + (index % 6),
      shape: shapes[index % shapes.length],
      shapeScale: 0.08 + (index % 4) * 0.015,
      colors,
    };
  };

  return (
    <section id="skills" className="relative py-24 lg:py-32 bg-[#02040a] min-h-screen">
      {/* Dynamic Background Radial Glows */}
      <div className="pointer-events-none absolute right-10 top-1/4 -z-10 h-96 w-96 rounded-full bg-purple-600/15 blur-[120px]" />
      <div className="pointer-events-none absolute left-10 bottom-1/4 -z-10 h-96 w-96 rounded-full bg-sky-600/15 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="02"
          eyebrow="TECHNICAL ARSENAL & SHADER CARDS"
          title="Engineered for Scalability, Precision & Speed."
          subtitle="A curated stack of artificial intelligence frameworks, high-performance WebGL shaders, modern web tools, and cloud infrastructure."
        />

        {/* View Switcher & Category Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-4 border-b border-slate-800/80">
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setViewMode('skills');
                }}
                className={`px-4 py-2 rounded-xl text-xs font-mono transition-all duration-300 ${
                  activeCategory === cat && viewMode === 'skills'
                    ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-lg shadow-sky-500/25 border border-sky-400/40'
                    : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Toggle View Mode: Skills Bento vs Feature Shader Showcase */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/90 border border-slate-800">
            <button
              onClick={() => setViewMode('skills')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === 'skills'
                  ? 'bg-slate-800 text-sky-400 shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>Skills Bento</span>
            </button>
            <button
              onClick={() => setViewMode('features')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === 'features'
                  ? 'bg-slate-800 text-purple-400 shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Shader Cards Demo</span>
            </button>
          </div>
        </div>

        {/* View Switcher Content */}
        <AnimatePresence mode="wait">
          {viewMode === 'features' ? (
            <motion.div
              key="features"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <FeaturesCards />
            </motion.div>
          ) : (
            <motion.div
              key="skills"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredSkills.map((skill: Skill, index: number) => {
                const shaderConfig = getShaderConfigForSkill(index, skill.category);

                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="relative group h-84"
                  >
                    {/* Background Shader Canvas Warp Effect */}
                    <div className="absolute inset-0 rounded-3xl overflow-hidden opacity-30 group-hover:opacity-85 transition-opacity duration-500 border border-white/10 group-hover:border-sky-400/40 shadow-2xl">
                      <Warp
                        style={{ height: '100%', width: '100%' }}
                        proportion={shaderConfig.proportion}
                        softness={shaderConfig.softness}
                        distortion={shaderConfig.distortion}
                        swirl={shaderConfig.swirl}
                        swirlIterations={shaderConfig.swirlIterations}
                        shape={shaderConfig.shape}
                        shapeScale={shaderConfig.shapeScale}
                        scale={1}
                        rotation={0}
                        speed={0.7}
                        colors={shaderConfig.colors}
                      />
                    </div>

                    {/* Dark Glass Content Overlay */}
                    <div className="relative z-10 p-7 rounded-3xl h-full flex flex-col justify-between bg-slate-950/80 backdrop-blur-xl border border-slate-800/80 group-hover:border-white/20 transition-all duration-300 shadow-xl group-hover:shadow-sky-500/10">
                      <div>
                        {/* Header Row: Icon + Category Badge */}
                        <div className="flex items-center justify-between mb-4">
                          <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 group-hover:border-sky-500/40 group-hover:scale-110 transition-all duration-300 shadow-inner">
                            {ICON_MAP[skill.iconName] || <Sparkles className="h-6 w-6 text-sky-400" />}
                          </div>

                          {skill.highlight ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 border border-sky-400/30 px-3 py-1 font-mono text-[10px] text-sky-300 font-semibold shadow-sm">
                              <Sparkles className="h-3 w-3 text-sky-400 animate-pulse" />
                              {skill.highlight}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/80 border border-slate-800 px-2.5 py-0.5 font-mono text-[10px] text-slate-400">
                              {skill.category}
                            </span>
                          )}
                        </div>

                        {/* Skill Title */}
                        <h3 className="text-xl font-bold text-white group-hover:text-sky-300 transition-colors">
                          {skill.name}
                        </h3>

                        {/* Description */}
                        <p className="mt-2.5 text-xs text-slate-300 leading-relaxed font-normal line-clamp-3">
                          {skill.description}
                        </p>
                      </div>

                      {/* Level Progress Indicator */}
                      <div className="mt-6 pt-4 border-t border-slate-800/80">
                        <div className="flex justify-between items-center text-[11px] font-mono mb-2">
                          <span className="text-slate-400 font-medium">{skill.category}</span>
                          <span className="text-sky-400 font-bold font-mono">{skill.level}% Mastery</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-slate-900/90 overflow-hidden border border-slate-800/80 p-0.5">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, delay: 0.2 + index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                            className="h-full rounded-full bg-gradient-to-r from-sky-500 via-indigo-500 to-cyan-400 shadow-sm"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
