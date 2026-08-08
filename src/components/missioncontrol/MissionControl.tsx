import React, { useState } from 'react';
import { useOS } from '../../context/OSContext';
import { APPS_REGISTRY } from '../../data/initialData';
import { Plus, Trash2, Monitor, X, Layers } from 'lucide-react';

export const MissionControl: React.FC = () => {
  const {
    spaces,
    activeSpaceId,
    setActiveSpaceId,
    addSpace,
    removeSpace,
    windows,
    focusWindow,
    moveWindowToSpace,
    isMissionControlOpen,
    toggleMissionControl
  } = useOS();

  const [draggedWindowId, setDraggedWindowId] = useState<string | null>(null);

  if (!isMissionControlOpen) return null;

  // Filter windows in current selected space or all
  const activeSpaceWindows = windows.filter(
    (w) => !w.isMinimized && (w.spaceId === activeSpaceId || w.stickyOnAllSpaces)
  );

  return (
    <div
      className="fixed inset-0 z-[9950] bg-slate-900/80 backdrop-blur-2xl flex flex-col justify-between p-6 select-none animate-in fade-in duration-200"
      onClick={() => toggleMissionControl()}
    >
      {/* Top Section: Spaces Desktop Bar */}
      <div
        className="w-full max-w-5xl mx-auto bg-[#f4f1ea]/90 dark:bg-stone-900/90 border border-stone-300 dark:border-stone-700 rounded-2xl p-3 backdrop-blur-xl shadow-2xl flex items-center justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center space-x-3 overflow-x-auto py-1">
          {spaces.map((sp, idx) => {
            const isSelected = sp.id === activeSpaceId;
            const spaceWins = windows.filter((w) => w.spaceId === sp.id || w.stickyOnAllSpaces);

            return (
              <div
                key={sp.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (draggedWindowId) {
                    moveWindowToSpace(draggedWindowId, sp.id);
                    setDraggedWindowId(null);
                  }
                }}
                onClick={() => setActiveSpaceId(sp.id)}
                className={`group relative flex-shrink-0 w-44 h-24 rounded-lg border-2 transition-all cursor-pointer p-2 flex flex-col justify-between overflow-hidden shadow-sm ${
                  isSelected
                    ? 'border-amber-600 bg-stone-300/60 dark:bg-stone-800/80 shadow-md ring-1 ring-amber-600/40'
                    : 'border-stone-400/80 dark:border-stone-700 bg-stone-200/50 dark:bg-stone-800/40 hover:bg-stone-200 dark:hover:bg-stone-800'
                }`}
              >
                {/* Space Title */}
                <div className="flex items-center justify-between text-xs font-semibold text-stone-800 dark:text-stone-200">
                  <div className="flex items-center space-x-1">
                    <Monitor className="w-3.5 h-3.5 text-amber-700 dark:text-amber-500" />
                    <span>{sp.name}</span>
                  </div>
                  {spaces.length > 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeSpace(sp.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 p-0.5 rounded hover:bg-red-500 text-stone-500 hover:text-white transition-opacity"
                      title="Remove Desktop"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Miniature Windows Layout Representation */}
                <div className="w-full h-12 bg-black/30 rounded border border-white/10 p-1 grid grid-cols-2 gap-1 overflow-hidden">
                  {spaceWins.slice(0, 4).map((w) => (
                    <div
                      key={w.id}
                      className="bg-blue-500/40 border border-blue-400/50 rounded text-[8px] text-white p-0.5 truncate"
                    >
                      {w.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Add Space Button */}
          <button
            onClick={() => addSpace()}
            className="flex-shrink-0 w-28 h-24 rounded-xl border-2 border-dashed border-white/30 hover:border-blue-400 bg-white/5 hover:bg-blue-500/10 transition-all flex flex-col items-center justify-center text-white space-y-1"
          >
            <Plus className="w-6 h-6 text-blue-400" />
            <span className="text-xs font-medium">Add Desktop</span>
          </button>
        </div>

        <button
          onClick={toggleMissionControl}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          title="Exit Mission Control"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Middle Section: Scaled Floating Windows Grid for Selected Space */}
      <div
        className="flex-1 w-full max-w-6xl mx-auto my-6 p-4 flex flex-wrap items-center justify-center gap-6 overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {activeSpaceWindows.length === 0 ? (
          <div className="text-center text-slate-300 my-auto flex flex-col items-center">
            <Layers className="w-12 h-12 text-slate-500 mb-2 stroke-[1.5]" />
            <h3 className="text-lg font-semibold">No Open Windows on this Desktop</h3>
            <p className="text-sm text-slate-400">
              Open apps from the Dock or drag windows here from other spaces.
            </p>
          </div>
        ) : (
          activeSpaceWindows.map((win) => {
            const app = APPS_REGISTRY[win.appId];
            return (
              <div
                key={win.id}
                draggable
                onDragStart={() => setDraggedWindowId(win.id)}
                onClick={() => {
                  focusWindow(win.id);
                  toggleMissionControl();
                }}
                className="group relative w-72 h-48 bg-slate-900/90 border border-slate-700/80 rounded-xl shadow-2xl p-2 flex flex-col justify-between hover:scale-105 hover:border-blue-500 transition-all cursor-pointer hover:ring-2 hover:ring-blue-500/50"
              >
                {/* Header */}
                <div className="flex items-center justify-between pb-1 border-b border-slate-800">
                  <span className="text-xs font-semibold text-white truncate">{win.title}</span>
                  <span className="text-[10px] bg-blue-500/30 text-blue-300 px-2 py-0.5 rounded-full font-medium">
                    {app?.title}
                  </span>
                </div>

                {/* Simulated Content Card */}
                <div className="flex-1 my-1 bg-black/40 rounded border border-white/5 p-3 flex flex-col justify-center items-center text-slate-400 text-center">
                  <span className="text-xs font-medium text-slate-200">{win.title}</span>
                  <span className="text-[10px] text-slate-400 mt-1">
                    Drag this card to any Space thumbnail at the top to move it!
                  </span>
                </div>

                {/* Footer instructions */}
                <div className="text-[10px] text-slate-400 text-center">Click to Focus</div>
              </div>
            );
          })
        )}
      </div>

      {/* Bottom helper prompt */}
      <div className="text-center text-slate-400 text-xs">
        Press <span className="font-semibold text-white">Esc</span> or click empty space to exit
        Mission Control
      </div>
    </div>
  );
};
