import React, { useState, useRef } from 'react';
import { useOS } from '../../context/OSContext';
import { APPS_REGISTRY } from '../../data/initialData';
import { AppId } from '../../types/os';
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

export const Dock: React.FC = () => {
  const {
    windows,
    activeWindowId,
    openApp,
    restoreWindow,
    minimizeWindow,
    closeWindow,
    settings,
    activeSpaceId,
    files
  } = useOS();

  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [contextMenuAppId, setContextMenuAppId] = useState<AppId | null>(null);
  const [contextMenuPos, setContextMenuPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const dockApps: AppId[] = [
    'finder',
    'safari',
    'messages',
    'notes',
    'terminal',
    'music',
    'photos',
    'calculator',
    'textedit',
    'settings',
  ];

  const trashFiles = files.filter((f) => f.parentId === 'f-trash');
  const minimizedWindows = windows.filter((w) => w.isMinimized);

  const handleContextMenu = (e: React.MouseEvent, appId: AppId) => {
    e.preventDefault();
    setContextMenuAppId(appId);
    setContextMenuPos({ x: e.clientX, y: e.clientY - 120 });
  };

  const getScale = (index: number) => {
    if (!settings.dockMagnification || hoverIndex === null) return 1;
    const distance = Math.abs(hoverIndex - index);
    if (distance === 0) return 1.35;
    if (distance === 1) return 1.18;
    if (distance === 2) return 1.08;
    return 1;
  };

  const isPositionBottom = settings.dockPosition === 'bottom';

  return (
    <div
      className={`fixed z-[9900] transition-all duration-300 flex items-center justify-center ${
        isPositionBottom
          ? 'bottom-2 left-0 right-0'
          : settings.dockPosition === 'left'
          ? 'left-2 top-1/2 -translate-y-1/2 flex-col'
          : 'right-2 top-1/2 -translate-y-1/2 flex-col'
      }`}
      onMouseLeave={() => setHoverIndex(null)}
    >
      {/* Floating Glass Dock Wrapper */}
      <div
        className={`px-3 py-2 rounded-2xl bg-white/40 dark:bg-stone-900/50 backdrop-blur-xl border border-white/40 dark:border-stone-700/50 shadow-xl flex items-center ${
          isPositionBottom ? 'flex-row space-x-2 sm:space-x-3' : 'flex-col space-y-3'
        }`}
      >
        {dockApps.map((appId, idx) => {
          const app = APPS_REGISTRY[appId];
          if (!app) return null;

          const IconComponent = ICON_MAP[app.iconName] || Folder;
          const isRunning = windows.some((w) => w.appId === appId);
          const isFocused = windows.some((w) => w.appId === appId && w.id === activeWindowId && !w.isMinimized);

          const scale = getScale(idx);

          return (
            <div
              key={appId}
              className="relative group flex flex-col items-center"
              onMouseEnter={() => setHoverIndex(idx)}
            >
              {/* Tooltip Label */}
              <div className="absolute -top-10 px-2.5 py-1 bg-black/80 dark:bg-white/90 text-white dark:text-black text-[11px] font-medium rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[10000]">
                {app.title}
              </div>

              {/* Icon Container */}
              <button
                onClick={() => openApp(appId)}
                onContextMenu={(e) => handleContextMenu(e, appId)}
                style={{ transform: `scale(${scale})` }}
                className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-150 ease-out relative group ${
                  appId === 'finder'
                    ? 'bg-gradient-to-tr from-blue-600 via-sky-500 to-indigo-400 text-white'
                    : appId === 'safari'
                    ? 'bg-gradient-to-tr from-sky-400 via-blue-500 to-indigo-600 text-white'
                    : appId === 'messages'
                    ? 'bg-gradient-to-tr from-emerald-500 to-teal-600 text-white'
                    : appId === 'terminal'
                    ? 'bg-neutral-900 border border-neutral-700 text-green-400 font-mono'
                    : appId === 'music'
                    ? 'bg-gradient-to-tr from-rose-500 to-pink-600 text-white'
                    : appId === 'notes'
                    ? 'bg-gradient-to-tr from-amber-400 to-amber-500 text-neutral-900'
                    : appId === 'photos'
                    ? 'bg-gradient-to-tr from-amber-300 via-rose-400 to-violet-500 text-white'
                    : appId === 'calculator'
                    ? 'bg-gradient-to-tr from-neutral-800 to-neutral-900 text-amber-500 border border-neutral-700'
                    : appId === 'settings'
                    ? 'bg-gradient-to-tr from-slate-400 to-slate-600 text-slate-100'
                    : 'bg-gradient-to-tr from-slate-700 to-slate-900 text-slate-100'
                }`}
              >
                <IconComponent className="w-6 h-6 sm:w-7 sm:h-7 drop-shadow-sm" />
              </button>

              {/* Running Light Dot */}
              {isRunning && (
                <div
                  className={`w-1.5 h-1.5 rounded-full mt-1 ${
                    isFocused ? 'bg-blue-500 dark:bg-blue-400 shadow-sm' : 'bg-slate-400 dark:bg-slate-500'
                  }`}
                />
              )}
            </div>
          );
        })}

        {/* Divider line before minimized windows / Trash */}
        <div
          className={`${
            isPositionBottom ? 'h-8 w-[1px]' : 'w-8 h-[1px]'
          } bg-black/15 dark:bg-white/20 mx-1`}
        />

        {/* Minimized Window Thumbnails in Dock */}
        {minimizedWindows.map((win) => {
          const app = APPS_REGISTRY[win.appId];
          const IconComponent = ICON_MAP[app?.iconName || 'Folder'] || Folder;

          return (
            <div key={win.id} className="relative group flex flex-col items-center">
              <div className="absolute -top-10 px-2.5 py-1 bg-black/80 text-white text-[10px] font-medium rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                {win.title} (Minimized)
              </div>
              <button
                onClick={() => restoreWindow(win.id)}
                className="w-11 h-11 rounded-xl bg-neutral-200 dark:bg-neutral-800 border-2 border-blue-500/80 p-1 flex items-center justify-center shadow-md hover:scale-110 transition-transform"
              >
                <IconComponent className="w-5 h-5 text-blue-500" />
              </button>
            </div>
          );
        })}

        {/* Trash Icon */}
        <div className="relative group flex flex-col items-center">
          <div className="absolute -top-10 px-2.5 py-1 bg-black/80 text-white text-[11px] font-medium rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
            Trash ({trashFiles.length} items)
          </div>
          <button
            onClick={() => openApp('trash')}
            onContextMenu={(e) => handleContextMenu(e, 'trash')}
            className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center transition-transform hover:scale-110 ${
              trashFiles.length > 0
                ? 'bg-gradient-to-tr from-slate-300 to-slate-400 text-slate-800 dark:from-slate-700 dark:to-slate-800 dark:text-slate-200'
                : 'bg-neutral-200/80 dark:bg-neutral-800/80 text-neutral-500'
            }`}
          >
            <Trash2 className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Dock Icon Context Menu */}
      {contextMenuAppId && (
        <div
          className="fixed z-[10000] w-48 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-2xl border border-neutral-200 dark:border-neutral-700 rounded-xl shadow-2xl py-1.5 text-xs text-slate-900 dark:text-slate-100"
          style={{ left: contextMenuPos.x, top: contextMenuPos.y }}
          onClick={() => setContextMenuAppId(null)}
        >
          <button
            onClick={() => openApp(contextMenuAppId)}
            className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white font-medium"
          >
            Open
          </button>
          <div className="my-1 border-t border-neutral-200 dark:border-neutral-700" />
          <button
            onClick={() => {
              const appWin = windows.find((w) => w.appId === contextMenuAppId);
              if (appWin) minimizeWindow(appWin.id);
            }}
            className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white"
          >
            Minimize
          </button>
          <button
            onClick={() => {
              const appWin = windows.find((w) => w.appId === contextMenuAppId);
              if (appWin) closeWindow(appWin.id);
            }}
            className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white text-red-500 hover:text-white"
          >
            Quit
          </button>
        </div>
      )}
    </div>
  );
};
