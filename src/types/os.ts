export type AppId = 
  | 'finder' 
  | 'safari' 
  | 'terminal' 
  | 'notes' 
  | 'calculator' 
  | 'settings' 
  | 'photos' 
  | 'textedit' 
  | 'music' 
  | 'messages'
  | 'trash';

export type AccentColor = 'blue' | 'purple' | 'pink' | 'red' | 'orange' | 'yellow' | 'green' | 'graphite';

export interface AppMetadata {
  id: AppId;
  title: string;
  iconName: string;
  defaultWidth: number;
  defaultHeight: number;
  minWidth?: number;
  minHeight?: number;
  isPinnedToDock?: boolean;
}

export interface WindowState {
  id: string;
  appId: AppId;
  title: string;
  customData?: any; // e.g. opened file id, web url, note id
  spaceId: string; // ID of the virtual desktop space
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  isMinimized: boolean;
  isMaximized: boolean;
  isFocused: boolean;
  preMaximizedRect?: { x: number; y: number; width: number; height: number };
  stickyOnAllSpaces?: boolean;
}

export interface VirtualSpace {
  id: string;
  name: string;
  wallpaperUrl?: string; // Optional space-specific wallpaper
}

export interface FileItem {
  id: string;
  name: string;
  type: 'folder' | 'file' | 'image' | 'code' | 'audio';
  parentId: string | null; // null means desktop root or top level
  content?: string;
  size?: string;
  updatedAt: string;
  icon?: string;
  url?: string;
}

export interface NoteItem {
  id: string;
  title: string;
  content: string;
  folder: 'All' | 'Personal' | 'Work' | 'Ideas';
  isPinned: boolean;
  updatedAt: string;
}

export type HotCornerAction = 'none' | 'mission_control' | 'launchpad' | 'desktop' | 'control_center' | 'lock';

export interface SystemSettings {
  theme: 'dark' | 'light';
  accentColor: AccentColor;
  wallpaper: string;
  dockSize: number; // e.g. 52 - 80
  dockMagnification: boolean;
  dockPosition: 'bottom' | 'left' | 'right';
  dockAutoHide: boolean;
  hotCorners: {
    topLeft: HotCornerAction;
    topRight: HotCornerAction;
    bottomLeft: HotCornerAction;
    bottomRight: HotCornerAction;
  };
  volume: number;
  brightness: number;
  wifiEnabled: boolean;
  bluetoothEnabled: boolean;
  doNotDisturb: boolean;
}
