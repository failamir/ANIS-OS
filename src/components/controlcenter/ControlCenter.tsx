import React from 'react';
import { useOS } from '../../context/OSContext';
import {
  Wifi,
  Bluetooth,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Radio,
  Bell,
  BellOff,
  Music,
  Play,
  Pause,
  SkipForward,
  Monitor,
  Sparkles,
  Calendar as CalendarIcon,
  CloudSun
} from 'lucide-react';

export const ControlCenter: React.FC = () => {
  const {
    isControlCenterOpen,
    setControlCenterOpen,
    isCalendarOpen,
    toggleCalendar,
    settings,
    updateSettings,
    openApp
  } = useOS();

  if (!isControlCenterOpen && !isCalendarOpen) return null;

  return (
    <>
      {/* Control Center Panel */}
      {isControlCenterOpen && (
        <div
          className="fixed top-9 right-3 z-[9995] w-80 bg-white/80 dark:bg-neutral-900/85 backdrop-blur-3xl border border-neutral-200 dark:border-neutral-700/80 rounded-2xl shadow-2xl p-3 text-slate-900 dark:text-slate-100 animate-in fade-in duration-150 select-none"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Toggles Grid */}
          <div className="grid grid-cols-2 gap-2 mb-3">
            {/* Network & Connectivity Block */}
            <div className="bg-neutral-100 dark:bg-neutral-800/60 p-2.5 rounded-xl flex flex-col space-y-2 border border-black/5 dark:border-white/10">
              <button
                onClick={() => updateSettings({ wifiEnabled: !settings.wifiEnabled })}
                className="flex items-center space-x-2 w-full text-left"
              >
                <div
                  className={`p-1.5 rounded-full ${
                    settings.wifiEnabled ? 'bg-blue-600 text-white' : 'bg-neutral-300 dark:bg-neutral-700 text-neutral-500'
                  }`}
                >
                  <Wifi className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="text-xs font-semibold">Wi-Fi</div>
                  <div className="text-[10px] text-neutral-500 dark:text-neutral-400 truncate">
                    {settings.wifiEnabled ? 'Apple-5G-Studio' : 'Off'}
                  </div>
                </div>
              </button>

              <button
                onClick={() => updateSettings({ bluetoothEnabled: !settings.bluetoothEnabled })}
                className="flex items-center space-x-2 w-full text-left"
              >
                <div
                  className={`p-1.5 rounded-full ${
                    settings.bluetoothEnabled
                      ? 'bg-blue-600 text-white'
                      : 'bg-neutral-300 dark:bg-neutral-700 text-neutral-500'
                  }`}
                >
                  <Bluetooth className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="text-xs font-semibold">Bluetooth</div>
                  <div className="text-[10px] text-neutral-500 dark:text-neutral-400">
                    {settings.bluetoothEnabled ? 'On' : 'Off'}
                  </div>
                </div>
              </button>

              <button className="flex items-center space-x-2 w-full text-left">
                <div className="p-1.5 rounded-full bg-blue-600 text-white">
                  <Radio className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="text-xs font-semibold">AirDrop</div>
                  <div className="text-[10px] text-neutral-500 dark:text-neutral-400">Everyone</div>
                </div>
              </button>
            </div>

            {/* Quick Actions Stack */}
            <div className="flex flex-col space-y-2">
              {/* Do Not Disturb */}
              <button
                onClick={() => updateSettings({ doNotDisturb: !settings.doNotDisturb })}
                className={`p-2.5 rounded-xl border flex items-center space-x-2 transition-colors ${
                  settings.doNotDisturb
                    ? 'bg-purple-600 text-white border-purple-500'
                    : 'bg-neutral-100 dark:bg-neutral-800/60 border-black/5 dark:border-white/10 hover:bg-neutral-200 dark:hover:bg-neutral-800'
                }`}
              >
                {settings.doNotDisturb ? (
                  <BellOff className="w-4 h-4" />
                ) : (
                  <Bell className="w-4 h-4 text-purple-500" />
                )}
                <div className="text-left">
                  <div className="text-xs font-semibold">Do Not Disturb</div>
                  <div className="text-[10px] opacity-80">
                    {settings.doNotDisturb ? 'On' : 'Off'}
                  </div>
                </div>
              </button>

              {/* Dark / Light Mode Toggle */}
              <button
                onClick={() =>
                  updateSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' })
                }
                className="p-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-800/60 border border-black/5 dark:border-white/10 flex items-center space-x-2 hover:bg-neutral-200 dark:hover:bg-neutral-800"
              >
                {settings.theme === 'dark' ? (
                  <Moon className="w-4 h-4 text-amber-400" />
                ) : (
                  <Sun className="w-4 h-4 text-amber-500" />
                )}
                <div className="text-left">
                  <div className="text-xs font-semibold">Appearance</div>
                  <div className="text-[10px] text-neutral-500 dark:text-neutral-400 capitalize">
                    {settings.theme} Mode
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Sliders: Display Brightness */}
          <div className="bg-neutral-100 dark:bg-neutral-800/60 p-3 rounded-xl border border-black/5 dark:border-white/10 mb-2">
            <div className="text-xs font-semibold mb-1.5 flex items-center justify-between">
              <span className="flex items-center space-x-1.5">
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span>Display Brightness</span>
              </span>
              <span className="text-[10px] text-neutral-500">{settings.brightness}%</span>
            </div>
            <input
              type="range"
              min="20"
              max="100"
              value={settings.brightness}
              onChange={(e) => updateSettings({ brightness: Number(e.target.value) })}
              className="w-full accent-blue-500 cursor-pointer h-1.5 bg-neutral-300 dark:bg-neutral-700 rounded-lg"
            />
          </div>

          {/* Sliders: Sound Volume */}
          <div className="bg-neutral-100 dark:bg-neutral-800/60 p-3 rounded-xl border border-black/5 dark:border-white/10 mb-3">
            <div className="text-xs font-semibold mb-1.5 flex items-center justify-between">
              <span className="flex items-center space-x-1.5">
                {settings.volume === 0 ? (
                  <VolumeX className="w-3.5 h-3.5 text-red-500" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 text-blue-500" />
                )}
                <span>Sound Volume</span>
              </span>
              <span className="text-[10px] text-neutral-500">{settings.volume}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={settings.volume}
              onChange={(e) => updateSettings({ volume: Number(e.target.value) })}
              className="w-full accent-blue-500 cursor-pointer h-1.5 bg-neutral-300 dark:bg-neutral-700 rounded-lg"
            />
          </div>

          {/* Music Player Widget */}
          <div
            onClick={() => {
              setControlCenterOpen(false);
              openApp('music');
            }}
            className="bg-neutral-100 dark:bg-neutral-800/60 p-3 rounded-xl border border-black/5 dark:border-white/10 flex items-center justify-between cursor-pointer hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-rose-500 to-pink-600 flex items-center justify-center text-white shadow-md">
                <Music className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold">Midnight Chill Lo-Fi</div>
                <div className="text-[10px] text-neutral-500 dark:text-neutral-400">Apple Music</div>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-neutral-600 dark:text-neutral-300">
              <Play className="w-4 h-4 fill-current" />
              <SkipForward className="w-4 h-4 fill-current" />
            </div>
          </div>
        </div>
      )}

      {/* Calendar Popover */}
      {isCalendarOpen && (
        <div
          className="fixed top-9 right-3 z-[9995] w-80 bg-white/85 dark:bg-neutral-900/90 backdrop-blur-3xl border border-neutral-200 dark:border-neutral-700/80 rounded-2xl shadow-2xl p-4 text-slate-900 dark:text-slate-100 animate-in fade-in duration-150 select-none"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Weather Widget Header */}
          <div className="bg-gradient-to-r from-sky-400 to-blue-600 text-white p-3.5 rounded-xl shadow-lg mb-3 flex items-center justify-between">
            <div>
              <div className="text-xs font-medium opacity-90">Cupertino, CA</div>
              <div className="text-2xl font-bold">72°F</div>
              <div className="text-[11px] opacity-80">Sunny • H:78° L:58°</div>
            </div>
            <CloudSun className="w-10 h-10 opacity-90" />
          </div>

          {/* Calendar Month Header */}
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold flex items-center space-x-1.5">
              <CalendarIcon className="w-4 h-4 text-blue-500" />
              <span>August 2026</span>
            </span>
          </div>

          {/* Mini Calendar Grid */}
          <div className="grid grid-cols-7 gap-1 text-center text-xs mb-2">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
              <span key={d} className="font-semibold text-neutral-400 text-[10px]">
                {d}
              </span>
            ))}
            {/* Days placeholder for August 2026 */}
            {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
              const isToday = day === 7;
              return (
                <div
                  key={day}
                  className={`py-1 rounded-full text-xs font-medium ${
                    isToday
                      ? 'bg-blue-600 text-white font-bold shadow-md'
                      : 'hover:bg-neutral-200 dark:hover:bg-neutral-800'
                  }`}
                >
                  {day}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};
