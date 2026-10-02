import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, Film, Tv, Compass, Tv2 } from 'lucide-react';
import type { PageId } from '../ui/gradient-menu';
import InfiniteSpiral from '../ui/InfiniteSpiral';

interface BeyondCodePageProps {
  onNavigate?: (page: PageId) => void;
}

const spiralImages = [
  { src: '/images/landscape-1.jpg', alt: 'One Piece & Grand Adventures' },
  { src: '/images/landscape-7.jpg', alt: 'Anime Worlds & Endless Dreams' },
  { src: '/images/landscape-2.jpg', alt: 'Cinema & Magical Stories' },
  { src: '/images/landscape-8.jpg', alt: 'Harry Potter & Floating Castles' },
  { src: '/images/landscape-3.jpg', alt: 'Spider-Man & Resilience' },
  { src: '/images/landscape-10.jpg', alt: 'Neon Metropolis & Heroic Duty' },
  { src: '/images/landscape-4.jpg', alt: 'Game of Thrones & Epic Battles' },
  { src: '/images/landscape-9.jpg', alt: 'Ice, Fire & Dragon Thrones' },
  { src: '/images/landscape-5.jpg', alt: 'Travel & Uncharted Roads' },
  { src: '/images/landscape-11.jpg', alt: 'Alpine Summits & New Horizons' },
  { src: '/images/landscape-6.jpg', alt: 'Exploration & Cosmic Frontiers' },
  { src: '/images/landscape-12.jpg', alt: 'Deep Space & Endless Wonder' },
];

export const BeyondCodePage: React.FC<BeyondCodePageProps> = ({ onNavigate }) => {
  return (
    <section className="relative w-full min-h-screen bg-[#02040a] text-slate-100 flex flex-col justify-start selection:bg-pink-500/30 selection:text-pink-200 pt-20 pb-32 px-4 sm:px-8 lg:px-16 overflow-x-hidden">
      
      {/* Background ambient light */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-pink-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Top Back Navigation Bar */}
      <div className="fixed top-6 left-6 z-50 pointer-events-none">
        <button
          onClick={() => onNavigate?.('about')}
          className="group pointer-events-auto flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 text-slate-300 hover:text-white hover:border-slate-700 backdrop-blur-md transition-all duration-200 shadow-2xl cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform text-slate-400 group-hover:text-white" />
          <span className="text-xs sm:text-sm font-semibold tracking-wide">Back to About</span>
        </button>
      </div>

      {/* Main Grid: Left Side Content (7 cols), Right Side InfiniteSpiral (5 cols top-to-bottom) */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
        
        {/* LEFT COLUMN: All Beyond Code Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col gap-10"
        >
          {/* Header Section */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs font-mono font-semibold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" /> BEYOND CODE
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              WHEN I'M NOT BUILDING, <br />
              <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                I'M EXPLORING OTHER WORLDS.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              Technology is a big part of my life, but some of the things I enjoy most have nothing to do with code.
            </p>
          </div>

          <div className="w-full h-px bg-gradient-to-r from-slate-800 via-slate-700 to-transparent" />

          {/* ANIME SECTION */}
          <div className="space-y-3 relative pl-4 border-l-2 border-pink-500/50">
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-pink-400 uppercase font-semibold">
              <Tv2 className="w-4 h-4" /> ANIME
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide">ONE PIECE</h3>
            <p className="text-xs font-mono text-pink-300/80 tracking-wider uppercase font-semibold">
              Adventure. Freedom. Dreams.
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              One Piece is more than just an anime I enjoy. I love its sense of adventure, unforgettable characters, and the idea of chasing a dream no matter how impossible it seems.
            </p>
          </div>

          {/* CINEMA SECTION */}
          <div className="space-y-3 relative pl-4 border-l-2 border-purple-500/50">
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-purple-400 uppercase font-semibold">
              <Film className="w-4 h-4" /> CINEMA
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide">HARRY POTTER &bull; SPIDER-MAN</h3>
            <p className="text-xs font-mono text-purple-300/80 tracking-wider uppercase font-semibold">
              Two very different worlds, but both are stories I keep coming back to.
            </p>
            <div className="space-y-2 text-sm sm:text-base text-slate-300 leading-relaxed">
              <p>
                Harry Potter draws me into a world of magic, mystery, and imagination.
              </p>
              <p>
                Spider-Man brings a different kind of story &mdash; responsibility, resilience, and the determination to keep moving forward.
              </p>
            </div>
          </div>

          {/* SERIES SECTION */}
          <div className="space-y-3 relative pl-4 border-l-2 border-indigo-500/50">
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-indigo-400 uppercase font-semibold">
              <Tv className="w-4 h-4" /> SERIES
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide">GAME OF THRONES</h3>
            <p className="text-xs font-mono text-indigo-300/80 tracking-wider uppercase font-semibold">
              Power. Loyalty. Betrayal. Survival.
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Game of Thrones is one of those series where nothing feels predictable. I love its characters, complex stories, battles, and the way every decision can change everything.
            </p>
          </div>

          {/* TRAVEL SECTION */}
          <div className="space-y-3 relative pl-4 border-l-2 border-sky-500/50">
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-sky-400 uppercase font-semibold">
              <Compass className="w-4 h-4" /> TRAVEL
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide">I LOVE TO TRAVEL AND EXPLORE.</h3>
            <p className="text-xs font-mono text-sky-300/80 tracking-wider uppercase font-semibold">
              New places. New roads. New experiences.
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              There is something about stepping away from the familiar and discovering somewhere new that I never get tired of.
            </p>
          </div>

          <div className="w-full h-px bg-gradient-to-r from-slate-800 via-slate-700 to-transparent my-2" />

          {/* FOOTER STATEMENT */}
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm space-y-3">
            <h4 className="text-sm sm:text-base font-mono font-bold tracking-wider text-pink-300 uppercase">
              DIFFERENT WORLDS. DIFFERENT STORIES. SAME CURIOSITY.
            </h4>
            <div className="flex flex-wrap gap-2 text-xs font-mono text-slate-400 tracking-widest uppercase">
              <span>ANIME</span>
              <span>&bull;</span>
              <span>CINEMA</span>
              <span>&bull;</span>
              <span>SERIES</span>
              <span>&bull;</span>
              <span>TRAVEL</span>
            </div>
          </div>

        </motion.div>

        {/* RIGHT COLUMN: Top-to-Bottom InfiniteSpiral Animation Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:col-span-5 h-[650px] sm:h-[800px] lg:h-full lg:min-h-[950px] w-full rounded-3xl border border-slate-800/80 bg-slate-950/40 backdrop-blur-md overflow-hidden relative shadow-2xl shadow-purple-950/20 flex items-center justify-center self-stretch"
        >
          <InfiniteSpiral
            items={spiralImages}
            animationMode="all"
            speed={0.45}
            radius={190}
            cardWidth={135}
            cardHeight={135}
            verticalSpacing={85}
            perspective={1000}
            cardRadius={16}
            centerScale={1.22}
            edgeBlur={3}
            edgeFade={0.2}
            cardsPerTurn={6}
            pauseOnHover
          />
        </motion.div>

      </div>
    </section>
  );
};

export default BeyondCodePage;
