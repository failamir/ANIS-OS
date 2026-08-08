import React, { useState } from 'react';
import { useOS } from '../../context/OSContext';
import { WALLPAPERS } from '../../data/initialData';
import { AccentColor, HotCornerAction } from '../../types/os';
import {
  Sun,
  Moon,
  Monitor,
  LayoutGrid,
  Sliders,
  Palette,
  Image as ImageIcon,
  MousePointer,
  Command,
  Check,
  CheckCircle2
} from 'lucide-react';

export const SettingsApp: React.FC = () => {
  const { settings, updateSettings, showToast } = useOS();
  const [activeTab, setActiveTab] = useState<'appearance' | 'wallpaper' | 'dock' | 'hotcorners' | 'shortcuts'>('appearance');

  const accentColors: Array<{ id: AccentColor; label: string; bgClass: string }> = [
    { id: 'blue', label: 'Blue', bgClass: 'bg-blue-500' },
    { id: 'purple', label: 'Purple', bgClass: 'bg-purple-500' },
    { id: 'pink', label: 'Pink', bgClass: 'bg-pink-500' },
    { id: 'red', label: 'Red', bgClass: 'bg-red-500' },
    { id: 'orange', label: 'Orange', bgClass: 'bg-orange-500' },
    { id: 'yellow', label: 'Yellow', bgClass: 'bg-amber-400' },
    { id: 'green', label: 'Green', bgClass: 'bg-emerald-500' },
    { id: 'graphite', label: 'Graphite', bgClass: 'bg-slate-600' },
  ];

  const hotCornerOptions: Array<{ id: HotCornerAction; label: string }> = [
    { id: 'none', label: '— None —' },
    { id: 'mission_control', label: 'Mission Control (F3)' },
    { id: 'launchpad', label: 'Launchpad' },
    { id: 'control_center', label: 'Control Center' },
  ];

  return (
    <div className="flex h-full w-full bg-white dark:bg-neutral-900 text-slate-800 dark:text-slate-100 select-none overflow-hidden">
      {/* Settings Left Sidebar */}
      <div className="w-52 bg-neutral-100/80 dark:bg-neutral-800/60 border-r border-neutral-200 dark:border-neutral-700/80 p-3 space-y-1">
        <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-2 px-2">
          System Preferences
        </div>

        <button
          onClick={() => setActiveTab('appearance')}
          className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center space-x-2.5 transition-colors ${
            activeTab === 'appearance' ? 'bg-blue-600 text-white shadow-sm' : 'hover:bg-neutral-200 dark:hover:bg-neutral-700/60'
          }`}
        >
          <Palette className="w-4 h-4" />
          <span>Appearance</span>
        </button>

        <button
          onClick={() => setActiveTab('wallpaper')}
          className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center space-x-2.5 transition-colors ${
            activeTab === 'wallpaper' ? 'bg-blue-600 text-white shadow-sm' : 'hover:bg-neutral-200 dark:hover:bg-neutral-700/60'
          }`}
        >
          <ImageIcon className="w-4 h-4" />
          <span>Wallpaper Gallery</span>
        </button>

        <button
          onClick={() => setActiveTab('dock')}
          className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center space-x-2.5 transition-colors ${
            activeTab === 'dock' ? 'bg-blue-600 text-white shadow-sm' : 'hover:bg-neutral-200 dark:hover:bg-neutral-700/60'
          }`}
        >
          <LayoutGrid className="w-4 h-4" />
          <span>Dock & Menu Bar</span>
        </button>

        <button
          onClick={() => setActiveTab('hotcorners')}
          className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center space-x-2.5 transition-colors ${
            activeTab === 'hotcorners' ? 'bg-blue-600 text-white shadow-sm' : 'hover:bg-neutral-200 dark:hover:bg-neutral-700/60'
          }`}
        >
          <MousePointer className="w-4 h-4" />
          <span>Hot Corners</span>
        </button>

        <button
          onClick={() => setActiveTab('shortcuts')}
          className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center space-x-2.5 transition-colors ${
            activeTab === 'shortcuts' ? 'bg-blue-600 text-white shadow-sm' : 'hover:bg-neutral-200 dark:hover:bg-neutral-700/60'
          }`}
        >
          <Command className="w-4 h-4" />
          <span>Shortcuts Guide</span>
        </button>
      </div>

      {/* Main Settings Panel */}
      <div className="flex-1 p-6 overflow-y-auto">
        {activeTab === 'appearance' && (
          <div className="max-w-xl space-y-6">
            <h2 className="text-lg font-bold border-b pb-2 border-neutral-200 dark:border-neutral-800">
              Appearance & Theme
            </h2>

            {/* Mode selection cards */}
            <div>
              <label className="text-xs font-semibold text-neutral-400 block mb-3">System Mode</label>
              <div className="grid grid-cols-2 gap-4">
                <div
                  onClick={() => updateSettings({ theme: 'light' })}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center space-x-3 ${
                    settings.theme === 'light'
                      ? 'border-blue-500 bg-blue-500/10 ring-2 ring-blue-500/30'
                      : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-400'
                  }`}
                >
                  <Sun className="w-6 h-6 text-amber-500" />
                  <div>
                    <div className="font-bold text-sm">Light Mode</div>
                    <div className="text-[10px] text-neutral-400">Bright macOS Canvas</div>
                  </div>
                </div>

                <div
                  onClick={() => updateSettings({ theme: 'dark' })}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center space-x-3 ${
                    settings.theme === 'dark'
                      ? 'border-blue-500 bg-blue-500/10 ring-2 ring-blue-500/30'
                      : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-400'
                  }`}
                >
                  <Moon className="w-6 h-6 text-purple-400" />
                  <div>
                    <div className="font-bold text-sm">Dark Mode</div>
                    <div className="text-[10px] text-neutral-400">Eye-safe Twilight Dark</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Accent Color Palette */}
            <div>
              <label className="text-xs font-semibold text-neutral-400 block mb-3">Accent Color</label>
              <div className="flex items-center space-x-3">
                {accentColors.map((color) => {
                  const isSelected = settings.accentColor === color.id;
                  return (
                    <button
                      key={color.id}
                      onClick={() => {
                        updateSettings({ accentColor: color.id });
                        showToast(`Accent color set to ${color.label}`);
                      }}
                      className={`w-7 h-7 rounded-full ${color.bgClass} flex items-center justify-center transition-transform hover:scale-110 ${
                        isSelected ? 'ring-2 ring-offset-2 ring-blue-500 scale-110' : ''
                      }`}
                      title={color.label}
                    >
                      {isSelected && <Check className="w-4 h-4 text-white drop-shadow-md" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'wallpaper' && (
          <div className="max-w-2xl space-y-6">
            <h2 className="text-lg font-bold border-b pb-2 border-neutral-200 dark:border-neutral-800">
              Desktop Wallpaper
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {WALLPAPERS.map((wp) => {
                const isSelected = settings.wallpaper === wp.url;
                return (
                  <div
                    key={wp.id}
                    onClick={() => {
                      updateSettings({ wallpaper: wp.url });
                      showToast(`Wallpaper changed to ${wp.name}`);
                    }}
                    className={`group relative rounded-2xl overflow-hidden border-2 cursor-pointer aspect-video shadow-lg transition-all ${
                      isSelected
                        ? 'border-blue-500 ring-2 ring-blue-500/40 scale-105'
                        : 'border-transparent hover:border-blue-400'
                    }`}
                  >
                    <img src={wp.thumbnail} alt={wp.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-2 flex items-end">
                      <span className="text-xs font-semibold text-white">{wp.name}</span>
                    </div>
                    {isSelected && (
                      <div className="absolute top-2 right-2 p-1 rounded-full bg-blue-600 text-white shadow-md">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'dock' && (
          <div className="max-w-xl space-y-6">
            <h2 className="text-lg font-bold border-b pb-2 border-neutral-200 dark:border-neutral-800">
              Dock Settings
            </h2>

            <div className="space-y-4">
              {/* Magnification toggle */}
              <div className="flex items-center justify-between p-3 bg-neutral-100 dark:bg-neutral-800/60 rounded-xl">
                <div>
                  <div className="text-xs font-semibold">Magnification</div>
                  <div className="text-[10px] text-neutral-400">Enlarge Dock icons on hover</div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.dockMagnification}
                  onChange={(e) => updateSettings({ dockMagnification: e.target.checked })}
                  className="w-4 h-4 accent-blue-500 cursor-pointer"
                />
              </div>

              {/* Dock Position */}
              <div className="p-3 bg-neutral-100 dark:bg-neutral-800/60 rounded-xl space-y-2">
                <div className="text-xs font-semibold">Position on Screen</div>
                <div className="flex items-center space-x-3 text-xs">
                  {(['bottom', 'left', 'right'] as const).map((pos) => (
                    <label key={pos} className="flex items-center space-x-1.5 cursor-pointer capitalize">
                      <input
                        type="radio"
                        name="dockPos"
                        checked={settings.dockPosition === pos}
                        onChange={() => updateSettings({ dockPosition: pos })}
                        className="accent-blue-500"
                      />
                      <span>{pos}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'hotcorners' && (
          <div className="max-w-xl space-y-6">
            <h2 className="text-lg font-bold border-b pb-2 border-neutral-200 dark:border-neutral-800">
              Hot Corners Configuration
            </h2>
            <p className="text-xs text-neutral-400">
              Move your mouse cursor to a corner of the screen to trigger quick system actions.
            </p>

            <div className="grid grid-cols-2 gap-4 bg-neutral-100 dark:bg-neutral-800/60 p-6 rounded-2xl border border-neutral-200 dark:border-neutral-700">
              {/* Top Left */}
              <div>
                <label className="text-[10px] font-bold uppercase text-neutral-400 block mb-1">
                  Top-Left Corner
                </label>
                <select
                  value={settings.hotCorners.topLeft}
                  onChange={(e: any) =>
                    updateSettings({
                      hotCorners: { ...settings.hotCorners, topLeft: e.target.value },
                    })
                  }
                  className="w-full bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 rounded-lg p-2 text-xs outline-none"
                >
                  {hotCornerOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Top Right */}
              <div>
                <label className="text-[10px] font-bold uppercase text-neutral-400 block mb-1">
                  Top-Right Corner
                </label>
                <select
                  value={settings.hotCorners.topRight}
                  onChange={(e: any) =>
                    updateSettings({
                      hotCorners: { ...settings.hotCorners, topRight: e.target.value },
                    })
                  }
                  className="w-full bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 rounded-lg p-2 text-xs outline-none"
                >
                  {hotCornerOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Bottom Left */}
              <div>
                <label className="text-[10px] font-bold uppercase text-neutral-400 block mb-1">
                  Bottom-Left Corner
                </label>
                <select
                  value={settings.hotCorners.bottomLeft}
                  onChange={(e: any) =>
                    updateSettings({
                      hotCorners: { ...settings.hotCorners, bottomLeft: e.target.value },
                    })
                  }
                  className="w-full bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 rounded-lg p-2 text-xs outline-none"
                >
                  {hotCornerOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Bottom Right */}
              <div>
                <label className="text-[10px] font-bold uppercase text-neutral-400 block mb-1">
                  Bottom-Right Corner
                </label>
                <select
                  value={settings.hotCorners.bottomRight}
                  onChange={(e: any) =>
                    updateSettings({
                      hotCorners: { ...settings.hotCorners, bottomRight: e.target.value },
                    })
                  }
                  className="w-full bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 rounded-lg p-2 text-xs outline-none"
                >
                  {hotCornerOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'shortcuts' && (
          <div className="max-w-xl space-y-6">
            <h2 className="text-lg font-bold border-b pb-2 border-neutral-200 dark:border-neutral-800">
              macOS Shortcuts
            </h2>

            <div className="divide-y divide-neutral-200 dark:divide-neutral-800 text-xs">
              <div className="py-2.5 flex items-center justify-between">
                <span>Spotlight Search</span>
                <span className="font-mono bg-neutral-200 dark:bg-neutral-800 px-2 py-0.5 rounded text-[11px]">
                  Cmd + Space / Search button
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span>Mission Control Overview</span>
                <span className="font-mono bg-neutral-200 dark:bg-neutral-800 px-2 py-0.5 rounded text-[11px]">
                  F3 Key / Space Indicator
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span>Switch Virtual Desktops</span>
                <span className="font-mono bg-neutral-200 dark:bg-neutral-800 px-2 py-0.5 rounded text-[11px]">
                  Ctrl + Left / Right Arrow
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span>Close Active Window</span>
                <span className="font-mono bg-neutral-200 dark:bg-neutral-800 px-2 py-0.5 rounded text-[11px]">
                  Cmd + W / Red Light
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span>Minimize Window to Dock</span>
                <span className="font-mono bg-neutral-200 dark:bg-neutral-800 px-2 py-0.5 rounded text-[11px]">
                  Cmd + M / Yellow Light
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
