import React, { useState, useEffect, useRef } from 'react';
import { useOS } from '../../context/OSContext';
import { APPS_REGISTRY } from '../../data/initialData';
import { Search, Folder, FileText, Calculator, Compass, Terminal, ArrowRight } from 'lucide-react';

export const Spotlight: React.FC = () => {
  const {
    isSpotlightOpen,
    setSpotlightOpen,
    openApp,
    files,
    notes
  } = useOS();

  const [query, setQuery] = useState('');
  const [calcResult, setCalcResult] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSpotlightOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
      setCalcResult(null);
    }
  }, [isSpotlightOpen]);

  // Handle live math calculation evaluation
  useEffect(() => {
    if (!query.trim()) {
      setCalcResult(null);
      return;
    }
    // Simple math detection
    if (/^[0-9+\-*/().\s]+$/.test(query.trim()) && /[+\-*/]/.test(query.trim())) {
      try {
        // Safe math eval
        const res = Function(`"use strict"; return (${query})`)();
        if (typeof res === 'number' && !isNaN(res)) {
          setCalcResult(`= ${res}`);
          return;
        }
      } catch (e) {
        setCalcResult(null);
      }
    } else {
      setCalcResult(null);
    }
  }, [query]);

  if (!isSpotlightOpen) return null;

  // Filter apps
  const matchedApps = Object.values(APPS_REGISTRY).filter((app) =>
    app.title.toLowerCase().includes(query.toLowerCase())
  );

  // Filter files
  const matchedFiles = files.filter((f) =>
    f.name.toLowerCase().includes(query.toLowerCase())
  );

  // Filter notes
  const matchedNotes = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(query.toLowerCase()) ||
      n.content.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-[10000] bg-black/40 backdrop-blur-md flex items-start justify-center pt-28 px-4 animate-in fade-in duration-150"
      onClick={() => setSpotlightOpen(false)}
    >
      <div
        className="w-full max-w-2xl bg-[#fdfcfb]/95 dark:bg-stone-900/95 border border-stone-300 dark:border-stone-700 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-2xl text-stone-900 dark:text-stone-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Bar Input */}
        <div className="flex items-center px-4 py-3.5 border-b border-stone-200 dark:border-stone-800">
          <Search className="w-6 h-6 text-stone-400 mr-3 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Spotlight Search (Apps, Files, Math, Notes)..."
            className="w-full bg-transparent border-none outline-none text-lg placeholder:text-stone-400 font-medium"
          />
        </div>

        {/* Results Body */}
        <div className="max-h-96 overflow-y-auto p-2 divide-y divide-stone-200 dark:divide-stone-800">
          {/* Math calculation result preview */}
          {calcResult && (
            <div className="p-3 bg-amber-600/10 rounded-xl mb-2 flex items-center justify-between border border-amber-600/30">
              <div className="flex items-center space-x-3">
                <Calculator className="w-5 h-5 text-amber-700 dark:text-amber-500" />
                <span className="font-semibold text-lg text-amber-900 dark:text-amber-300">
                  {calcResult}
                </span>
              </div>
              <span className="text-xs text-stone-400">Math Calculation</span>
            </div>
          )}

          {/* Matched Apps */}
          {matchedApps.length > 0 && (
            <div className="py-2">
              <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                Applications
              </div>
              {matchedApps.map((app) => (
                <button
                  key={app.id}
                  onClick={() => openApp(app.id)}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-blue-600 hover:text-white flex items-center justify-between transition-colors group"
                >
                  <div className="flex items-center space-x-3">
                    <span className="font-semibold text-sm">{app.title}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          )}

          {/* Matched Files */}
          {matchedFiles.length > 0 && (
            <div className="py-2">
              <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                Files
              </div>
              {matchedFiles.slice(0, 4).map((f) => (
                <button
                  key={f.id}
                  onClick={() => openApp('finder', { fileId: f.id })}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-blue-600 hover:text-white flex items-center justify-between transition-colors group"
                >
                  <div className="flex items-center space-x-3">
                    <Folder className="w-4 h-4 text-blue-400" />
                    <div>
                      <p className="text-sm font-medium">{f.name}</p>
                      <p className="text-[10px] text-neutral-400 group-hover:text-white/80">
                        {f.size || 'File'} • {f.updatedAt}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Matched Notes */}
          {matchedNotes.length > 0 && (
            <div className="py-2">
              <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                Notes
              </div>
              {matchedNotes.slice(0, 3).map((n) => (
                <button
                  key={n.id}
                  onClick={() => openApp('notes', { noteId: n.id })}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-blue-600 hover:text-white flex items-center justify-between transition-colors group"
                >
                  <div className="flex items-center space-x-3">
                    <FileText className="w-4 h-4 text-amber-500" />
                    <div>
                      <p className="text-sm font-medium">{n.title}</p>
                      <p className="text-[10px] text-neutral-400 group-hover:text-white/80 truncate max-w-md">
                        {n.content}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Default Safari Search suggestion */}
          {query.trim() && (
            <button
              onClick={() => openApp('safari', { query })}
              className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-blue-600 hover:text-white flex items-center space-x-3 text-blue-500 dark:text-blue-400 hover:text-white mt-1"
            >
              <Compass className="w-4 h-4" />
              <span className="text-sm font-medium">Search Safari for &quot;{query}&quot;</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
