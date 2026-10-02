import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';
import { ACHIEVEMENTS } from '../../data/achievements';
import type { Achievement } from '../../data/achievements';
import { Trophy, Award, Medal } from 'lucide-react';

export const AchievementsSection: React.FC = () => {
  return (
    <section id="achievements" className="relative py-24 lg:py-32 bg-[#02040a]">
      {/* Background glow */}
      <div className="pointer-events-none absolute right-1/4 top-1/3 -z-10 h-80 w-80 rounded-full bg-amber-500/10 blur-[120px]" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="05"
          eyebrow="RECOGNITION & AWARDS"
          title="Competitive Honors & Hackathon Achievements."
          subtitle="Empirical proof of high-speed technical innovation, design execution, and competitive problem solving under pressure."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item: Achievement, index: number) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <SpotlightCard className="h-full flex flex-col justify-between p-8 border-slate-800/80 bg-slate-950/80 hover:border-amber-500/40">
                <div>
                  {/* Card Header Index + Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
                      {index === 0 ? <Trophy className="h-6 w-6" /> : index === 1 ? <Medal className="h-6 w-6" /> : <Award className="h-6 w-6" />}
                    </div>

                    <span className="font-mono text-2xl font-bold text-slate-700">
                      {item.number}
                    </span>
                  </div>

                  {/* Award Title */}
                  <div className="mb-2">
                    <span className={`inline-block rounded-full px-3 py-0.5 font-mono text-xs font-semibold border ${item.badgeColor}`}>
                      {item.award}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-100 mt-3">
                    {item.title}
                  </h3>
                  <p className="font-mono text-xs text-sky-400 mt-1">
                    {item.event} — {item.year}
                  </p>

                  <p className="mt-4 text-xs text-slate-300 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>

                {/* Footer Organizer Badge */}
                <div className="mt-8 pt-4 border-t border-slate-800/80 flex items-center justify-between font-mono text-[11px] text-slate-400">
                  <span>ORGANIZER</span>
                  <span className="text-slate-200 font-medium">{item.organizer}</span>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
