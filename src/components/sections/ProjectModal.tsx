import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '../../data/projects';
import { X, ExternalLink, CheckCircle2, Shield, Tag } from 'lucide-react';
import { GithubIcon } from '../ui/Icons';
import { MagneticButton } from '../ui/MagneticButton';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-xl"
        />

        {/* Modal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative z-10 w-full max-w-3xl rounded-3xl border border-sky-500/30 bg-slate-900/95 p-6 sm:p-8 md:p-10 shadow-2xl shadow-sky-950/80 backdrop-blur-2xl my-auto"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            aria-label="Close Project Modal"
            className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-slate-800/80 text-slate-300 hover:border-sky-400 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Modal Header */}
          <div className="flex items-center gap-3 font-mono text-xs text-sky-400">
            <span className="rounded bg-sky-500/10 px-2.5 py-1 border border-sky-500/20">{project.number}</span>
            <span>{project.category}</span>
          </div>

          <h3 className="mt-3 text-2xl sm:text-3xl font-bold text-slate-100">{project.title}</h3>
          <p className="mt-1 text-sm font-mono text-sky-300">{project.subtitle}</p>

          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            {project.longDescription}
          </p>

          {/* Key Highlights Section */}
          <div className="mt-6 space-y-2.5">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Shield className="h-4 w-4 text-sky-400" /> Engineering Accomplishments
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-2.5 rounded-xl bg-slate-950/60 p-3 border border-slate-800 text-xs text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Pills */}
          <div className="mt-6">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
              <Tag className="h-4 w-4 text-violet-400" /> Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg bg-slate-950/80 px-3 py-1 font-mono text-xs text-slate-300 border border-slate-800"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Role & Metrics Footer */}
          <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="block text-[11px] font-mono text-slate-400">MY ROLE</span>
              <span className="text-sm font-semibold text-slate-200">{project.role}</span>
            </div>

            {project.metrics && (
              <div className="rounded-xl bg-sky-500/10 border border-sky-500/30 px-4 py-2 font-mono text-xs text-sky-300">
                <span className="block text-[10px] text-sky-400/80 uppercase">Key Metric</span>
                <span className="font-bold text-sky-200">{project.metrics}</span>
              </div>
            )}
          </div>

          {/* Action Links */}
          <div className="mt-8 flex flex-wrap gap-4">
            {project.githubUrl && (
              <MagneticButton
                variant="secondary"
                href={project.githubUrl}
                icon={<GithubIcon className="h-4 w-4" />}
              >
                VIEW GITHUB REPOSITORY
              </MagneticButton>
            )}
            {project.liveUrl && project.liveUrl !== '#' && (
              <MagneticButton
                variant="primary"
                href={project.liveUrl}
                icon={<ExternalLink className="h-4 w-4" />}
              >
                LIVE DEMO PLATFORM
              </MagneticButton>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
