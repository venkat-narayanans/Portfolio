import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal, Cpu } from 'lucide-react';
import type { PageId } from './MacOSDock';

const NAV_ITEMS: { label: string; id: PageId }[] = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Achievements', id: 'achievements' },
  { label: 'Contact', id: 'contact' },
];

interface NavbarProps {
  activePage: PageId;
  onSelectPage: (page: PageId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activePage, onSelectPage }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 flex justify-center px-3 sm:px-6 pt-3 sm:pt-4 transition-all duration-300">
        <motion.nav
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-between gap-4 rounded-2xl px-4 py-2.5 bg-slate-950/80 border border-slate-800/90 backdrop-blur-xl shadow-2xl w-full max-w-6xl"
        >
          {/* Left: macOS Window Controls & Monogram */}
          <div className="flex items-center gap-3">
            {/* macOS Red / Yellow / Green Window Dots */}
            <div className="flex items-center gap-1.5 pr-2 border-r border-slate-800">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 shadow-[0_0_6px_rgba(244,63,94,0.5)] cursor-pointer hover:bg-rose-400 transition-colors" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 shadow-[0_0_6px_rgba(245,158,11,0.5)] cursor-pointer hover:bg-amber-400 transition-colors" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 shadow-[0_0_6px_rgba(16,185,129,0.5)] cursor-pointer hover:bg-emerald-400 transition-colors" />
            </div>

            {/* Brand Logo */}
            <button
              onClick={() => onSelectPage('home')}
              className="flex items-center gap-2 font-bold tracking-wider text-slate-100 group text-left"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-tr from-sky-500 to-indigo-600 text-slate-950 shadow-md shadow-sky-500/30 group-hover:scale-105 transition-transform duration-300">
                <Terminal className="h-3.5 w-3.5 stroke-[2.5]" />
              </div>
              <span className="font-mono text-xs sm:text-sm tracking-widest text-slate-200">
                VN<span className="text-sky-400">.</span>OS
              </span>
            </button>
          </div>

          {/* Center: Desktop macOS Navigation Pill Switcher */}
          <ul className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1 rounded-xl border border-slate-800/80">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;

              return (
                <li key={item.id} className="relative">
                  <button
                    onClick={() => onSelectPage(item.id)}
                    className={`relative px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider transition-colors duration-200 rounded-lg ${
                      isActive ? 'text-sky-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="navActiveBg"
                        className="absolute inset-0 rounded-lg bg-sky-500/15 border border-sky-400/30 shadow-[0_0_12px_rgba(56,189,248,0.2)]"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right: Availability status badge */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              AVAILABLE FOR ROLES
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Navigation Menu"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/80 text-slate-300 md:hidden hover:border-sky-400"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </motion.nav>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-16 z-40 rounded-2xl border border-slate-800 bg-slate-950/95 p-5 backdrop-blur-2xl md:hidden shadow-2xl shadow-sky-950/80"
          >
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2 text-xs font-mono text-sky-400">
                <Cpu className="h-4 w-4" /> VENKAT NARAYANAN
              </div>
              <div className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] text-emerald-400 border border-emerald-500/20">
                ONLINE
              </div>
            </div>

            <ul className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        onSelectPage(item.id);
                        setMobileOpen(false);
                      }}
                      className={`w-full flex items-center justify-between rounded-xl px-4 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                        isActive
                          ? 'bg-sky-500/15 border border-sky-400/40 text-sky-300 font-medium'
                          : 'text-slate-300 hover:bg-slate-900 hover:text-slate-100'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs text-sky-500/60">→</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
