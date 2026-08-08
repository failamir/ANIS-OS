import { AppMetadata, FileItem, NoteItem, SystemSettings, VirtualSpace } from '../types/os';

export const INITIAL_SPACES: VirtualSpace[] = [
  { id: 'space-1', name: 'Desktop 1' },
  { id: 'space-2', name: 'Desktop 2' },
  { id: 'space-3', name: 'Desktop 3' },
];

export const WALLPAPERS = [
  {
    id: 'natural-tones',
    name: 'Natural Tones Sand',
    url: 'natural-tones',
    thumbnail: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 'natural-wood',
    name: 'Cedar Workshop & Stone',
    url: 'https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?q=80&w=2000&auto=format&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 'sequoia',
    name: 'macOS Sequoia',
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2000&auto=format&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 'sonoma',
    name: 'macOS Sonoma Horizon',
    url: 'https://images.unsplash.com/photo-1511497584788-876761c11969?q=80&w=2000&auto=format&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1511497584788-876761c11969?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 'ventura-dark',
    name: 'Ventura Sunset',
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000&auto=format&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 'yosemite-aurora',
    name: 'Yosemite Night & Stars',
    url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=2000&auto=format&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 'minimalist-dunes',
    name: 'Desert Dunes',
    url: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=2000&auto=format&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=300&auto=format&fit=crop',
  }
];

export const APPS_REGISTRY: Record<string, AppMetadata> = {
  finder: {
    id: 'finder',
    title: 'Finder',
    iconName: 'Folder',
    defaultWidth: 840,
    defaultHeight: 520,
    minWidth: 600,
    minHeight: 400,
    isPinnedToDock: true,
  },
  safari: {
    id: 'safari',
    title: 'Safari',
    iconName: 'Compass',
    defaultWidth: 960,
    defaultHeight: 620,
    minWidth: 650,
    minHeight: 450,
    isPinnedToDock: true,
  },
  messages: {
    id: 'messages',
    title: 'Messages',
    iconName: 'MessageSquare',
    defaultWidth: 800,
    defaultHeight: 520,
    minWidth: 550,
    minHeight: 400,
    isPinnedToDock: true,
  },
  notes: {
    id: 'notes',
    title: 'Notes',
    iconName: 'FileText',
    defaultWidth: 780,
    defaultHeight: 500,
    minWidth: 500,
    minHeight: 380,
    isPinnedToDock: true,
  },
  terminal: {
    id: 'terminal',
    title: 'Terminal',
    iconName: 'Terminal',
    defaultWidth: 720,
    defaultHeight: 460,
    minWidth: 480,
    minHeight: 320,
    isPinnedToDock: true,
  },
  music: {
    id: 'music',
    title: 'Music',
    iconName: 'Music',
    defaultWidth: 880,
    defaultHeight: 560,
    minWidth: 600,
    minHeight: 420,
    isPinnedToDock: true,
  },
  photos: {
    id: 'photos',
    title: 'Photos',
    iconName: 'Image',
    defaultWidth: 900,
    defaultHeight: 580,
    minWidth: 600,
    minHeight: 400,
    isPinnedToDock: true,
  },
  calculator: {
    id: 'calculator',
    title: 'Calculator',
    iconName: 'Calculator',
    defaultWidth: 320,
    defaultHeight: 460,
    minWidth: 300,
    minHeight: 420,
    isPinnedToDock: true,
  },
  textedit: {
    id: 'textedit',
    title: 'TextEdit',
    iconName: 'File',
    defaultWidth: 700,
    defaultHeight: 500,
    minWidth: 450,
    minHeight: 350,
    isPinnedToDock: true,
  },
  settings: {
    id: 'settings',
    title: 'System Settings',
    iconName: 'Settings',
    defaultWidth: 820,
    defaultHeight: 560,
    minWidth: 600,
    minHeight: 450,
    isPinnedToDock: true,
  },
  trash: {
    id: 'trash',
    title: 'Trash',
    iconName: 'Trash2',
    defaultWidth: 720,
    defaultHeight: 480,
    minWidth: 500,
    minHeight: 350,
    isPinnedToDock: true,
  }
};

export const DEFAULT_FILES: FileItem[] = [
  // System Folders
  { id: 'f-desktop', name: 'Desktop', type: 'folder', parentId: null, updatedAt: '2026-08-07 10:00' },
  { id: 'f-documents', name: 'Documents', type: 'folder', parentId: null, updatedAt: '2026-08-07 10:00' },
  { id: 'f-downloads', name: 'Downloads', type: 'folder', parentId: null, updatedAt: '2026-08-07 10:00' },
  { id: 'f-pictures', name: 'Pictures', type: 'folder', parentId: null, updatedAt: '2026-08-07 10:00' },

  // Desktop Files
  {
    id: 'file-welcome',
    name: 'Welcome_to_macOS.md',
    type: 'file',
    parentId: 'f-desktop',
    content: `# Welcome to macOS Web OS! 🚀

This is a complete web-based macOS clone engineered with:
- **Virtual Desktops (Spaces)**: Switch desktops with Ctrl+Left/Right or the top Menu Bar!
- **Mission Control (F3)**: Overview all open windows and drag windows across virtual desktops.
- **Window Management**: Drag, resize, traffic lights, maximize, and edge snapping (tile left/right).
- **Interactive Apps**:
  - **Finder**: File Explorer with QuickLook preview (spacebar)
  - **Safari**: Simulated Browser with live news, search, and bookmarks
  - **Terminal**: Real interactive UNIX bash shell with custom commands (\`macfetch\`, \`matrix\`, \`calc\`, \`open\`)
  - **Notes**: Markdown editor with checklists and pinning
  - **Music**: Interactive visualizer & audio player
  - **Photos**: Gallery viewer with wallpaper setter
  - **System Settings**: Customize themes, wallpapers, dock position, and Hot Corners!
`,
    size: '1.2 KB',
    updatedAt: '2026-08-07 10:15',
  },
  {
    id: 'file-script',
    name: 'system_info.js',
    type: 'code',
    parentId: 'f-desktop',
    content: `// macOS Web OS Diagnostics Script
const systemSpec = {
  os: "macOS Sequoia Web Edition",
  arch: "Apple Silicon M3 Max",
  memory: "32 GB Unified Memory",
  spacesCount: 3,
  status: "Ready"
};

console.log("System Status:", systemSpec.status);
`,
    size: '340 B',
    updatedAt: '2026-08-07 11:30',
  },
  {
    id: 'file-photo-1',
    name: 'Yosemite_Valley.jpg',
    type: 'image',
    parentId: 'f-pictures',
    url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1200&auto=format&fit=crop',
    size: '2.8 MB',
    updatedAt: '2026-08-07 12:00',
  },
  {
    id: 'file-photo-2',
    name: 'Pacific_Sunset.jpg',
    type: 'image',
    parentId: 'f-pictures',
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
    size: '3.1 MB',
    updatedAt: '2026-08-07 12:10',
  },
  {
    id: 'file-doc-1',
    name: 'Project_Roadmap_2026.txt',
    type: 'file',
    parentId: 'f-documents',
    content: `Q3 2026 macOS Web OS Goals:
1. Implement Virtual Spaces & Mission Control [Completed]
2. Advanced Window Tiling and Snapping [Completed]
3. Custom Hot Corners and Control Center [Completed]
4. Built-in interactive Unix Shell & Safari Browser [Completed]
`,
    size: '520 B',
    updatedAt: '2026-08-07 14:20',
  }
];

export const DEFAULT_NOTES: NoteItem[] = [
  {
    id: 'note-1',
    title: '💡 Quick Ideas & Shortcuts',
    content: `Keyboard Shortcuts in macOS Web OS:
• Cmd + Space / Search button: Open Spotlight Search
• F3 / Menu option: Mission Control Overview
• Ctrl + Left/Right Arrow: Switch Virtual Desktop Spaces
• Cmd + W: Close Active Window
• Cmd + M: Minimize Window

Features to try:
- Drag any window to screen edge to tile half-screen
- Open System Settings to change Accent Colors or Wallpapers
- Set hot corners in System Settings (e.g., top-left for Mission Control)`,
    folder: 'Ideas',
    isPinned: true,
    updatedAt: '2026-08-07 15:00',
  },
  {
    id: 'note-2',
    title: '🛒 Grocery List & Errands',
    content: `- [x] Organic Coffee Beans
- [x] Almond Milk
- [ ] Fresh Avocados
- [ ] Sourdough Bread
- [ ] Dark Chocolate 85%`,
    folder: 'Personal',
    isPinned: false,
    updatedAt: '2026-08-07 16:20',
  },
  {
    id: 'note-3',
    title: '🖥️ System Specs',
    content: `Device: MacBook Pro 16"
Chip: Apple M3 Max
Memory: 32 GB
Display: Liquid Retina XDR (3456 x 2234)
Storage: 1TB NVMe SSD`,
    folder: 'Work',
    isPinned: false,
    updatedAt: '2026-08-07 17:10',
  }
];

export const DEFAULT_SETTINGS: SystemSettings = {
  theme: 'light',
  accentColor: 'orange',
  wallpaper: 'natural-tones',
  dockSize: 62,
  dockMagnification: true,
  dockPosition: 'bottom',
  dockAutoHide: false,
  hotCorners: {
    topLeft: 'mission_control',
    topRight: 'control_center',
    bottomLeft: 'none',
    bottomRight: 'launchpad',
  },
  volume: 80,
  brightness: 90,
  wifiEnabled: true,
  bluetoothEnabled: true,
  doNotDisturb: false,
};
