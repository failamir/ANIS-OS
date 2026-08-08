import React, { useState } from 'react';
import { useOS } from '../../context/OSContext';
import { APPS_REGISTRY } from '../../data/initialData';
import {
  Folder,
  Compass,
  MessageSquare,
  FileText,
  Terminal,
  Music,
  Image,
  Calculator,
  File,
  Settings,
  Trash2,
  Search,
  Sparkles
} from 'lucide-react';

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Folder,
  Compass,
  MessageSquare,
  FileText,
  Terminal,
  Music,
  Image,
  Calculator,
  File,
  Settings,
  Trash2,
  Sparkles
};

export const Launchpad: React.FC = () => {
  const { isLaunchpadOpen, setLaunchpadOpen, openApp } = useOS();
  const [searchQuery, setSearchQuery] = useState('');

  if (!isLaunchpadOpen) return null;

  const allApps = Object.values(APPS_REGISTRY).filter((a) => a.id !== 'trash');
  const filteredApps = allApps.filter((app) =>
    app.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-[9960] bg-slate-900/80 backdrop-blur-3xl flex flex-col items-center pt-16 pb-12 px-6 select-none animate-in fade-in duration-200"
      onClick={() => setLaunchpadOpen(false)}
    >
      {/* Search Input */}
      <div
        className="w-full max-w-sm mb-12 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search Launchpad"
          className="w-full bg-white/10 border border-white/20 rounded-full py-2 pl-9 pr-4 text-sm text-white placeholder:text-slate-400 outline-none focus:bg-white/20 transition-all text-center"
        />
      </div>

      {/* Grid of Apps */}
      <div
        className="w-full max-w-4xl grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-8 sm:gap-12"
        onClick={(e) => e.stopPropagation()}
      >
        {filteredApps.map((app) => {
          const IconComponent = ICON_MAP[app.iconName] || Folder;

          return (
            <button
              key={app.id}
              onClick={() => {
                setLaunchpadOpen(false);
                openApp(app.id);
              }}
              className="flex flex-col items-center space-y-2 group hover:scale-110 transition-transform duration-200"
            >
              <div
                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center shadow-2xl ${
                  app.id === 'finder'
                    ? 'bg-gradient-to-tr from-blue-600 via-sky-500 to-indigo-400 text-white'
                    : app.id === 'safari'
                    ? 'bg-gradient-to-tr from-sky-400 via-blue-500 to-indigo-600 text-white'
                    : app.id === 'messages'
                    ? 'bg-gradient-to-tr from-emerald-500 to-teal-600 text-white'
                    : app.id === 'terminal'
                    ? 'bg-neutral-900 border border-neutral-700 text-green-400 font-mono'
                    : app.id === 'music'
                    ? 'bg-gradient-to-tr from-rose-500 to-pink-600 text-white'
                    : app.id === 'notes'
                    ? 'bg-gradient-to-tr from-amber-400 to-amber-500 text-neutral-900'
                    : app.id === 'photos'
                    ? 'bg-gradient-to-tr from-amber-300 via-rose-400 to-violet-500 text-white'
                    : app.id === 'calculator'
                    ? 'bg-gradient-to-tr from-neutral-800 to-neutral-900 text-amber-500 border border-neutral-700'
                    : app.id === 'settings'
                    ? 'bg-gradient-to-tr from-slate-400 to-slate-600 text-slate-100'
                    : 'bg-gradient-to-tr from-slate-700 to-slate-900 text-slate-100'
                }`}
              >
                <IconComponent className="w-9 h-9 sm:w-11 sm:h-11 drop-shadow-md" />
              </div>
              <span className="text-xs font-medium text-white shadow-sm text-center">
                {app.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
