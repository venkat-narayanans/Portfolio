import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';
import { EXPERIENCE_TIMELINE } from '../../data/experience';
import type { ExperienceItem } from '../../data/experience';
import { Briefcase, GraduationCap, Award, Search, Code, Cpu, CheckCircle } from 'lucide-react';

const TYPE_ICONS: Record<string, React.ReactNode> = {
  Career: <Briefcase className="h-5 w-5 text-sky-400" />,
  Research: <Search className="h-5 w-5 text-violet-400" />,
  Hackathon: <Award className="h-5 w-5 text-amber-400" />,
  'Project / Innovation': <Code className="h-5 w-5 text-cyan-400" />,
  Internship: <Cpu className="h-5 w-5 text-emerald-400" />,
  Education: <GraduationCap className="h-5 w-5 text-indigo-400" />,
};

export const TimelineSection: React.FC = () => {
  return (
    <section id="experience" className="relative py-24 lg:py-32 bg-[#02040a]">
      {/* Radial ambient glow */}
      <div className="pointer-events-none absolute left-1/2 bottom-1/3 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/10 blur-[140px]" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="04"
          eyebrow="CAREER & EDUCATION TRAJECTORY"
          title="The Explorer's Journey."
          subtitle="From fundamental computer science education and AI internships to security research breakthroughs and enterprise engineering at TCS."
        />

        {/* Vertical Timeline Structure */}
        <div className="relative mt-12 border-l border-slate-800/80 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
          {EXPERIENCE_TIMELINE.map((item: ExperienceItem, index: number) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="relative group"
            >
              {/* Animated Timeline Node Icon Badge */}
              <div className="absolute -left-[35px] sm:-left-[51px] top-1.5 flex h-10 w-10 items-center justify-center rounded-full border border-sky-500/30 bg-slate-950 text-slate-200 shadow-md shadow-sky-950/50 group-hover:scale-110 group-hover:border-sky-400 transition-transform duration-300">
                {TYPE_ICONS[item.type] || <Briefcase className="h-5 w-5 text-sky-400" />}
              </div>

              {/* Main Content Card */}
              <SpotlightCard className="p-6 sm:p-8 border-slate-800/80 bg-slate-950/70 hover:border-sky-500/30">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="rounded-full bg-sky-500/10 border border-sky-500/20 px-3 py-0.5 font-mono text-xs text-sky-300">
                    {item.badge}
                  </span>
                  <span className="font-mono text-xs text-slate-400">{item.period}</span>
                </div>

                <h3 className="text-xl font-bold text-slate-100 group-hover:text-sky-300 transition-colors">
                  {item.title}
                </h3>
                <p className="font-mono text-xs text-sky-400/90 mt-0.5">
                  {item.organization} — {item.location}
                </p>

                <p className="mt-4 text-sm text-slate-300 leading-relaxed font-light">
                  {item.description}
                </p>

                {/* Key Takeaways */}
                <div className="mt-5 space-y-2 pt-4 border-t border-slate-900">
                  {item.keyTakeaways.map((takeaway, tIdx) => (
                    <div key={tIdx} className="flex items-center gap-2 text-xs text-slate-400">
                      <CheckCircle className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                      <span>{takeaway}</span>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
