import React, { useState } from 'react';
import { useOS } from '../../context/OSContext';
import { NoteItem } from '../../types/os';
import {
  FileText,
  Plus,
  Trash2,
  Pin,
  Search,
  Folder,
  CheckSquare,
  Bold,
  Italic,
  List
} from 'lucide-react';

interface NotesAppProps {
  customData?: { noteId?: string };
}

export const NotesApp: React.FC<NotesAppProps> = ({ customData }) => {
  const { notes, addNote, updateNote, deleteNote } = useOS();

  const [activeFolder, setActiveFolder] = useState<'All' | 'Personal' | 'Work' | 'Ideas'>('All');
  const [selectedNoteId, setSelectedNoteId] = useState<string>(
    customData?.noteId || notes[0]?.id || ''
  );
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNotes = notes.filter((n) => {
    const matchesFolder = activeFolder === 'All' || n.folder === activeFolder;
    const matchesQuery =
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFolder && matchesQuery;
  });

  const selectedNote = notes.find((n) => n.id === selectedNoteId) || filteredNotes[0];

  const handleCreateNote = () => {
    const newNote = {
      title: 'Untitled Note',
      content: '',
      folder: activeFolder === 'All' ? 'Personal' : activeFolder,
      isPinned: false,
    };
    addNote(newNote);
  };

  return (
    <div className="flex h-full w-full bg-[#fdfcfb] dark:bg-stone-900 text-stone-800 dark:text-stone-100 select-none overflow-hidden">
      {/* Folder Navigation Column */}
      <div className="w-44 bg-[#f4f1ea]/90 dark:bg-stone-900/90 border-r border-stone-200 dark:border-stone-800 p-3 flex flex-col justify-between">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-2 px-2">
            Folders
          </div>
          <div className="space-y-0.5">
            {(['All', 'Personal', 'Work', 'Ideas'] as const).map((folder) => {
              const isActive = activeFolder === folder;
              const count = notes.filter((n) => folder === 'All' || n.folder === folder).length;

              return (
                <button
                  key={folder}
                  onClick={() => setActiveFolder(folder)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-amber-600/20 text-amber-950 dark:text-amber-200 font-semibold shadow-xs'
                      : 'hover:bg-stone-200/60 dark:hover:bg-stone-800/60 text-stone-700 dark:text-stone-200'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Folder className="w-3.5 h-3.5 text-amber-700 dark:text-amber-500" />
                    <span>{folder}</span>
                  </div>
                  <span className="text-[10px] opacity-80">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={handleCreateNote}
          className="w-full py-2 bg-amber-700 hover:bg-amber-800 text-white rounded-xl text-xs font-semibold flex items-center justify-center space-x-1 shadow-md transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>New Note</span>
        </button>
      </div>

      {/* Notes List Column */}
      <div className="w-64 bg-[#edeae4]/40 dark:bg-stone-900/60 border-r border-stone-200 dark:border-stone-800 flex flex-col">
        {/* Search Header */}
        <div className="p-2 border-b border-stone-200 dark:border-stone-800">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notes..."
              className="w-full bg-stone-200/60 dark:bg-stone-800 rounded-lg py-1 pl-8 pr-2 text-xs outline-none focus:ring-1 focus:ring-amber-600"
            />
          </div>
        </div>

        {/* Note Cards List */}
        <div className="flex-1 overflow-y-auto divide-y divide-stone-200/60 dark:divide-stone-800 p-1">
          {filteredNotes.map((note) => {
            const isSelected = selectedNote?.id === note.id;
            return (
              <div
                key={note.id}
                onClick={() => setSelectedNoteId(note.id)}
                className={`p-3 rounded-xl cursor-pointer transition-colors ${
                  isSelected
                    ? 'bg-amber-600/15 border border-amber-600/30 text-amber-950 dark:text-amber-100 font-medium'
                    : 'hover:bg-stone-200/50 dark:hover:bg-stone-800/50'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-xs truncate max-w-[170px]">{note.title}</span>
                  {note.isPinned && <Pin className="w-3 h-3 text-amber-600 fill-current" />}
                </div>
                <p className="text-[11px] text-stone-600 dark:text-stone-400 line-clamp-2 leading-tight">
                  {note.content || 'No additional text'}
                </p>
                <div className="text-[9px] text-stone-400 mt-1.5">{note.updatedAt}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Note Editor View */}
      <div className="flex-1 flex flex-col bg-[#fdfcfb] dark:bg-stone-950 overflow-hidden">
        {selectedNote ? (
          <>
            {/* Editor Toolbar */}
            <div className="h-10 px-4 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between bg-[#edeae4]/30 dark:bg-stone-900/30">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => updateNote(selectedNote.id, { isPinned: !selectedNote.isPinned })}
                  className={`p-1.5 rounded hover:bg-stone-200 dark:hover:bg-stone-800 ${
                    selectedNote.isPinned ? 'text-amber-600' : 'text-stone-400'
                  }`}
                  title="Pin Note"
                >
                  <Pin className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => deleteNote(selectedNote.id)}
                  className="p-1.5 rounded hover:bg-red-500 hover:text-white text-stone-400"
                  title="Delete Note"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Note Input Fields */}
            <div className="flex-1 p-6 flex flex-col space-y-4 overflow-y-auto">
              <input
                type="text"
                value={selectedNote.title}
                onChange={(e) => updateNote(selectedNote.id, { title: e.target.value })}
                placeholder="Note Title"
                className="text-2xl font-serif font-bold bg-transparent outline-none border-b border-transparent focus:border-amber-600/40 pb-1 text-stone-900 dark:text-stone-100"
              />
              <textarea
                value={selectedNote.content}
                onChange={(e) => updateNote(selectedNote.id, { content: e.target.value })}
                placeholder="Start typing your note..."
                className="flex-1 w-full bg-transparent outline-none resize-none text-sm font-serif italic leading-relaxed text-stone-800 dark:text-stone-200"
              />
            </div>
          </>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-stone-400">
            <FileText className="w-12 h-12 stroke-[1.2] mb-2" />
            <p className="text-sm font-medium">Select or create a note</p>
          </div>
        )}
      </div>
    </div>
  );
};
