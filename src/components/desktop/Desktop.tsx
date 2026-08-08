import React, { useEffect } from 'react';
import { useOS } from '../../context/OSContext';
import { WindowFrame } from '../window/WindowFrame';
import { FinderApp } from '../apps/FinderApp';
import { SafariApp } from '../apps/SafariApp';
import { TerminalApp } from '../apps/TerminalApp';
import { NotesApp } from '../apps/NotesApp';
import { CalculatorApp } from '../apps/CalculatorApp';
import { SettingsApp } from '../apps/SettingsApp';
import { PhotosApp } from '../apps/PhotosApp';
import { TextEditApp } from '../apps/TextEditApp';
import { MusicApp } from '../apps/MusicApp';
import { MessagesApp } from '../apps/MessagesApp';
import { FileItem, AppId } from '../../types/os';
import { Folder, FileText, Image as ImageIcon, FileCode, Trash2 } from 'lucide-react';

export const Desktop: React.FC = () => {
  const {
    settings,
    windows,
    activeSpaceId,
    spaces,
    setActiveSpaceId,
    files,
    openApp,
    toastMessage,
    toggleSpotlight,
    toggleMissionControl,
    toggleLaunchpad,
    toggleControlCenter
  } = useOS();

  // Desktop files
  const desktopFiles = files.filter((f) => f.parentId === 'f-desktop');

  // Hot Corners mouse movement listener
  const handleMouseMove = (e: React.MouseEvent) => {
    const threshold = 12;
    const w = window.innerWidth;
    const h = window.innerHeight;

    const { topLeft, topRight, bottomLeft, bottomRight } = settings.hotCorners;

    const triggerAction = (action: string) => {
      if (action === 'mission_control') toggleMissionControl();
      else if (action === 'launchpad') toggleLaunchpad();
      else if (action === 'control_center') toggleControlCenter();
    };

    if (e.clientX < threshold && e.clientY < threshold && topLeft !== 'none') {
      triggerAction(topLeft);
    } else if (e.clientX > w - threshold && e.clientY < threshold && topRight !== 'none') {
      triggerAction(topRight);
    } else if (e.clientX < threshold && e.clientY > h - threshold && bottomLeft !== 'none') {
      triggerAction(bottomLeft);
    } else if (e.clientX > w - threshold && e.clientY > h - threshold && bottomRight !== 'none') {
      triggerAction(bottomRight);
    }
  };

  // Global macOS Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Spotlight: Cmd + Space or Ctrl + Space
      if ((e.metaKey || e.ctrlKey) && e.code === 'Space') {
        e.preventDefault();
        toggleSpotlight();
      }
      // Mission Control: F3
      else if (e.key === 'F3') {
        e.preventDefault();
        toggleMissionControl();
      }
      // Virtual Desktop Switcher: Ctrl + Arrow Left / Right
      else if (e.ctrlKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
        e.preventDefault();
        const currentIdx = spaces.findIndex((s) => s.id === activeSpaceId);
        if (e.key === 'ArrowLeft' && currentIdx > 0) {
          setActiveSpaceId(spaces[currentIdx - 1].id);
        } else if (e.key === 'ArrowRight' && currentIdx < spaces.length - 1) {
          setActiveSpaceId(spaces[currentIdx + 1].id);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [spaces, activeSpaceId, toggleSpotlight, toggleMissionControl, setActiveSpaceId]);

  const renderAppContent = (appId: AppId, customData?: any) => {
    switch (appId) {
      case 'finder':
      case 'trash':
        return <FinderApp customData={customData} />;
      case 'safari':
        return <SafariApp customData={customData} />;
      case 'terminal':
        return <TerminalApp />;
      case 'notes':
        return <NotesApp customData={customData} />;
      case 'calculator':
        return <CalculatorApp />;
      case 'settings':
        return <SettingsApp />;
      case 'photos':
        return <PhotosApp customData={customData} />;
      case 'textedit':
        return <TextEditApp customData={customData} />;
      case 'music':
        return <MusicApp />;
      case 'messages':
        return <MessagesApp />;
      default:
        return <FinderApp />;
    }
  };

  const isNaturalTones = settings.wallpaper === 'natural-tones';

  return (
    <div
      onMouseMove={handleMouseMove}
      className="fixed inset-0 w-screen h-screen overflow-hidden select-none bg-cover bg-center transition-all duration-500"
      style={
        isNaturalTones
          ? { background: 'radial-gradient(circle at center, #d8d2c2 0%, #b4af9a 100%)' }
          : { backgroundImage: `url(${settings.wallpaper})` }
      }
    >
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed top-12 left-1/2 -translate-x-1/2 z-[10000] px-4 py-2 bg-black/80 dark:bg-white/90 text-white dark:text-black text-xs font-semibold rounded-full shadow-2xl backdrop-blur-md animate-in fade-in slide-in-from-top duration-200">
          {toastMessage}
        </div>
      )}

      {/* Desktop Files Grid (Right-Aligned macOS style) */}
      <div className="absolute top-12 right-4 bottom-20 p-2 grid grid-flow-col grid-rows-6 gap-4 z-10 pointer-events-auto">
        {desktopFiles.map((file) => (
          <div
            key={file.id}
            onDoubleClick={() => {
              if (file.type === 'image') openApp('photos', { photoUrl: file.url });
              else if (file.type === 'code' || file.type === 'file') openApp('textedit', { fileId: file.id });
              else openApp('finder', { fileId: file.id });
            }}
            className="w-20 h-20 rounded-xl p-1.5 flex flex-col items-center justify-center cursor-pointer hover:bg-white/20 dark:hover:bg-black/30 backdrop-blur-xs transition-colors group"
          >
            {file.type === 'folder' ? (
              <Folder className="w-10 h-10 text-sky-400 drop-shadow-md" />
            ) : file.type === 'image' ? (
              <div className="w-10 h-10 rounded-lg overflow-hidden border border-white/40 shadow-md">
                <img src={file.url} alt={file.name} className="w-full h-full object-cover" />
              </div>
            ) : file.type === 'code' ? (
              <FileCode className="w-10 h-10 text-emerald-400 drop-shadow-md" />
            ) : (
              <FileText className="w-10 h-10 text-slate-200 drop-shadow-md" />
            )}
            <span className="text-[11px] font-medium text-white shadow-black drop-shadow-md truncate w-full text-center mt-1">
              {file.name}
            </span>
          </div>
        ))}
      </div>

      {/* Open Windows Layer */}
      {windows.map((win) => (
        <WindowFrame key={win.id} windowState={win}>
          {renderAppContent(win.appId, win.customData)}
        </WindowFrame>
      ))}
    </div>
  );
};
