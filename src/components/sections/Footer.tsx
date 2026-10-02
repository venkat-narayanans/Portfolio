import React from 'react';
import { ArrowUp, Terminal } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-slate-900 bg-[#02040a] py-12 text-slate-400">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left Brand Identity */}
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
              <Terminal className="h-4 w-4" />
            </div>
            <div>
              <span className="font-mono text-sm font-bold text-slate-200">VENKAT NARAYANAN</span>
              <p className="text-[11px] font-mono text-slate-500">AI Engineer · Full-Stack Builder · Hackathon Innovator</p>
            </div>
          </div>

          {/* Middle Copyright */}
          <div className="text-center font-mono text-xs text-slate-500">
            © {new Date().getFullYear()} Venkat Narayanan. Built with React, Three.js & Tailwind CSS.
          </div>

          {/* Right Scroll To Top Trigger */}
          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top of page"
            className="flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/80 px-4 py-2 font-mono text-xs text-slate-300 hover:border-sky-400 hover:text-sky-300 transition-colors"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="h-3.5 w-3.5 text-sky-400" />
          </button>
        </div>
      </div>
    </footer>
  );
};
