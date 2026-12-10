import { useEffect } from 'react';
import { getImageUrl } from '../services/apiService';

export default function PhotoLightbox({ photos, index, onClose, onNavigate }: {
  photos: string[];
  index: number;
  onClose: () => void;
  onNavigate: (i: number) => void;
}) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((index + 1) % photos.length);
      if (e.key === 'ArrowLeft') onNavigate((index - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [index, photos.length, onClose, onNavigate]);

  if (index < 0 || !photos[index]) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4" onClick={onClose}>
      <button
        onClick={onClose}
        aria-label="Закрыть"
        className="absolute top-4 right-4 w-11 h-11 bg-white/10 hover:bg-white/25 text-white rounded-full flex items-center justify-center transition-colors z-10"
      >
        <i className="fas fa-times"></i>
      </button>

      {photos.length > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); onNavigate((index - 1 + photos.length) % photos.length); }}
            aria-label="Назад"
            className="absolute left-3 md:left-6 w-11 h-11 bg-white/10 hover:bg-white/25 text-white rounded-full flex items-center justify-center transition-colors z-10"
          >
            <i className="fas fa-chevron-left"></i>
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onNavigate((index + 1) % photos.length); }}
            aria-label="Вперёд"
            className="absolute right-3 md:right-6 w-11 h-11 bg-white/10 hover:bg-white/25 text-white rounded-full flex items-center justify-center transition-colors z-10"
          >
            <i className="fas fa-chevron-right"></i>
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/10 text-white text-sm font-semibold px-4 py-1.5 rounded-full">
            {index + 1} / {photos.length}
          </div>
        </>
      )}

      <img
        src={getImageUrl(photos[index])}
        alt=""
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] max-w-[92vw] object-contain rounded-2xl shadow-2xl"
      />
    </div>
  );
}
