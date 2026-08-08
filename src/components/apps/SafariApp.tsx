import React, { useState } from 'react';
import {
  Compass,
  Search,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Plus,
  Bookmark,
  Share2,
  Globe,
  ExternalLink,
  Sparkles,
  Shield,
  Newspaper,
  BookOpen,
  Code
} from 'lucide-react';

interface SafariAppProps {
  customData?: { query?: string; url?: string };
}

interface Tab {
  id: string;
  title: string;
  url: string;
  contentType: 'home' | 'apple' | 'wiki' | 'tech' | 'docs';
}

export const SafariApp: React.FC<SafariAppProps> = ({ customData }) => {
  const [tabs, setTabs] = useState<Tab[]>([
    {
      id: 'tab-1',
      title: 'Safari Start Page',
      url: 'https://apple.com/start',
      contentType: 'home',
    },
  ]);
  const [activeTabId, setActiveTabId] = useState<string>('tab-1');
  const [addressInput, setAddressInput] = useState('https://apple.com/start');

  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  const bookmarks = [
    { name: 'Apple News', url: 'https://apple.com/news', type: 'apple' },
    { name: 'Wikipedia', url: 'https://wikipedia.org', type: 'wiki' },
    { name: 'TechCrunch News', url: 'https://techcrunch.com', type: 'tech' },
    { name: 'Developer Docs', url: 'https://developer.apple.com', type: 'docs' },
  ];

  const handleNavigate = (url: string, type: Tab['contentType'], title: string) => {
    setAddressInput(url);
    setTabs((prev) =>
      prev.map((t) => (t.id === activeTabId ? { ...t, url, contentType: type, title } : t))
    );
  };

  const addNewTab = () => {
    const newTab: Tab = {
      id: `tab-${Date.now()}`,
      title: 'New Tab',
      url: 'https://apple.com/start',
      contentType: 'home',
    };
    setTabs((prev) => [...prev, newTab]);
    setActiveTabId(newTab.id);
    setAddressInput('https://apple.com/start');
  };

  const closeTab = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (tabs.length <= 1) return;
    const remaining = tabs.filter((t) => t.id !== id);
    setTabs(remaining);
    if (activeTabId === id) {
      setActiveTabId(remaining[0].id);
      setAddressInput(remaining[0].url);
    }
  };

  return (
    <div className="flex flex-col h-full w-full bg-slate-100 dark:bg-neutral-900 text-slate-800 dark:text-slate-100 select-none overflow-hidden">
      {/* Top Safari Toolbar */}
      <div className="bg-neutral-200/80 dark:bg-neutral-800/80 p-2 border-b border-neutral-300 dark:border-neutral-700 flex items-center justify-between space-x-3 backdrop-blur-xl">
        {/* Navigation Controls */}
        <div className="flex items-center space-x-1">
          <button className="p-1 rounded hover:bg-neutral-300 dark:hover:bg-neutral-700 text-neutral-500">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button className="p-1 rounded hover:bg-neutral-300 dark:hover:bg-neutral-700 text-neutral-500">
            <ChevronRight className="w-4 h-4" />
          </button>
          <button className="p-1 rounded hover:bg-neutral-300 dark:hover:bg-neutral-700 text-neutral-500">
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Address Bar */}
        <div className="flex-1 max-w-xl relative flex items-center">
          <Shield className="w-3.5 h-3.5 text-emerald-500 absolute left-3" />
          <input
            type="text"
            value={addressInput}
            onChange={(e) => setAddressInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleNavigate(addressInput, 'wiki', addressInput);
              }
            }}
            className="w-full bg-white dark:bg-neutral-950 border border-neutral-300 dark:border-neutral-700 rounded-lg py-1 pl-9 pr-8 text-xs font-medium outline-none focus:ring-1 focus:ring-blue-500 text-center"
          />
        </div>

        {/* Tab Actions */}
        <div className="flex items-center space-x-1">
          <button
            onClick={addNewTab}
            className="p-1.5 rounded hover:bg-neutral-300 dark:hover:bg-neutral-700 text-neutral-600 dark:text-neutral-300"
            title="New Tab"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tabs Bar */}
      <div className="bg-neutral-200/50 dark:bg-neutral-800/50 px-2 flex items-center space-x-1 border-b border-neutral-300 dark:border-neutral-700 overflow-x-auto text-xs">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTabId;
          return (
            <div
              key={tab.id}
              onClick={() => {
                setActiveTabId(tab.id);
                setAddressInput(tab.url);
              }}
              className={`group px-3 py-1.5 rounded-t-lg max-w-xs flex items-center space-x-2 cursor-pointer transition-colors border-t border-x ${
                isActive
                  ? 'bg-white dark:bg-neutral-900 border-neutral-300 dark:border-neutral-700 text-blue-600 dark:text-blue-400 font-semibold'
                  : 'bg-transparent border-transparent text-neutral-500 hover:bg-neutral-300/50 dark:hover:bg-neutral-700/50'
              }`}
            >
              <Compass className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="truncate">{tab.title}</span>
              {tabs.length > 1 && (
                <button
                  onClick={(e) => closeTab(tab.id, e)}
                  className="opacity-0 group-hover:opacity-100 p-0.5 rounded hover:bg-neutral-300 dark:hover:bg-neutral-700 text-neutral-400"
                >
                  ×
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Bookmarks Bar */}
      <div className="bg-white/80 dark:bg-neutral-900/80 px-4 py-1 flex items-center space-x-4 border-b border-neutral-200 dark:border-neutral-800 text-xs text-neutral-600 dark:text-neutral-300">
        {bookmarks.map((bm) => (
          <button
            key={bm.name}
            onClick={() => handleNavigate(bm.url, bm.type as any, bm.name)}
            className="flex items-center space-x-1.5 hover:text-blue-500 transition-colors"
          >
            <Bookmark className="w-3 h-3 text-amber-500" />
            <span>{bm.name}</span>
          </button>
        ))}
      </div>

      {/* Web View Page Content Container */}
      <div className="flex-1 p-6 overflow-y-auto bg-white dark:bg-neutral-950">
        {activeTab.contentType === 'home' ? (
          <div className="max-w-3xl mx-auto py-12 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-sky-400 via-blue-500 to-indigo-600 text-white flex items-center justify-center mx-auto shadow-2xl mb-4">
              <Compass className="w-10 h-10" />
            </div>
            <h1 className="text-2xl font-bold mb-2">Safari Start Page</h1>
            <p className="text-xs text-neutral-400 max-w-md mx-auto mb-8">
              Explore news, developer documentation, or launch quick web searches from the address bar.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
              <div
                onClick={() => handleNavigate('https://apple.com/news', 'apple', 'Apple News')}
                className="p-4 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-blue-500 cursor-pointer transition-all hover:scale-105"
              >
                <Newspaper className="w-6 h-6 text-red-500 mb-2" />
                <h3 className="font-bold text-xs">Apple Newsroom</h3>
                <p className="text-[10px] text-neutral-400 mt-1">Latest announcements & tech news</p>
              </div>

              <div
                onClick={() => handleNavigate('https://wikipedia.org', 'wiki', 'Wikipedia')}
                className="p-4 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-blue-500 cursor-pointer transition-all hover:scale-105"
              >
                <BookOpen className="w-6 h-6 text-blue-500 mb-2" />
                <h3 className="font-bold text-xs">Wikipedia</h3>
                <p className="text-[10px] text-neutral-400 mt-1">The free online encyclopedia</p>
              </div>

              <div
                onClick={() => handleNavigate('https://techcrunch.com', 'tech', 'Tech News')}
                className="p-4 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-blue-500 cursor-pointer transition-all hover:scale-105"
              >
                <Sparkles className="w-6 h-6 text-emerald-500 mb-2" />
                <h3 className="font-bold text-xs">Tech Daily</h3>
                <p className="text-[10px] text-neutral-400 mt-1">AI, Startups, Silicon Valley</p>
              </div>

              <div
                onClick={() => handleNavigate('https://developer.apple.com', 'docs', 'Developer Docs')}
                className="p-4 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-blue-500 cursor-pointer transition-all hover:scale-105"
              >
                <Code className="w-6 h-6 text-purple-500 mb-2" />
                <h3 className="font-bold text-xs">Developer Portal</h3>
                <p className="text-[10px] text-neutral-400 mt-1">Swift, macOS Web OS Guides</p>
              </div>
            </div>
          </div>
        ) : activeTab.contentType === 'apple' ? (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="border-b pb-4 border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
              <h1 className="text-2xl font-bold">Apple Newsroom</h1>
              <span className="text-xs bg-red-500/20 text-red-500 font-bold px-2.5 py-1 rounded-full">
                LIVE UPDATE
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                <span className="text-[10px] font-bold text-blue-500 uppercase tracking-wider">
                  PRESS RELEASE
                </span>
                <h2 className="text-lg font-bold mt-1">Apple unveils macOS Sequoia with Web OS Engine</h2>
                <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
                  Cupertino, California — Apple today announced groundbreaking updates to macOS, including virtual spaces management, smooth window tiling, interactive terminal, and deep system integration.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                <span className="text-[10px] font-bold text-purple-500 uppercase tracking-wider">
                  HARDWARE
                </span>
                <h2 className="text-lg font-bold mt-1">New M3 Max Chips deliver unprecedented performance</h2>
                <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
                  Featuring up to 16 CPU cores and 40 GPU cores, the M3 Max chip powers seamless multi-window multitasking and graphics rendering.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto py-8">
            <div className="p-6 rounded-2xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-4">
              <div className="flex items-center space-x-3">
                <Globe className="w-6 h-6 text-blue-500" />
                <h2 className="text-xl font-bold">{activeTab.title}</h2>
              </div>
              <p className="text-xs text-neutral-400">
                Simulated web page for <code className="text-blue-400">{activeTab.url}</code>.
              </p>
              <div className="p-4 bg-white dark:bg-neutral-950 rounded-xl border border-neutral-200 dark:border-neutral-800 text-xs leading-relaxed space-y-2">
                <p className="font-semibold text-sm">Welcome to {activeTab.title}</p>
                <p className="text-neutral-500 dark:text-neutral-400">
                  You are browsing in Safari inside macOS Web OS. Search queries and bookmarks integrate directly with Spotlight Search and Finder!
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
