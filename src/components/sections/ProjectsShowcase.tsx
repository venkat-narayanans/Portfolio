import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';
import { PROJECTS } from '../../data/projects';
import type { Project } from '../../data/projects';
import { ProjectModal } from './ProjectModal';
import { ArrowUpRight } from 'lucide-react';

export const ProjectsShowcase: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('All');

  const categories = ['All', 'AI / ML', 'Full-Stack', 'Automation & IoT', 'Security & Research'];

  const filteredProjects = filterCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === filterCategory);

  return (
    <section id="projects" className="relative py-24 lg:py-32 bg-[#02040a]">
      {/* Background ambient spotlight */}
      <div className="pointer-events-none absolute left-1/3 top-1/2 -z-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="03"
          eyebrow="FEATURED CASE STUDIES"
          title="Engineered Products & Research Breakthroughs."
          subtitle="Explore selected applications featuring Graph AI models, edge vision algorithms, and enterprise full-stack platforms."
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-slate-800/80">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilterCategory(category)}
              className={`rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-all duration-300 ${
                filterCategory === category
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-400/40 shadow-lg shadow-sky-500/10'
                  : 'bg-slate-900/60 text-slate-400 border border-slate-800 hover:text-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project: Project, index: number) => {
            const isFeaturedLarge = project.featured && index === 0;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={isFeaturedLarge ? 'md:col-span-2' : 'md:col-span-1'}
              >
                <SpotlightCard
                  tiltEnabled={true}
                  onClick={() => setSelectedProject(project)}
                  className="group cursor-pointer h-full flex flex-col justify-between p-8 border-slate-800/90 bg-slate-950/80 hover:border-sky-500/50 transition-all duration-500"
                >
                  <div>
                    {/* Top Row: Project Index + Category Tag */}
                    <div className="flex items-center justify-between font-mono text-xs text-sky-400 mb-6">
                      <div className="flex items-center gap-3">
                        <span className="rounded bg-sky-500/10 px-2.5 py-0.5 border border-sky-500/20 font-bold">
                          {project.number}
                        </span>
                        <span className="text-slate-400 uppercase tracking-widest">{project.category}</span>
                      </div>

                      {project.metrics && (
                        <span className="rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3 py-0.5 font-mono text-[11px] text-emerald-300">
                          {project.metrics}
                        </span>
                      )}
                    </div>

                    {/* Project Title */}
                    <h3 className="text-2xl font-bold text-slate-100 group-hover:text-sky-300 transition-colors flex items-center justify-between">
                      <span>{project.title}</span>
                      <ArrowUpRight className="h-5 w-5 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                    </h3>

                    {/* Subtitle */}
                    <p className="mt-1 text-sm font-mono text-sky-400/80">
                      {project.subtitle}
                    </p>

                    {/* Description */}
                    <p className="mt-4 text-sm text-slate-300 leading-relaxed font-light">
                      {project.description}
                    </p>
                  </div>

                  {/* Bottom Row: Tech Stack Pills & View Case Study trigger */}
                  <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5 max-w-full">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-400 border border-slate-800"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 4 && (
                        <span className="rounded-md bg-slate-900 px-2 py-1 font-mono text-[11px] text-sky-400 border border-slate-800">
                          +{project.techStack.length - 4} more
                        </span>
                      )}
                    </div>

                    <span className="font-mono text-xs text-sky-400 group-hover:underline flex items-center gap-1">
                      VIEW CASE STUDY →
                    </span>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Expanded Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
