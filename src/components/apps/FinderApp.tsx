import React, { useState } from 'react';
import { useOS } from '../../context/OSContext';
import { FileItem } from '../../types/os';
import {
  Folder,
  FileText,
  Image as ImageIcon,
  Code,
  Trash2,
  Eye,
  Plus,
  Search,
  Grid,
  List,
  ChevronRight,
  HardDrive,
  Download,
  FileCode,
  X
} from 'lucide-react';

interface FinderAppProps {
  customData?: { fileId?: string };
}

export const FinderApp: React.FC<FinderAppProps> = ({ customData }) => {
  const { files, addFile, moveFileToTrash, restoreFileFromTrash, emptyTrash, updateFileContent, openApp } = useOS();

  const [currentFolderId, setCurrentFolderId] = useState<string | null>('f-desktop');
  const [selectedFileId, setSelectedFileId] = useState<string | null>(customData?.fileId || null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickLookFile, setQuickLookFile] = useState<FileItem | null>(null);

  // New file creation modal
  const [isCreatingFile, setIsCreatingFile] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [newFileType, setNewFileType] = useState<'file' | 'code' | 'folder'>('file');

  // Sidebar navigation options
  const sidebarItems = [
    { id: 'f-desktop', label: 'Desktop', icon: Folder },
    { id: 'f-documents', label: 'Documents', icon: FileText },
    { id: 'f-downloads', label: 'Downloads', icon: Download },
    { id: 'f-pictures', label: 'Pictures', icon: ImageIcon },
    { id: 'f-trash', label: 'Trash', icon: Trash2 },
  ];

  // Filter current folder files
  const currentFiles = files.filter((f) => {
    if (searchQuery.trim()) {
      return f.name.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return f.parentId === currentFolderId;
  });

  const handleCreateNew = () => {
    if (!newFileName.trim()) return;
    addFile({
      name: newFileName,
      type: newFileType,
      parentId: currentFolderId,
      content: newFileType === 'folder' ? undefined : `// Content for ${newFileName}`,
      size: newFileType === 'folder' ? undefined : '1.0 KB',
    });
    setNewFileName('');
    setIsCreatingFile(false);
  };

  const handleDoubleClickFile = (file: FileItem) => {
    if (file.type === 'folder') {
      setCurrentFolderId(file.id);
    } else if (file.type === 'image') {
      openApp('photos', { photoUrl: file.url });
    } else if (file.type === 'code' || file.type === 'file') {
      openApp('textedit', { fileId: file.id });
    }
  };

  return (
    <div className="flex h-full w-full bg-[#fdfcfb] dark:bg-stone-900 text-stone-800 dark:text-stone-100 select-none overflow-hidden">
      {/* Sidebar */}
      <div className="w-48 bg-[#f4f1ea]/80 dark:bg-stone-900/80 border-r border-stone-200 dark:border-stone-800 p-3 flex flex-col justify-between">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-2 px-2">
            Favorites
          </div>
          <div className="space-y-0.5">
            {sidebarItems.map((item) => {
              const IconComp = item.icon;
              const isActive = currentFolderId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentFolderId(item.id);
                    setSelectedFileId(null);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center space-x-2.5 transition-colors ${
                    isActive
                      ? 'bg-amber-600/20 text-amber-900 dark:text-amber-200 font-semibold shadow-xs'
                      : 'hover:bg-stone-200/60 dark:hover:bg-stone-800/60 text-stone-700 dark:text-stone-200'
                  }`}
                >
                  <IconComp className="w-4 h-4 text-amber-700 dark:text-amber-500" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Disk space info indicator */}
        <div className="pt-3 border-t border-neutral-200 dark:border-neutral-700/60 text-[10px] text-neutral-400 flex items-center space-x-2 px-1">
          <HardDrive className="w-4 h-4 text-blue-500" />
          <div>
            <div className="font-medium text-slate-700 dark:text-slate-300">Macintosh HD</div>
            <div>240 GB available of 1 TB</div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation & Toolbar */}
        <div className="h-10 border-b border-neutral-200 dark:border-neutral-800 px-4 flex items-center justify-between bg-neutral-50 dark:bg-neutral-900">
          {/* Breadcrumb Path */}
          <div className="flex items-center space-x-1 text-xs text-neutral-500">
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {sidebarItems.find((s) => s.id === currentFolderId)?.label || 'Folder'}
            </span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>{currentFiles.length} items</span>
          </div>

          {/* Action Tools */}
          <div className="flex items-center space-x-2">
            {/* Quick Look spacebar action */}
            {selectedFileId && (
              <button
                onClick={() => {
                  const sel = files.find((f) => f.id === selectedFileId);
                  if (sel) setQuickLookFile(sel);
                }}
                className="px-2.5 py-1 bg-neutral-200 dark:bg-neutral-800 hover:bg-neutral-300 dark:hover:bg-neutral-700 rounded-md text-xs font-medium flex items-center space-x-1"
                title="Quick Look Preview (Spacebar)"
              >
                <Eye className="w-3.5 h-3.5 text-blue-500" />
                <span>Quick Look</span>
              </button>
            )}

            {/* Create New File button */}
            <button
              onClick={() => setIsCreatingFile(true)}
              className="p-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs flex items-center space-x-1"
              title="Create File / Folder"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>

            {/* Empty Trash Button if in Trash */}
            {currentFolderId === 'f-trash' && (
              <button
                onClick={emptyTrash}
                className="px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white rounded-md text-xs font-medium"
              >
                Empty Trash
              </button>
            )}

            {/* View Mode Toggle */}
            <div className="flex items-center bg-neutral-200 dark:bg-neutral-800 rounded-md p-0.5">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1 rounded ${viewMode === 'grid' ? 'bg-white dark:bg-neutral-700 shadow-sm' : ''}`}
              >
                <Grid className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1 rounded ${viewMode === 'list' ? 'bg-white dark:bg-neutral-700 shadow-sm' : ''}`}
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Search File Box */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-2 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search files..."
                className="bg-neutral-200 dark:bg-neutral-800 rounded-md py-1 pl-7 pr-2 text-xs outline-none focus:ring-1 focus:ring-blue-500 w-36"
              />
            </div>
          </div>
        </div>

        {/* Files Grid / List View */}
        <div className="flex-1 p-4 overflow-y-auto">
          {currentFiles.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-neutral-400 text-center">
              <Folder className="w-12 h-12 stroke-[1.2] mb-2 opacity-50" />
              <p className="text-sm font-medium">This folder is empty</p>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
              {currentFiles.map((file) => {
                const isSelected = selectedFileId === file.id;
                return (
                  <div
                    key={file.id}
                    onClick={() => setSelectedFileId(file.id)}
                    onDoubleClick={() => handleDoubleClickFile(file)}
                    className={`p-3 rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all border ${
                      isSelected
                        ? 'bg-blue-600/15 border-blue-500 ring-2 ring-blue-500/30'
                        : 'hover:bg-neutral-100 dark:hover:bg-neutral-800/60 border-transparent'
                    }`}
                  >
                    {file.type === 'folder' ? (
                      <Folder className="w-12 h-12 text-sky-500 mb-1" />
                    ) : file.type === 'image' ? (
                      <div className="w-12 h-12 rounded-lg overflow-hidden border border-neutral-300 dark:border-neutral-700 mb-1">
                        <img src={file.url} alt={file.name} className="w-full h-full object-cover" />
                      </div>
                    ) : file.type === 'code' ? (
                      <FileCode className="w-12 h-12 text-emerald-500 mb-1" />
                    ) : (
                      <FileText className="w-12 h-12 text-slate-400 mb-1" />
                    )}

                    <span className="text-xs font-medium text-center truncate w-full mt-1">
                      {file.name}
                    </span>
                    <span className="text-[10px] text-neutral-400">{file.size || 'Item'}</span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
              {currentFiles.map((file) => {
                const isSelected = selectedFileId === file.id;
                return (
                  <div
                    key={file.id}
                    onClick={() => setSelectedFileId(file.id)}
                    onDoubleClick={() => handleDoubleClickFile(file)}
                    className={`px-3 py-2 rounded-lg flex items-center justify-between text-xs cursor-pointer transition-colors ${
                      isSelected ? 'bg-blue-600 text-white font-medium' : 'hover:bg-neutral-100 dark:hover:bg-neutral-800'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      {file.type === 'folder' ? (
                        <Folder className="w-4 h-4 text-sky-500" />
                      ) : file.type === 'image' ? (
                        <ImageIcon className="w-4 h-4 text-pink-500" />
                      ) : (
                        <FileText className="w-4 h-4 text-slate-400" />
                      )}
                      <span>{file.name}</span>
                    </div>
                    <div className="flex items-center space-x-6 text-neutral-400">
                      <span>{file.size || 'Folder'}</span>
                      <span>{file.updatedAt}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Create File Modal */}
      {isCreatingFile && (
        <div className="fixed inset-0 z-[10000] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl p-5 w-80 shadow-2xl">
            <h3 className="text-sm font-bold mb-3">Create New Item</h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-neutral-400 mb-1">Name</label>
                <input
                  type="text"
                  value={newFileName}
                  onChange={(e) => setNewFileName(e.target.value)}
                  placeholder="e.g. MyNotes.txt"
                  className="w-full bg-neutral-100 dark:bg-neutral-800 p-2 rounded-md outline-none border border-neutral-300 dark:border-neutral-700"
                />
              </div>
              <div>
                <label className="block text-neutral-400 mb-1">Type</label>
                <select
                  value={newFileType}
                  onChange={(e: any) => setNewFileType(e.target.value)}
                  className="w-full bg-neutral-100 dark:bg-neutral-800 p-2 rounded-md outline-none border border-neutral-300 dark:border-neutral-700"
                >
                  <option value="file">Text Document (.md / .txt)</option>
                  <option value="code">Code Script (.js / .py)</option>
                  <option value="folder">Folder</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end space-x-2 mt-5">
              <button
                onClick={() => setIsCreatingFile(false)}
                className="px-3 py-1.5 rounded-md text-xs bg-neutral-200 dark:bg-neutral-800"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateNew}
                className="px-3 py-1.5 rounded-md text-xs bg-blue-600 text-white font-medium"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick Look Modal */}
      {quickLookFile && (
        <div
          className="fixed inset-0 z-[10000] bg-black/60 backdrop-blur-md flex items-center justify-center p-6"
          onClick={() => setQuickLookFile(null)}
        >
          <div
            className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
              <div className="flex items-center space-x-2 text-sm font-semibold">
                <Eye className="w-4 h-4 text-blue-500" />
                <span>Quick Look: {quickLookFile.name}</span>
              </div>
              <button
                onClick={() => setQuickLookFile(null)}
                className="p-1 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto flex-1">
              {quickLookFile.type === 'image' && quickLookFile.url ? (
                <img
                  src={quickLookFile.url}
                  alt={quickLookFile.name}
                  className="max-h-96 mx-auto rounded-lg shadow-lg object-contain"
                />
              ) : (
                <pre className="font-mono text-xs p-4 bg-neutral-100 dark:bg-neutral-950 rounded-xl whitespace-pre-wrap">
                  {quickLookFile.content || 'No text content preview available.'}
                </pre>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
