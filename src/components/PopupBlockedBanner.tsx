import { AlertTriangleIcon, CloseIcon } from './icons';

interface PopupBlockedBannerProps {
  visible: boolean;
  onRetry: () => void;
  onUseFullscreen: () => void;
  onDismiss: () => void;
}

export function PopupBlockedBanner({ visible, onRetry, onUseFullscreen, onDismiss }: PopupBlockedBannerProps) {
  if (!visible) return null;

  return (
    <div className="bg-amber-50 border-b border-amber-200">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <AlertTriangleIcon className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-sm text-amber-900">
            <p className="font-bold">Window Proyektor diblokir oleh browser.</p>
            <p className="text-amber-800 text-xs sm:text-sm">
              Izinkan pop-up untuk situs ini lalu coba lagi, atau gunakan <strong>Layar Penuh (Tab Ini)</strong>.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRetry}
            className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition"
          >
            Coba Lagi
          </button>
          <button
            type="button"
            onClick={onUseFullscreen}
            className="px-3 py-1.5 rounded-lg bg-white hover:bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold transition"
          >
            Layar Penuh (Tab Ini)
          </button>
          <button
            type="button"
            onClick={onDismiss}
            className="p-1.5 text-amber-700 hover:text-amber-950"
            aria-label="Tutup"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
