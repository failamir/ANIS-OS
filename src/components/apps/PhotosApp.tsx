import React, { useState } from 'react';
import { useOS } from '../../context/OSContext';
import { Image as ImageIcon, Check, Sliders, Monitor } from 'lucide-react';

interface PhotosAppProps {
  customData?: { photoUrl?: string };
}

export const PhotosApp: React.FC<PhotosAppProps> = ({ customData }) => {
  const { updateSettings, showToast } = useOS();

  const photos = [
    {
      id: 'p1',
      title: 'Yosemite Valley Night',
      url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 'p2',
      title: 'Pacific Sunset',
      url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 'p3',
      title: 'macOS Sequoia Forest',
      url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 'p4',
      title: 'Obsidian Abstract Glow',
      url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  const [selectedPhoto, setSelectedPhoto] = useState(
    photos.find((p) => p.url === customData?.photoUrl) || photos[0]
  );

  return (
    <div className="flex flex-col h-full w-full bg-slate-900 text-white select-none overflow-hidden">
      {/* Top Header */}
      <div className="p-3 border-b border-slate-800 flex items-center justify-between bg-slate-950/80">
        <div className="flex items-center space-x-2 text-xs font-semibold">
          <ImageIcon className="w-4 h-4 text-purple-400" />
          <span>{selectedPhoto.title}</span>
        </div>
        <button
          onClick={() => {
            updateSettings({ wallpaper: selectedPhoto.url });
            showToast('Set as Desktop Wallpaper');
          }}
          className="px-3 py-1 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs font-semibold flex items-center space-x-1.5 shadow-md"
        >
          <Monitor className="w-3.5 h-3.5" />
          <span>Set as Wallpaper</span>
        </button>
      </div>

      {/* Main Image Lightbox Preview */}
      <div className="flex-1 p-6 flex items-center justify-center bg-black/80 overflow-hidden">
        <img
          src={selectedPhoto.url}
          alt={selectedPhoto.title}
          className="max-h-full max-w-full rounded-2xl shadow-2xl object-contain border border-white/10"
        />
      </div>

      {/* Bottom Thumbnail Strip */}
      <div className="h-20 bg-slate-950 p-2 border-t border-slate-800 flex items-center justify-center space-x-3 overflow-x-auto">
        {photos.map((p) => {
          const isSelected = selectedPhoto.id === p.id;
          return (
            <div
              key={p.id}
              onClick={() => setSelectedPhoto(p)}
              className={`w-20 h-14 rounded-lg overflow-hidden border-2 cursor-pointer transition-all flex-shrink-0 ${
                isSelected ? 'border-blue-500 scale-105 ring-2 ring-blue-500/50' : 'border-slate-800 opacity-60 hover:opacity-100'
              }`}
            >
              <img src={p.url} alt={p.title} className="w-full h-full object-cover" />
            </div>
          );
        })}
      </div>
    </div>
  );
};
