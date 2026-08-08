import React, { useState, useRef, useEffect } from 'react';
import { useOS } from '../../context/OSContext';
import { WindowState } from '../../types/os';
import { Layers, Check, Maximize2, Minimize2, MoreHorizontal } from 'lucide-react';

interface WindowFrameProps {
  windowState: WindowState;
  children: React.ReactNode;
}

export const WindowFrame: React.FC<WindowFrameProps> = ({ windowState, children }) => {
  const {
    closeWindow,
    minimizeWindow,
    toggleMaximizeWindow,
    focusWindow,
    updateWindowRect,
    tileWindow,
    spaces,
    moveWindowToSpace,
    activeSpaceId
  } = useOS();

  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState<string | null>(null);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [initialPos, setInitialPos] = useState({ x: 0, y: 0 });
  const [initialSize, setInitialSize] = useState({ width: 0, height: 0 });

  // Snap preview overlay state
  const [snapPreview, setSnapPreview] = useState<'left' | 'right' | 'top' | null>(null);

  // Dropdown for Space assignment
  const [showSpaceMenu, setShowSpaceMenu] = useState(false);

  const frameRef = useRef<HTMLDivElement>(null);

  // Focus on click
  const handleMouseDown = () => {
    focusWindow(windowState.id);
  };

  // Header dragging start
  const handleHeaderMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button')) return; // Ignore traffic lights clicks
    if (windowState.isMaximized) return;

    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
    setInitialPos({ x: windowState.x, y: windowState.y });
  };

  // Resize handle start
  const handleResizeMouseDown = (e: React.MouseEvent, direction: string) => {
    e.stopPropagation();
    e.preventDefault();
    setIsResizing(direction);
    setDragStart({ x: e.clientX, y: e.clientY });
    setInitialPos({ x: windowState.x, y: windowState.y });
    setInitialSize({ width: windowState.width, height: windowState.height });
  };

  // Global mousemove and mouseup listeners for drag/resize
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const dx = e.clientX - dragStart.x;
        const dy = e.clientY - dragStart.y;
        const newX = Math.max(-windowState.width + 100, Math.min(window.innerWidth - 100, initialPos.x + dx));
        const newY = Math.max(30, Math.min(window.innerHeight - 80, initialPos.y + dy));

        // Edge snapping preview triggers
        if (e.clientX < 20) {
          setSnapPreview('left');
        } else if (e.clientX > window.innerWidth - 20) {
          setSnapPreview('right');
        } else if (e.clientY < 40) {
          setSnapPreview('top');
        } else {
          setSnapPreview(null);
        }

        updateWindowRect(windowState.id, {
          x: newX,
          y: newY,
          width: windowState.width,
          height: windowState.height,
        });
      } else if (isResizing) {
        const dx = e.clientX - dragStart.x;
        const dy = e.clientY - dragStart.y;
        let newWidth = initialSize.width;
        let newHeight = initialSize.height;
        let newX = initialPos.x;
        let newY = initialPos.y;

        if (isResizing.includes('r')) newWidth = Math.max(300, initialSize.width + dx);
        if (isResizing.includes('b')) newHeight = Math.max(200, initialSize.height + dy);
        if (isResizing.includes('l')) {
          const w = Math.max(300, initialSize.width - dx);
          newX = initialPos.x + (initialSize.width - w);
          newWidth = w;
        }
        if (isResizing.includes('t')) {
          const h = Math.max(200, initialSize.height - dy);
          newY = Math.max(30, initialPos.y + (initialSize.height - h));
          newHeight = h;
        }

        updateWindowRect(windowState.id, {
          x: newX,
          y: newY,
          width: newWidth,
          height: newHeight,
        });
      }
    };

    const handleMouseUp = (e: MouseEvent) => {
      if (isDragging) {
        setIsDragging(false);
        if (snapPreview === 'left') {
          tileWindow(windowState.id, 'left');
        } else if (snapPreview === 'right') {
          tileWindow(windowState.id, 'right');
        } else if (snapPreview === 'top') {
          tileWindow(windowState.id, 'full');
        }
        setSnapPreview(null);
      }
      if (isResizing) {
        setIsResizing(null);
      }
    };

    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, dragStart, initialPos, initialSize, snapPreview, windowState]);

  // If window is minimized or not in active space (and not sticky on all spaces), do not render
  if (windowState.isMinimized) return null;
  if (!windowState.stickyOnAllSpaces && windowState.spaceId !== activeSpaceId) return null;

  return (
    <>
      {/* Edge Snapping Preview Rectangle */}
      {isDragging && snapPreview && (
        <div
          className={`fixed z-[9800] bg-blue-500/20 border-2 border-blue-400 rounded-2xl backdrop-blur-sm pointer-events-none transition-all duration-150 ${
            snapPreview === 'left'
              ? 'top-[30px] left-0 w-1/2 bottom-[70px]'
              : snapPreview === 'right'
              ? 'top-[30px] right-0 w-1/2 bottom-[70px]'
              : 'top-[30px] left-0 right-0 bottom-[70px]'
          }`}
        />
      )}

      {/* Main Window Frame */}
      <div
        ref={frameRef}
        onMouseDown={handleMouseDown}
        style={{
          transform: `translate3d(${windowState.x}px, ${windowState.y}px, 0)`,
          width: `${windowState.width}px`,
          height: `${windowState.height}px`,
          zIndex: windowState.zIndex,
        }}
        className={`fixed top-0 left-0 flex flex-col bg-[#fdfcfb] dark:bg-stone-900 backdrop-blur-2xl rounded-xl shadow-2xl border transition-shadow duration-150 overflow-hidden ${
          windowState.isFocused
            ? 'border-stone-300 dark:border-stone-700 ring-1 ring-stone-400/20 shadow-stone-900/20'
            : 'border-stone-200 dark:border-stone-800 opacity-95'
        }`}
      >
        {/* Header Titlebar */}
        <div
          onMouseDown={handleHeaderMouseDown}
          onDoubleClick={() => toggleMaximizeWindow(windowState.id)}
          className={`h-10 px-4 flex items-center justify-between select-none cursor-grab active:cursor-grabbing border-b transition-colors ${
            windowState.isFocused
              ? 'bg-[#edeae4] dark:bg-stone-800/90 border-stone-300 dark:border-stone-700/80 text-stone-700 dark:text-stone-200'
              : 'bg-[#edeae4]/70 dark:bg-stone-800/50 border-stone-200 dark:border-stone-800 text-stone-500'
          }`}
        >
          {/* Traffic Light Buttons */}
          <div className="flex items-center space-x-2 group/traffic">
            <button
              onClick={() => closeWindow(windowState.id)}
              className="w-3 h-3 rounded-full bg-[#ff5f57] border border-black/10 hover:brightness-90 flex items-center justify-center text-[8px] text-red-950 font-bold opacity-90 group-hover/traffic:opacity-100"
              title="Close (Cmd+W)"
            >
              <span className="hidden group-hover/traffic:inline">×</span>
            </button>
            <button
              onClick={() => minimizeWindow(windowState.id)}
              className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-black/10 hover:brightness-90 flex items-center justify-center text-[8px] text-amber-950 font-bold opacity-90 group-hover/traffic:opacity-100"
              title="Minimize (Cmd+M)"
            >
              <span className="hidden group-hover/traffic:inline">-</span>
            </button>
            <button
              onClick={() => toggleMaximizeWindow(windowState.id)}
              className="w-3 h-3 rounded-full bg-[#28c840] border border-black/10 hover:brightness-90 flex items-center justify-center text-[8px] text-emerald-950 font-bold opacity-90 group-hover/traffic:opacity-100"
              title="Zoom / Fullscreen"
            >
              <span className="hidden group-hover/traffic:inline">+</span>
            </button>
          </div>

          {/* Window Title */}
          <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate max-w-xs px-2">
            {windowState.title}
          </div>

          {/* Space Assignment Badge & Tiling Menu */}
          <div className="flex items-center space-x-2">
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowSpaceMenu((prev) => !prev);
                }}
                className="px-2 py-0.5 rounded text-[10px] font-medium bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-slate-600 dark:text-slate-300 flex items-center space-x-1"
                title="Assign window to space"
              >
                <Layers className="w-3 h-3" />
                <span>
                  {windowState.stickyOnAllSpaces
                    ? 'All Desktops'
                    : spaces.find((s) => s.id === windowState.spaceId)?.name || 'Desktop'}
                </span>
              </button>

              {showSpaceMenu && (
                <div
                  className="absolute right-0 top-6 w-44 bg-white/95 dark:bg-neutral-900/95 border border-neutral-200 dark:border-neutral-700 rounded-lg shadow-xl py-1 text-xs text-slate-900 dark:text-slate-100 z-[1000]"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="px-2.5 py-1 text-[10px] font-semibold text-neutral-400 uppercase">
                    Assign to Desktop
                  </div>
                  {spaces.map((sp) => (
                    <button
                      key={sp.id}
                      onClick={() => {
                        moveWindowToSpace(windowState.id, sp.id);
                        setShowSpaceMenu(false);
                      }}
                      className="w-full text-left px-2.5 py-1 hover:bg-blue-600 hover:text-white flex items-center justify-between"
                    >
                      <span>{sp.name}</span>
                      {!windowState.stickyOnAllSpaces && windowState.spaceId === sp.id && (
                        <Check className="w-3.5 h-3.5" />
                      )}
                    </button>
                  ))}
                  <div className="my-1 border-t border-neutral-200 dark:border-neutral-700" />
                  <button
                    onClick={() => {
                      moveWindowToSpace(windowState.id, 'all');
                      setShowSpaceMenu(false);
                    }}
                    className="w-full text-left px-2.5 py-1 hover:bg-blue-600 hover:text-white flex items-center justify-between"
                  >
                    <span>All Desktops</span>
                    {windowState.stickyOnAllSpaces && <Check className="w-3.5 h-3.5" />}
                  </button>
                  <div className="my-1 border-t border-neutral-200 dark:border-neutral-700" />
                  <div className="px-2.5 py-1 text-[10px] font-semibold text-neutral-400 uppercase">
                    Tile Window
                  </div>
                  <button
                    onClick={() => {
                      tileWindow(windowState.id, 'left');
                      setShowSpaceMenu(false);
                    }}
                    className="w-full text-left px-2.5 py-1 hover:bg-blue-600 hover:text-white"
                  >
                    Tile Left Half
                  </button>
                  <button
                    onClick={() => {
                      tileWindow(windowState.id, 'right');
                      setShowSpaceMenu(false);
                    }}
                    className="w-full text-left px-2.5 py-1 hover:bg-blue-600 hover:text-white"
                  >
                    Tile Right Half
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Window Body Container */}
        <div className="flex-1 overflow-auto bg-[#fdfcfb] dark:bg-stone-950 text-stone-900 dark:text-stone-100 relative">
          {children}
        </div>

        {/* Resizing Handles (8 directions) */}
        {!windowState.isMaximized && (
          <>
            <div
              onMouseDown={(e) => handleResizeMouseDown(e, 'n')}
              className="absolute top-0 left-2 right-2 h-1.5 cursor-ns-resize"
            />
            <div
              onMouseDown={(e) => handleResizeMouseDown(e, 's')}
              className="absolute bottom-0 left-2 right-2 h-1.5 cursor-ns-resize"
            />
            <div
              onMouseDown={(e) => handleResizeMouseDown(e, 'e')}
              className="absolute top-2 bottom-2 right-0 w-1.5 cursor-ew-resize"
            />
            <div
              onMouseDown={(e) => handleResizeMouseDown(e, 'w')}
              className="absolute top-2 bottom-2 left-0 w-1.5 cursor-ew-resize"
            />
            <div
              onMouseDown={(e) => handleResizeMouseDown(e, 'nw')}
              className="absolute top-0 left-0 w-3 h-3 cursor-nwse-resize"
            />
            <div
              onMouseDown={(e) => handleResizeMouseDown(e, 'ne')}
              className="absolute top-0 right-0 w-3 h-3 cursor-nesw-resize"
            />
            <div
              onMouseDown={(e) => handleResizeMouseDown(e, 'sw')}
              className="absolute bottom-0 left-0 w-3 h-3 cursor-nesw-resize"
            />
            <div
              onMouseDown={(e) => handleResizeMouseDown(e, 'se')}
              className="absolute bottom-0 right-0 w-3 h-3 cursor-nwse-resize"
            />
          </>
        )}
      </div>
    </>
  );
};
