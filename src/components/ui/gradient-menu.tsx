import React from 'react';
import { 
  IoHomeOutline, 
  IoPersonOutline, 
  IoCodeSlashOutline, 
  IoFolderOpenOutline, 
  IoBriefcaseOutline, 
  IoTrophyOutline, 
  IoMailOutline,
  IoVideocamOutline,
  IoCameraOutline,
  IoShareSocialOutline,
  IoHeartOutline 
} from 'react-icons/io5';

export type PageId = 'home' | 'about' | 'skills' | 'projects' | 'experience' | 'achievements' | 'contact' | 'journey' | 'beyond-code';

export interface GradientMenuItem {
  id?: PageId;
  title: string;
  icon: React.ReactNode;
  gradientFrom: string;
  gradientTo: string;
}

// Default items provided in component specification
export const defaultMenuItems: GradientMenuItem[] = [
  { title: 'Home', icon: <IoHomeOutline />, gradientFrom: '#a955ff', gradientTo: '#ea51ff' },
  { title: 'Video', icon: <IoVideocamOutline />, gradientFrom: '#56CCF2', gradientTo: '#2F80ED' },
  { title: 'Photo', icon: <IoCameraOutline />, gradientFrom: '#FF9966', gradientTo: '#FF5E62' },
  { title: 'Share', icon: <IoShareSocialOutline />, gradientFrom: '#80FF72', gradientTo: '#7EE8FA' },
  { title: 'Tym', icon: <IoHeartOutline />, gradientFrom: '#ffa9c6', gradientTo: '#f434e2' }
];

// Portfolio Dock navigation items
export const portfolioMenuItems: GradientMenuItem[] = [
  { id: 'home', title: 'Home', icon: <IoHomeOutline />, gradientFrom: '#a955ff', gradientTo: '#ea51ff' },
  { id: 'about', title: 'About', icon: <IoPersonOutline />, gradientFrom: '#56CCF2', gradientTo: '#2F80ED' },
  { id: 'skills', title: 'Skills', icon: <IoCodeSlashOutline />, gradientFrom: '#FF9966', gradientTo: '#FF5E62' },
  { id: 'projects', title: 'Projects', icon: <IoFolderOpenOutline />, gradientFrom: '#80FF72', gradientTo: '#7EE8FA' },
  { id: 'experience', title: 'Exp', icon: <IoBriefcaseOutline />, gradientFrom: '#ffa9c6', gradientTo: '#f434e2' },
  { id: 'achievements', title: 'Awards', icon: <IoTrophyOutline />, gradientFrom: '#FFD700', gradientTo: '#FFA500' },
  { id: 'contact', title: 'Contact', icon: <IoMailOutline />, gradientFrom: '#00F2FE', gradientTo: '#4FACFE' }
];

interface GradientMenuProps {
  items?: GradientMenuItem[];
  activePage?: PageId;
  onSelectPage?: (page: PageId) => void;
  className?: string;
  isDock?: boolean;
}

export default function GradientMenu({
  items,
  activePage,
  onSelectPage,
  className = '',
  isDock = false,
}: GradientMenuProps) {
  const menuItemsToRender = items || (onSelectPage || isDock ? portfolioMenuItems : defaultMenuItems);

  const containerClasses = isDock
    ? `fixed bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-50 pointer-events-auto px-2.5 py-2 sm:px-3.5 sm:py-2.5 rounded-full bg-slate-950/85 backdrop-blur-2xl border border-slate-800/80 shadow-[0_15px_35px_rgba(0,0,0,0.6)] ${className}`
    : `flex justify-center items-center ${className}`;

  return (
    <div className={containerClasses}>
      <ul className="flex items-center gap-1.5 sm:gap-2.5 md:gap-3">
        {menuItemsToRender.map((item, idx) => {
          const { title, icon, gradientFrom, gradientTo, id } = item;
          const isActive = activePage && id && activePage === id;

          return (
            <li
              key={id || idx}
              onClick={() => {
                if (id && onSelectPage) {
                  onSelectPage(id);
                }
              }}
              style={{ '--gradient-from': gradientFrom, '--gradient-to': gradientTo } as React.CSSProperties}
              className={`relative w-[40px] h-[40px] sm:w-[46px] sm:h-[46px] md:w-[48px] md:h-[48px] bg-slate-900 border border-slate-800/90 shadow-md rounded-full flex items-center justify-center transform-gpu transition-all duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] hover:w-[110px] sm:hover:w-[130px] md:hover:w-[145px] hover:shadow-lg group cursor-pointer ${
                isActive ? 'ring-2 ring-offset-2 ring-offset-slate-950 ring-sky-400 scale-105' : 'hover:scale-[1.03]'
              }`}
            >
              {/* Active dot indicator */}
              {isActive && (
                <span className="absolute -top-1 w-1.5 h-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8] z-30 animate-pulse" />
              )}

              {/* Gradient background on hover */}
              <span className="absolute inset-0 rounded-full bg-[linear-gradient(45deg,var(--gradient-from),var(--gradient-to))] opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"></span>
              
              {/* Soft blur glow */}
              <span className="absolute top-[6px] inset-x-0 h-full rounded-full bg-[linear-gradient(45deg,var(--gradient-from),var(--gradient-to))] blur-[10px] opacity-0 -z-10 transition-opacity duration-300 ease-out group-hover:opacity-40"></span>

              {/* Icon */}
              <span className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] group-hover:scale-0">
                <span className="text-lg sm:text-xl text-slate-300 group-hover:text-white transition-colors duration-200">{icon}</span>
              </span>

              {/* Title */}
              <span className="absolute text-white uppercase tracking-wider text-[11px] sm:text-xs font-semibold transition-transform duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] scale-0 group-hover:scale-100 delay-75 z-10 whitespace-nowrap drop-shadow">
                {title}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
