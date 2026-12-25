import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../data/cantinaData';
import { EditorialImage } from './EditorialImage';

interface GalleryLightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function GalleryLightbox({
  photos,
  activeIndex,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onNavigate('prev');
      } else if (event.key === 'ArrowRight') {
        onNavigate('next');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, onClose, onNavigate]);

  if (activeIndex === null || !photos[activeIndex]) {
    return null;
  }

  const current = photos[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo preview: ${current.title}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141311]/92 p-4 sm:p-8"
    >
      <div className="relative max-w-4xl w-full bg-[#1C1B19] border border-[#FAF7F2]/15 rounded-sm overflow-hidden text-[#FAF7F2]">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#FAF7F2]/12">
          <div className="text-xs tracking-wider uppercase text-[#FAF7F2]/75 tabular-nums">
            <span>{current.category}</span>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span>
              {activeIndex + 1} / {photos.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo preview"
            className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] text-[#FAF7F2]/80 hover:text-[#FAF7F2] hover:bg-[#FAF7F2]/10 rounded-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B84A2E]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative aspect-[4/3] max-h-[65vh] w-full bg-[#141311]">
          <EditorialImage
            src={current.src}
            alt={current.alt}
            loading="eager"
            fallbackTitle={current.title}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 border-t border-[#FAF7F2]/12">
          <div>
            <h3 className="font-display text-lg font-medium text-[#FAF7F2]">{current.title}</h3>
            <p className="text-sm text-[#FAF7F2]/75 mt-0.5">{current.caption}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('prev')}
              aria-label="Previous gallery photo"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] border border-[#FAF7F2]/25 hover:border-[#FAF7F2] rounded-sm text-[#FAF7F2] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B84A2E]"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('next')}
              aria-label="Next gallery photo"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] border border-[#FAF7F2]/25 hover:border-[#FAF7F2] rounded-sm text-[#FAF7F2] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B84A2E]"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
