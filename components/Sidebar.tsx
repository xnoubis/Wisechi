import React from 'react';
import { Section } from '../types';
import { CHARTER_SECTIONS } from '../constants';
import { Scroll, Info, Scale, HeartHandshake } from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, onNavigate, isOpen, onClose }) => {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-stone-900/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Content */}
      <aside 
        className={`
          fixed top-0 left-0 z-50 h-screen w-80 bg-stone-100 border-r border-stone-200 
          transform transition-transform duration-300 ease-in-out lg:translate-x-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          flex flex-col
        `}
      >
        <div className="p-8 border-b border-stone-200 bg-stone-50">
          <div className="flex items-center gap-3 text-sage-800 mb-2">
            <Scroll className="w-6 h-6" />
            <h1 className="font-display text-xl font-bold tracking-tight">The Wise Child</h1>
          </div>
          <p className="text-xs text-stone-500 font-sans tracking-wide uppercase">Version 1.0 | Living Document</p>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1 scrollbar-hide">
          {CHARTER_SECTIONS.filter(s => s.title).map((section) => {
            const isActive = activeSection === section.id;
            
            // Icon selection logic purely for visuals
            let Icon = Info;
            if (section.title.includes("Article")) Icon = Scale;
            if (section.title.includes("Neighbor") || section.title.includes("Listening")) Icon = HeartHandshake;

            return (
              <button
                key={section.id}
                onClick={() => {
                  onNavigate(section.id);
                  if (window.innerWidth < 1024) onClose();
                }}
                className={`
                  w-full flex items-start text-left px-4 py-3 rounded-lg text-sm transition-all duration-200 group
                  ${isActive 
                    ? 'bg-sage-100 text-sage-900 font-semibold shadow-sm' 
                    : 'text-stone-600 hover:bg-stone-200/50 hover:text-stone-900'
                  }
                `}
              >
                <span className={`mt-0.5 mr-3 transition-colors ${isActive ? 'text-sage-600' : 'text-stone-400 group-hover:text-stone-500'}`}>
                  <Icon size={16} />
                </span>
                <span className="line-clamp-2 leading-relaxed">{section.title}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-stone-200 bg-stone-50 text-center text-xs text-stone-400">
          &copy; {new Date().getFullYear()} Independent Value
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
