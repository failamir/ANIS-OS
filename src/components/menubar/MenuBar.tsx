import React, { useState, useEffect, useRef } from 'react';
import { useOS } from '../../context/OSContext';
import { APPS_REGISTRY } from '../../data/initialData';
import { 
  Wifi, 
  Battery, 
  Search, 
  Sliders, 
  Volume2, 
  Bluetooth, 
  Sparkles, 
  Layers, 
  Plus, 
  Power, 
  Lock, 
  RotateCcw, 
  Check, 
  ChevronRight,
  Monitor
} from 'lucide-react';

export const MenuBar: React.FC = () => {
  const {
    spaces,
    activeSpaceId,
    setActiveSpaceId,
    addSpace,
    removeSpace,
    windows,
    activeWindowId,
    openApp,
    closeWindow,
    toggleMaximizeWindow,
    minimizeWindow,
    toggleSpotlight,
    toggleControlCenter,
    toggleNotificationCenter,
    toggleMissionControl,
    toggleCalendar,
    isCalendarOpen,
    settings,
    updateSettings,
    showToast
  } = useOS();

  const [timeString, setTimeString] = useState('');
  const [dateString, setDateString] = useState('');

  // Active Dropdowns
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true }));
      setDateString(now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Active window and app metadata
  const activeWin = windows.find((w) => w.id === activeWindowId);
  const activeAppMeta = activeWin ? APPS_REGISTRY[activeWin.appId] : APPS_REGISTRY.finder;
  const activeAppName = activeAppMeta?.title || 'Finder';

  const toggleMenu = (name: string) => {
    setActiveMenu((prev) => (prev === name ? null : name));
  };

  // Get current active space object
  const currentSpaceObj = spaces.find((s) => s.id === activeSpaceId) || spaces[0];

  return (
    <div
      ref={menuRef}
      className="fixed top-0 left-0 right-0 h-[30px] z-[9999] select-none flex items-center justify-between px-3 text-xs font-medium text-[#4a4636] dark:text-stone-200 bg-white/40 dark:bg-stone-900/40 backdrop-blur-md border-b border-white/20 dark:border-white/10 shadow-sm"
    >
      {/* Left Menu Section */}
      <div className="flex items-center space-x-1 sm:space-x-2">
        {/* Apple Menu */}
        <div className="relative">
          <button
            id="apple-menu-btn"
            onClick={() => toggleMenu('apple')}
            className={`px-2 py-1 rounded transition-colors flex items-center hover:bg-black/10 dark:hover:bg-white/15 ${
              activeMenu === 'apple' ? 'bg-black/15 dark:bg-white/20' : ''
            }`}
          >
            <span className="text-sm font-bold"></span>
          </button>

          {activeMenu === 'apple' && (
            <div className="absolute left-0 top-7 w-56 bg-white/80 dark:bg-neutral-900/90 backdrop-blur-2xl border border-neutral-200 dark:border-neutral-700/60 rounded-lg shadow-2xl py-1 text-slate-900 dark:text-slate-100 z-[10000] animate-in fade-in duration-100">
              <button
                onClick={() => {
                  setActiveMenu(null);
                  openApp('settings');
                }}
                className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white flex items-center justify-between group rounded-sm"
              >
                <span>About This Mac</span>
              </button>
              <button
                onClick={() => {
                  setActiveMenu(null);
                  openApp('settings');
                }}
                className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white flex items-center justify-between group rounded-sm"
              >
                <span>System Settings...</span>
              </button>
              <div className="my-1 border-t border-neutral-200 dark:border-neutral-700/60" />
              <button
                onClick={() => {
                  setActiveMenu(null);
                  toggleMissionControl();
                }}
                className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white flex items-center justify-between rounded-sm"
              >
                <span>Mission Control (F3)</span>
              </button>
              <button
                onClick={() => {
                  setActiveMenu(null);
                  openApp('safari');
                }}
                className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white flex items-center justify-between rounded-sm"
              >
                <span>App Store...</span>
              </button>
              <div className="my-1 border-t border-neutral-200 dark:border-neutral-700/60" />
              <button
                onClick={() => {
                  setActiveMenu(null);
                  showToast('Mac is put to sleep');
                }}
                className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white flex items-center justify-between rounded-sm"
              >
                <span>Sleep</span>
              </button>
              <button
                onClick={() => {
                  setActiveMenu(null);
                  showToast('System Restarting...');
                }}
                className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white flex items-center justify-between rounded-sm"
              >
                <span>Restart...</span>
              </button>
              <button
                onClick={() => {
                  setActiveMenu(null);
                  showToast('Shutting down macOS...');
                }}
                className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white flex items-center justify-between rounded-sm text-red-500 hover:text-white"
              >
                <span>Shut Down...</span>
              </button>
            </div>
          )}
        </div>

        {/* Active App Title */}
        <div className="relative">
          <button
            id="app-menu-btn"
            onClick={() => toggleMenu('activeApp')}
            className={`px-2 py-1 rounded font-bold transition-colors hover:bg-black/10 dark:hover:bg-white/15 ${
              activeMenu === 'activeApp' ? 'bg-black/15 dark:bg-white/20' : ''
            }`}
          >
            {activeAppName}
          </button>

          {activeMenu === 'activeApp' && (
            <div className="absolute left-0 top-7 w-48 bg-white/80 dark:bg-neutral-900/90 backdrop-blur-2xl border border-neutral-200 dark:border-neutral-700/60 rounded-lg shadow-2xl py-1 text-slate-900 dark:text-slate-100 z-[10000]">
              <button
                onClick={() => {
                  setActiveMenu(null);
                  openApp(activeAppMeta.id);
                }}
                className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded-sm"
              >
                About {activeAppName}
              </button>
              <div className="my-1 border-t border-neutral-200 dark:border-neutral-700/60" />
              <button
                onClick={() => {
                  setActiveMenu(null);
                  openApp('settings');
                }}
                className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded-sm"
              >
                Preferences...
              </button>
              <div className="my-1 border-t border-neutral-200 dark:border-neutral-700/60" />
              <button
                onClick={() => {
                  setActiveMenu(null);
                  if (activeWin) closeWindow(activeWin.id);
                }}
                className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded-sm text-red-500 hover:text-white"
              >
                Quit {activeAppName}
              </button>
            </div>
          )}
        </div>

        {/* Contextual App Menu Items */}
        <div className="hidden md:flex items-center space-x-1 text-slate-700 dark:text-slate-200">
          <div className="relative">
            <button
              onClick={() => toggleMenu('file')}
              className="px-2 py-1 rounded hover:bg-black/10 dark:hover:bg-white/15"
            >
              File
            </button>
            {activeMenu === 'file' && (
              <div className="absolute left-0 top-7 w-48 bg-white/80 dark:bg-neutral-900/90 backdrop-blur-2xl border border-neutral-200 dark:border-neutral-700/60 rounded-lg shadow-2xl py-1 z-[10000]">
                <button
                  onClick={() => {
                    setActiveMenu(null);
                    openApp(activeAppMeta.id);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded-sm"
                >
                  New Window
                </button>
                <button
                  onClick={() => {
                    setActiveMenu(null);
                    if (activeWin) closeWindow(activeWin.id);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded-sm"
                >
                  Close Window
                </button>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => toggleMenu('edit')}
              className="px-2 py-1 rounded hover:bg-black/10 dark:hover:bg-white/15"
            >
              Edit
            </button>
            {activeMenu === 'edit' && (
              <div className="absolute left-0 top-7 w-40 bg-white/80 dark:bg-neutral-900/90 backdrop-blur-2xl border border-neutral-200 dark:border-neutral-700/60 rounded-lg shadow-2xl py-1 z-[10000]">
                <button
                  onClick={() => {
                    setActiveMenu(null);
                    showToast('Copied to clipboard');
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded-sm"
                >
                  Copy
                </button>
                <button
                  onClick={() => {
                    setActiveMenu(null);
                    showToast('Pasted content');
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded-sm"
                >
                  Paste
                </button>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => toggleMenu('window')}
              className="px-2 py-1 rounded hover:bg-black/10 dark:hover:bg-white/15"
            >
              Window
            </button>
            {activeMenu === 'window' && (
              <div className="absolute left-0 top-7 w-52 bg-white/80 dark:bg-neutral-900/90 backdrop-blur-2xl border border-neutral-200 dark:border-neutral-700/60 rounded-lg shadow-2xl py-1 z-[10000]">
                <button
                  onClick={() => {
                    setActiveMenu(null);
                    if (activeWin) minimizeWindow(activeWin.id);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded-sm"
                >
                  Minimize
                </button>
                <button
                  onClick={() => {
                    setActiveMenu(null);
                    if (activeWin) toggleMaximizeWindow(activeWin.id);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded-sm"
                >
                  Zoom / Maximize
                </button>
                <div className="my-1 border-t border-neutral-200 dark:border-neutral-700/60" />
                <div className="px-3 py-1 text-[10px] font-semibold uppercase text-neutral-400">
                  Move to Space
                </div>
                {spaces.map((sp) => (
                  <button
                    key={sp.id}
                    onClick={() => {
                      setActiveMenu(null);
                      if (activeWin) {
                        useOS().moveWindowToSpace(activeWin.id, sp.id);
                      }
                    }}
                    className="w-full text-left px-3 py-1 hover:bg-blue-600 hover:text-white rounded-sm text-xs flex items-center justify-between"
                  >
                    <span>{sp.name}</span>
                    {activeWin?.spaceId === sp.id && <Check className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => toggleMenu('help')}
              className="px-2 py-1 rounded hover:bg-black/10 dark:hover:bg-white/15"
            >
              Help
            </button>
            {activeMenu === 'help' && (
              <div className="absolute left-0 top-7 w-52 bg-white/80 dark:bg-neutral-900/90 backdrop-blur-2xl border border-neutral-200 dark:border-neutral-700/60 rounded-lg shadow-2xl py-1 z-[10000]">
                <button
                  onClick={() => {
                    setActiveMenu(null);
                    openApp('notes');
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded-sm"
                >
                  macOS Quick Start Guide
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right System Status Tray */}
      <div className="flex items-center space-x-1 sm:space-x-2 text-slate-700 dark:text-slate-200">
        {/* Virtual Desktop (Spaces) Switcher Indicator */}
        <div className="relative">
          <button
            id="spaces-switcher-btn"
            onClick={() => toggleMenu('spaces')}
            className={`px-2 py-0.5 rounded-full border text-[11px] font-semibold flex items-center space-x-1 transition-colors ${
              activeMenu === 'spaces'
                ? 'bg-blue-600 text-white border-blue-500'
                : 'bg-black/5 dark:bg-white/10 border-black/10 dark:border-white/15 hover:bg-black/10 dark:hover:bg-white/20'
            }`}
            title="Virtual Desktops Switcher"
          >
            <Layers className="w-3 h-3 text-blue-500 dark:text-blue-400" />
            <span>{currentSpaceObj.name}</span>
          </button>

          {activeMenu === 'spaces' && (
            <div className="absolute right-0 top-7 w-56 bg-white/85 dark:bg-neutral-900/90 backdrop-blur-2xl border border-neutral-200 dark:border-neutral-700/60 rounded-xl shadow-2xl p-1.5 text-slate-900 dark:text-slate-100 z-[10000]">
              <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-neutral-400 flex items-center justify-between">
                <span>Virtual Desktops</span>
                <button
                  onClick={() => {
                    addSpace();
                  }}
                  className="p-1 rounded hover:bg-black/10 dark:hover:bg-white/20 text-blue-500 flex items-center space-x-1"
                  title="Add new Desktop Space"
                >
                  <Plus className="w-3 h-3" />
                  <span className="text-[10px]">Add Space</span>
                </button>
              </div>
              <div className="my-1 border-t border-neutral-200 dark:border-neutral-700/60" />

              {spaces.map((sp) => {
                const spaceWins = windows.filter((w) => w.spaceId === sp.id || w.stickyOnAllSpaces);
                const isCurrent = sp.id === activeSpaceId;
                return (
                  <div
                    key={sp.id}
                    className={`w-full px-2 py-1.5 rounded-lg flex items-center justify-between transition-all cursor-pointer ${
                      isCurrent
                        ? 'bg-blue-600 text-white font-semibold'
                        : 'hover:bg-black/5 dark:hover:bg-white/10'
                    }`}
                    onClick={() => {
                      setActiveSpaceId(sp.id);
                      setActiveMenu(null);
                    }}
                  >
                    <div className="flex items-center space-x-2">
                      <Monitor className="w-3.5 h-3.5" />
                      <span>{sp.name}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <span className="text-[10px] opacity-80">
                        {spaceWins.length} {spaceWins.length === 1 ? 'win' : 'wins'}
                      </span>
                      {spaces.length > 1 && !isCurrent && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeSpace(sp.id);
                          }}
                          className="p-0.5 rounded hover:bg-red-500 hover:text-white text-neutral-400"
                          title="Delete Desktop Space"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}

              <div className="my-1 border-t border-neutral-200 dark:border-neutral-700/60" />
              <button
                onClick={() => {
                  setActiveMenu(null);
                  toggleMissionControl();
                }}
                className="w-full text-left px-2.5 py-1.5 text-xs text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded-lg flex items-center justify-between"
              >
                <span>Mission Control Overview (F3)</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Wi-Fi Icon */}
        <button
          onClick={() => toggleMenu('wifi')}
          className="p-1 rounded hover:bg-black/10 dark:hover:bg-white/15"
          title="Wi-Fi"
        >
          <Wifi className={`w-3.5 h-3.5 ${settings.wifiEnabled ? 'text-blue-500' : 'opacity-40'}`} />
        </button>

        {/* Bluetooth Icon */}
        <button
          onClick={() => toggleMenu('bluetooth')}
          className="p-1 rounded hover:bg-black/10 dark:hover:bg-white/15 hidden sm:block"
          title="Bluetooth"
        >
          <Bluetooth className={`w-3.5 h-3.5 ${settings.bluetoothEnabled ? 'text-blue-500' : 'opacity-40'}`} />
        </button>

        {/* Battery */}
        <button
          onClick={() => toggleMenu('battery')}
          className="p-1 rounded hover:bg-black/10 dark:hover:bg-white/15 flex items-center space-x-1"
          title="Battery: 100%"
        >
          <Battery className="w-4 h-4 text-green-500" />
          <span className="text-[10px] hidden md:inline">100%</span>
        </button>

        {/* Spotlight Search */}
        <button
          id="spotlight-btn"
          onClick={toggleSpotlight}
          className="p-1 rounded hover:bg-black/10 dark:hover:bg-white/15"
          title="Spotlight Search (Cmd+Space)"
        >
          <Search className="w-3.5 h-3.5" />
        </button>

        {/* Control Center Toggle */}
        <button
          id="control-center-btn"
          onClick={toggleControlCenter}
          className="p-1 rounded hover:bg-black/10 dark:hover:bg-white/15"
          title="Control Center"
        >
          <Sliders className="w-3.5 h-3.5" />
        </button>

        {/* Time and Date */}
        <button
          id="clock-btn"
          onClick={toggleCalendar}
          className={`px-2 py-0.5 rounded transition-colors hover:bg-black/10 dark:hover:bg-white/15 ${
            isCalendarOpen ? 'bg-black/15 dark:bg-white/20' : ''
          }`}
        >
          <span>{dateString}</span> <span className="font-semibold">{timeString}</span>
        </button>
      </div>
    </div>
  );
};
