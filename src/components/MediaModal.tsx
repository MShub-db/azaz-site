import { X } from 'lucide-react';
import { useEffect } from 'react';
import { FacilityPhoto } from '../data/facilityData';

interface MediaModalProps {
  photo: FacilityPhoto | null;
  onClose: () => void;
}

export function MediaModal({ photo, onClose }: MediaModalProps) {
  useEffect(() => {
    if (!photo) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [photo, onClose]);

  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-lg border border-slate-700 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
          <div>
            <p className="text-xs font-medium text-sky-700">{photo.areaLabel}</p>
            <h3 id="lightbox-title" className="font-display text-base font-semibold text-slate-900">
              {photo.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo preview"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[75vh] overflow-y-auto bg-slate-100 p-3 sm:p-4">
          <img
            src={photo.src}
            alt={photo.title}
            referrerPolicy="no-referrer"
            className="mx-auto h-auto max-h-[68vh] w-auto rounded border border-slate-200 object-contain"
          />
        </div>

        <div className="border-t border-slate-200 bg-white px-5 py-3 text-sm text-slate-600">
          {photo.caption}
        </div>
      </div>
    </div>
  );
}
