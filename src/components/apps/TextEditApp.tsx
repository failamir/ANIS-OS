import React, { useState } from 'react';
import { useOS } from '../../context/OSContext';
import { FileText, Save, Code, FileCode } from 'lucide-react';

interface TextEditAppProps {
  customData?: { fileId?: string };
}

export const TextEditApp: React.FC<TextEditAppProps> = ({ customData }) => {
  const { files, updateFileContent, addFile, showToast } = useOS();

  const fileMatch = files.find((f) => f.id === customData?.fileId);

  const [filename, setFilename] = useState(fileMatch?.name || 'Untitled_Document.txt');
  const [content, setContent] = useState(fileMatch?.content || '');

  const handleSave = () => {
    if (fileMatch) {
      updateFileContent(fileMatch.id, content);
      showToast(`Saved changes to ${fileMatch.name}`);
    } else {
      addFile({
        name: filename,
        type: filename.endsWith('.js') || filename.endsWith('.ts') ? 'code' : 'file',
        parentId: 'f-desktop',
        content,
        size: `${Math.round(content.length / 1024 * 10) / 10 || 0.5} KB`,
      });
      showToast(`Saved ${filename} to Desktop`);
    }
  };

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const charCount = content.length;

  return (
    <div className="flex flex-col h-full w-full bg-white dark:bg-neutral-900 text-slate-800 dark:text-slate-100 select-none overflow-hidden font-sans">
      {/* Top Header Bar */}
      <div className="h-10 px-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between bg-neutral-50 dark:bg-neutral-950">
        <div className="flex items-center space-x-2">
          <FileCode className="w-4 h-4 text-emerald-500" />
          <input
            type="text"
            value={filename}
            onChange={(e) => setFilename(e.target.value)}
            className="bg-transparent font-semibold text-xs outline-none border-b border-transparent focus:border-emerald-500"
          />
        </div>

        <div className="flex items-center space-x-3 text-xs text-neutral-400">
          <span>{wordCount} words</span>
          <span>{charCount} chars</span>
          <button
            onClick={handleSave}
            className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-md font-semibold flex items-center space-x-1 shadow-sm"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save</span>
          </button>
        </div>
      </div>

      {/* Editor Canvas Area */}
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Type text or code here..."
        className="flex-1 w-full p-6 bg-transparent outline-none resize-none font-mono text-xs leading-relaxed text-slate-800 dark:text-slate-200"
      />
    </div>
  );
};
