import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_FILES, DEFAULT_NOTES, DEFAULT_SETTINGS, INITIAL_SPACES, APPS_REGISTRY } from '../data/initialData';
import { AppId, FileItem, NoteItem, SystemSettings, VirtualSpace, WindowState } from '../types/os';

interface OSContextType {
  // Virtual Desktops (Spaces)
  spaces: VirtualSpace[];
  activeSpaceId: string;
  addSpace: () => void;
  removeSpace: (spaceId: string) => void;
  setActiveSpaceId: (spaceId: string) => void;

  // Window Management
  windows: WindowState[];
  activeWindowId: string | null;
  openApp: (appId: AppId, customData?: any) => void;
  closeWindow: (windowId: string) => void;
  minimizeWindow: (windowId: string) => void;
  restoreWindow: (windowId: string) => void;
  toggleMaximizeWindow: (windowId: string) => void;
  focusWindow: (windowId: string) => void;
  moveWindowToSpace: (windowId: string, targetSpaceId: string | 'all') => void;
  updateWindowRect: (windowId: string, rect: { x: number; y: number; width: number; height: number }) => void;
  tileWindow: (windowId: string, side: 'left' | 'right' | 'full') => void;

  // System & Settings
  settings: SystemSettings;
  updateSettings: (newSettings: Partial<SystemSettings>) => void;

  // File System
  files: FileItem[];
  addFile: (file: Omit<FileItem, 'id' | 'updatedAt'>) => void;
  deleteFile: (fileId: string) => void;
  moveFileToTrash: (fileId: string) => void;
  restoreFileFromTrash: (fileId: string) => void;
  emptyTrash: () => void;
  updateFileContent: (fileId: string, content: string) => void;

  // Notes App
  notes: NoteItem[];
  addNote: (note: Omit<NoteItem, 'id' | 'updatedAt'>) => void;
  updateNote: (noteId: string, fields: Partial<NoteItem>) => void;
  deleteNote: (noteId: string) => void;

  // Overlays
  isSpotlightOpen: boolean;
  toggleSpotlight: () => void;
  setSpotlightOpen: (open: boolean) => void;

  isControlCenterOpen: boolean;
  toggleControlCenter: () => void;
  setControlCenterOpen: (open: boolean) => void;

  isNotificationCenterOpen: boolean;
  toggleNotificationCenter: () => void;

  isLaunchpadOpen: boolean;
  toggleLaunchpad: () => void;
  setLaunchpadOpen: (open: boolean) => void;

  isMissionControlOpen: boolean;
  toggleMissionControl: () => void;
  setMissionControlOpen: (open: boolean) => void;

  isCalendarOpen: boolean;
  toggleCalendar: () => void;

  // Global Toast / Notice
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const OSContext = createContext<OSContextType | undefined>(undefined);

export const OSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial states from LocalStorage if available
  const [spaces, setSpaces] = useState<VirtualSpace[]>(() => {
    const saved = localStorage.getItem('macos_spaces');
    return saved ? JSON.parse(saved) : INITIAL_SPACES;
  });

  const [activeSpaceId, setActiveSpaceId] = useState<string>(spaces[0]?.id || 'space-1');

  const [windows, setWindows] = useState<WindowState[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [topZIndex, setTopZIndex] = useState(10);

  const [settings, setSettings] = useState<SystemSettings>(() => {
    const saved = localStorage.getItem('macos_settings');
    return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
  });

  const [files, setFiles] = useState<FileItem[]>(() => {
    const saved = localStorage.getItem('macos_files');
    return saved ? JSON.parse(saved) : DEFAULT_FILES;
  });

  const [notes, setNotes] = useState<NoteItem[]>(() => {
    const saved = localStorage.getItem('macos_notes');
    return saved ? JSON.parse(saved) : DEFAULT_NOTES;
  });

  // Overlays
  const [isSpotlightOpen, setSpotlightOpen] = useState(false);
  const [isControlCenterOpen, setControlCenterOpen] = useState(false);
  const [isNotificationCenterOpen, setNotificationCenterOpen] = useState(false);
  const [isLaunchpadOpen, setLaunchpadOpen] = useState(false);
  const [isMissionControlOpen, setMissionControlOpen] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('macos_spaces', JSON.stringify(spaces));
  }, [spaces]);

  useEffect(() => {
    localStorage.setItem('macos_settings', JSON.stringify(settings));
    // Set theme class on document body
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('macos_files', JSON.stringify(files));
  }, [files]);

  useEffect(() => {
    localStorage.setItem('macos_notes', JSON.stringify(notes));
  }, [notes]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Virtual Desktops (Spaces)
  const addSpace = () => {
    const newNum = spaces.length + 1;
    const newSpace: VirtualSpace = {
      id: `space-${Date.now()}`,
      name: `Desktop ${newNum}`,
    };
    setSpaces((prev) => [...prev, newSpace]);
    setActiveSpaceId(newSpace.id);
    showToast(`Created ${newSpace.name}`);
  };

  const removeSpace = (spaceId: string) => {
    if (spaces.length <= 1) {
      showToast('Cannot remove the only desktop space.');
      return;
    }
    const remaining = spaces.filter((s) => s.id !== spaceId);
    const fallbackSpaceId = remaining[0].id;

    // Move windows in deleted space to fallback space
    setWindows((prev) =>
      prev.map((w) => (w.spaceId === spaceId ? { ...w, spaceId: fallbackSpaceId } : w))
    );

    setSpaces(remaining);
    if (activeSpaceId === spaceId) {
      setActiveSpaceId(fallbackSpaceId);
    }
    showToast('Desktop space removed.');
  };

  // Window Operations
  const focusWindow = (windowId: string) => {
    const nextZ = topZIndex + 1;
    setTopZIndex(nextZ);
    setWindows((prev) =>
      prev.map((w) => (w.id === windowId ? { ...w, zIndex: nextZ, isFocused: true } : { ...w, isFocused: false }))
    );
    setActiveWindowId(windowId);
  };

  const openApp = (appId: AppId, customData?: any) => {
    const appMeta = APPS_REGISTRY[appId];
    if (!appMeta) return;

    // Close Launchpad or Spotlight if open
    setLaunchpadOpen(false);
    setSpotlightOpen(false);

    // Check if window for this app already exists on ANY space
    const existingWindow = windows.find((w) => w.appId === appId);
    if (existingWindow) {
      // If on a different space, switch space or bring window to current active space
      if (!existingWindow.stickyOnAllSpaces && existingWindow.spaceId !== activeSpaceId) {
        setActiveSpaceId(existingWindow.spaceId);
      }
      if (existingWindow.isMinimized) {
        restoreWindow(existingWindow.id);
      } else {
        focusWindow(existingWindow.id);
      }
      if (customData) {
        setWindows((prev) =>
          prev.map((w) => (w.id === existingWindow.id ? { ...w, customData } : w))
        );
      }
      return;
    }

    // Otherwise spawn new window
    const newZ = topZIndex + 1;
    setTopZIndex(newZ);

    // Cascade window position offset slightly
    const offset = (windows.length % 6) * 28;
    const windowWidth = appMeta.defaultWidth;
    const windowHeight = appMeta.defaultHeight;

    const screenW = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const screenH = typeof window !== 'undefined' ? window.innerHeight : 800;

    const initialX = Math.max(40, (screenW - windowWidth) / 2 + offset);
    const initialY = Math.max(50, (screenH - windowHeight) / 2 - 20 + offset);

    const newWindow: WindowState = {
      id: `win-${appId}-${Date.now()}`,
      appId,
      title: appMeta.title,
      customData,
      spaceId: activeSpaceId,
      x: initialX,
      y: initialY,
      width: windowWidth,
      height: windowHeight,
      zIndex: newZ,
      isMinimized: false,
      isMaximized: false,
      isFocused: true,
    };

    setWindows((prev) => [...prev.map((w) => ({ ...w, isFocused: false })), newWindow]);
    setActiveWindowId(newWindow.id);
  };

  const closeWindow = (windowId: string) => {
    setWindows((prev) => {
      const remaining = prev.filter((w) => w.id !== windowId);
      if (activeWindowId === windowId) {
        const focused = remaining.sort((a, b) => b.zIndex - a.zIndex)[0];
        setActiveWindowId(focused ? focused.id : null);
      }
      return remaining;
    });
  };

  const minimizeWindow = (windowId: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === windowId ? { ...w, isMinimized: true, isFocused: false } : w))
    );
    if (activeWindowId === windowId) {
      setActiveWindowId(null);
    }
  };

  const restoreWindow = (windowId: string) => {
    const nextZ = topZIndex + 1;
    setTopZIndex(nextZ);
    setWindows((prev) =>
      prev.map((w) =>
        w.id === windowId
          ? { ...w, isMinimized: false, zIndex: nextZ, isFocused: true }
          : { ...w, isFocused: false }
      )
    );
    setActiveWindowId(windowId);
  };

  const toggleMaximizeWindow = (windowId: string) => {
    setWindows((prev) =>
      prev.map((w) => {
        if (w.id !== windowId) return w;
        if (w.isMaximized) {
          // Restore pre-maximized bounds
          const rect = w.preMaximizedRect || { x: 100, y: 60, width: 800, height: 500 };
          return {
            ...w,
            isMaximized: false,
            x: rect.x,
            y: rect.y,
            width: rect.width,
            height: rect.height,
          };
        } else {
          // Store current rect & maximize
          const preMaximizedRect = { x: w.x, y: w.y, width: w.width, height: w.height };
          const screenW = window.innerWidth;
          const screenH = window.innerHeight - 30; // 30px menu bar
          return {
            ...w,
            isMaximized: true,
            preMaximizedRect,
            x: 0,
            y: 30,
            width: screenW,
            height: screenH - 70, // room for dock
          };
        }
      })
    );
  };

  const moveWindowToSpace = (windowId: string, targetSpaceId: string | 'all') => {
    setWindows((prev) =>
      prev.map((w) => {
        if (w.id !== windowId) return w;
        if (targetSpaceId === 'all') {
          return { ...w, stickyOnAllSpaces: true };
        } else {
          return { ...w, spaceId: targetSpaceId, stickyOnAllSpaces: false };
        }
      })
    );
    showToast(targetSpaceId === 'all' ? 'Window pinned to all desktops' : `Moved window to space`);
  };

  const updateWindowRect = (
    windowId: string,
    rect: { x: number; y: number; width: number; height: number }
  ) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === windowId ? { ...w, ...rect, isMaximized: false } : w))
    );
  };

  const tileWindow = (windowId: string, side: 'left' | 'right' | 'full') => {
    const screenW = window.innerWidth;
    const screenH = window.innerHeight - 30;
    const usableH = screenH - 70; // top menu + bottom dock

    setWindows((prev) =>
      prev.map((w) => {
        if (w.id !== windowId) return w;
        const preMaximizedRect = { x: w.x, y: w.y, width: w.width, height: w.height };
        if (side === 'left') {
          return {
            ...w,
            preMaximizedRect,
            x: 0,
            y: 30,
            width: Math.floor(screenW / 2) - 4,
            height: usableH,
            isMaximized: false,
          };
        } else if (side === 'right') {
          return {
            ...w,
            preMaximizedRect,
            x: Math.floor(screenW / 2) + 4,
            y: 30,
            width: Math.floor(screenW / 2) - 4,
            height: usableH,
            isMaximized: false,
          };
        } else {
          return {
            ...w,
            preMaximizedRect,
            x: 0,
            y: 30,
            width: screenW,
            height: usableH,
            isMaximized: true,
          };
        }
      })
    );
  };

  // Settings
  const updateSettings = (newSettings: Partial<SystemSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  // Files
  const addFile = (file: Omit<FileItem, 'id' | 'updatedAt'>) => {
    const newFile: FileItem = {
      ...file,
      id: `file-${Date.now()}`,
      updatedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    };
    setFiles((prev) => [...prev, newFile]);
    showToast(`Created file "${newFile.name}"`);
  };

  const deleteFile = (fileId: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== fileId));
  };

  const moveFileToTrash = (fileId: string) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === fileId ? { ...f, parentId: 'f-trash' } : f))
    );
    showToast('Item moved to Trash');
  };

  const restoreFileFromTrash = (fileId: string) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === fileId ? { ...f, parentId: 'f-desktop' } : f))
    );
    showToast('Item restored to Desktop');
  };

  const emptyTrash = () => {
    setFiles((prev) => prev.filter((f) => f.parentId !== 'f-trash'));
    showToast('Trash emptied');
  };

  const updateFileContent = (fileId: string, content: string) => {
    setFiles((prev) =>
      prev.map((f) =>
        f.id === fileId
          ? {
              ...f,
              content,
              updatedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
            }
          : f
      )
    );
  };

  // Notes
  const addNote = (note: Omit<NoteItem, 'id' | 'updatedAt'>) => {
    const newNote: NoteItem = {
      ...note,
      id: `note-${Date.now()}`,
      updatedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const updateNote = (noteId: string, fields: Partial<NoteItem>) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === noteId
          ? {
              ...n,
              ...fields,
              updatedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
            }
          : n
      )
    );
  };

  const deleteNote = (noteId: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== noteId));
  };

  return (
    <OSContext.Provider
      value={{
        spaces,
        activeSpaceId,
        addSpace,
        removeSpace,
        setActiveSpaceId,

        windows,
        activeWindowId,
        openApp,
        closeWindow,
        minimizeWindow,
        restoreWindow,
        toggleMaximizeWindow,
        focusWindow,
        moveWindowToSpace,
        updateWindowRect,
        tileWindow,

        settings,
        updateSettings,

        files,
        addFile,
        deleteFile,
        moveFileToTrash,
        restoreFileFromTrash,
        emptyTrash,
        updateFileContent,

        notes,
        addNote,
        updateNote,
        deleteNote,

        isSpotlightOpen,
        toggleSpotlight: () => setSpotlightOpen((prev) => !prev),
        setSpotlightOpen,

        isControlCenterOpen,
        toggleControlCenter: () => setControlCenterOpen((prev) => !prev),
        setControlCenterOpen,

        isNotificationCenterOpen,
        toggleNotificationCenter: () => setNotificationCenterOpen((prev) => !prev),

        isLaunchpadOpen,
        toggleLaunchpad: () => setLaunchpadOpen((prev) => !prev),
        setLaunchpadOpen,

        isMissionControlOpen,
        toggleMissionControl: () => setMissionControlOpen((prev) => !prev),
        setMissionControlOpen,

        isCalendarOpen,
        toggleCalendar: () => setIsCalendarOpen((prev) => !prev),

        toastMessage,
        showToast,
      }}
    >
      {children}
    </OSContext.Provider>
  );
};

export const useOS = () => {
  const context = useContext(OSContext);
  if (!context) {
    throw new Error('useOS must be used within an OSProvider');
  }
  return context;
};
