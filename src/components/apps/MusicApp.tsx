import React, { useState } from 'react';
import { Music, Play, Pause, SkipBack, SkipForward, Volume2, Heart, Radio, List } from 'lucide-react';

export const MusicApp: React.FC = () => {
  const tracks = [
    { id: 1, title: 'Midnight City Lo-Fi', artist: 'Apple Music Chill', album: 'Serenade Waves', duration: '3:45' },
    { id: 2, title: 'Pacific Sunset Groove', artist: 'California Beats', album: 'Coastline', duration: '4:12' },
    { id: 3, title: 'Cupertino Ambient Synth', artist: 'M3 Max Audio Labs', album: 'Silicon Dreams', duration: '2:50' },
    { id: 4, title: 'Yosemite Starlight', artist: 'Sierra Echoes', album: 'Highland', duration: '5:05' },
  ];

  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(80);

  const activeTrack = tracks[currentTrackIndex];

  return (
    <div className="flex h-full w-full bg-slate-900 text-white select-none overflow-hidden font-sans">
      {/* Sidebar navigation */}
      <div className="w-48 bg-slate-950/80 border-r border-slate-800 p-4 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex items-center space-x-2 text-rose-500 font-bold text-sm">
            <Music className="w-5 h-5" />
            <span>Music</span>
          </div>

          <div className="space-y-1 text-xs text-slate-400">
            <button className="w-full text-left px-2.5 py-1.5 rounded-lg bg-rose-600/20 text-rose-400 font-semibold flex items-center space-x-2">
              <Radio className="w-4 h-4" />
              <span>Listen Now</span>
            </button>
            <button className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-800 flex items-center space-x-2">
              <List className="w-4 h-4" />
              <span>Top Songs</span>
            </button>
          </div>
        </div>

        {/* Mini Album Cover */}
        <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-center">
          <div className="w-24 h-24 rounded-lg bg-gradient-to-tr from-rose-500 to-pink-600 mx-auto mb-2 flex items-center justify-center shadow-lg">
            <Music className="w-10 h-10 text-white" />
          </div>
          <div className="font-bold text-xs truncate">{activeTrack.title}</div>
          <div className="text-[10px] text-slate-400 truncate">{activeTrack.artist}</div>
        </div>
      </div>

      {/* Main Track Details & Interactive Player Controls */}
      <div className="flex-1 p-6 flex flex-col justify-between bg-gradient-to-b from-rose-950/40 via-slate-900 to-slate-950">
        {/* Track Table */}
        <div className="space-y-2">
          <h2 className="text-lg font-bold border-b pb-2 border-slate-800">Apple Music Playlist</h2>
          <div className="divide-y divide-slate-800/80 text-xs">
            {tracks.map((t, i) => {
              const isCurrent = i === currentTrackIndex;
              return (
                <div
                  key={t.id}
                  onClick={() => {
                    setCurrentTrackIndex(i);
                    setIsPlaying(true);
                  }}
                  className={`p-3 rounded-xl flex items-center justify-between cursor-pointer transition-colors ${
                    isCurrent ? 'bg-rose-600/20 text-rose-400 font-bold' : 'hover:bg-slate-800/60 text-slate-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="w-4 text-slate-500 text-[10px]">{i + 1}</span>
                    <div>
                      <div>{t.title}</div>
                      <div className="text-[10px] text-slate-400">{t.artist}</div>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400">{t.duration}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Audio Visualizer & Player Controls Bar */}
        <div className="bg-slate-950/90 border border-slate-800 p-4 rounded-2xl shadow-2xl flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-lg bg-rose-600 text-white flex items-center justify-center shadow-md">
              <Music className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-xs">{activeTrack.title}</div>
              <div className="text-[10px] text-slate-400">{activeTrack.artist}</div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col items-center space-y-1">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setCurrentTrackIndex((prev) => (prev > 0 ? prev - 1 : tracks.length - 1))}
                className="text-slate-400 hover:text-white"
              >
                <SkipBack className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsPlaying((prev) => !prev)}
                className="w-9 h-9 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
              </button>
              <button
                onClick={() => setCurrentTrackIndex((prev) => (prev + 1) % tracks.length)}
                className="text-slate-400 hover:text-white"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            {/* Audio Wave Visualizer mockup */}
            <div className="flex items-center space-x-1 h-3">
              {Array.from({ length: 16 }).map((_, idx) => (
                <div
                  key={idx}
                  className={`w-1 rounded-full bg-rose-500 transition-all duration-300 ${
                    isPlaying ? 'animate-pulse' : 'h-1'
                  }`}
                  style={{
                    height: isPlaying ? `${Math.floor(Math.random() * 12) + 4}px` : '4px',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Volume */}
          <div className="flex items-center space-x-2 text-slate-400">
            <Volume2 className="w-4 h-4 text-rose-500" />
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-20 accent-rose-500 h-1 cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
