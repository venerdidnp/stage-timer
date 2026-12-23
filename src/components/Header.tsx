import { useEffect, useState } from 'react';
import { copyText } from '../lib/clipboard';
import { buildProjectorUrl } from '../lib/sync';
import { BrandClockIcon, CheckIcon, CopyIcon, ExpandIcon, EyeOffIcon, ProjectorIcon } from './icons';

interface HeaderProps {
  projectorConnected: boolean;
  isBlackout: boolean;
  onToggleBlackout: () => void;
  onOpenProjector: () => void;
  onEnterFullscreen: () => void;
}

export function Header({
  projectorConnected,
  isBlackout,
  onToggleBlackout,
  onOpenProjector,
  onEnterFullscreen,
}: HeaderProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeoutId = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timeoutId);
  }, [copied]);

  const handleCopyProjectorLink = async () => {
    if (await copyText(buildProjectorUrl(window.location.href))) {
      setCopied(true);
    }
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5EC738] to-[#265D1B] flex items-center justify-center text-white shadow-md">
            <BrandClockIcon className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-lg sm:text-xl font-extrabold text-slate-800 tracking-tight leading-none">
                Event Countdown Controller
              </h1>
              <span
                role="status"
                aria-live="polite"
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors ${
                  projectorConnected
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-slate-100 text-slate-600 border-slate-200'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    projectorConnected ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'
                  }`}
                />
                <span>{projectorConnected ? 'Terhubung ke Layar Proyektor' : 'Belum Dibuka'}</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">Panel Kontrol Operator &bull; Dual-Screen Layar Proyektor</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={isBlackout}
            onClick={onToggleBlackout}
            className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl font-semibold text-sm border transition-all active:scale-[0.98] ${
              isBlackout
                ? 'bg-rose-600 hover:bg-rose-700 text-white border-rose-700 shadow-sm'
                : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300'
            }`}
          >
            <EyeOffIcon className="w-4 h-4" />
            <span>{isBlackout ? 'Blackout Aktif (B)' : 'Blackout (B)'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyProjectorLink}
            aria-live="polite"
            title="Salin tautan layar proyektor untuk dibuka di jendela lain"
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-semibold text-sm border border-slate-300 transition-all active:scale-[0.98]"
          >
            {copied ? (
              <CheckIcon className="w-4 h-4 text-emerald-600" />
            ) : (
              <CopyIcon className="w-4 h-4" />
            )}
            <span>{copied ? 'Tautan Tersalin' : 'Salin Tautan Proyektor'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenProjector}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#4DB32D] to-[#3B9A22] hover:from-[#43a126] hover:to-[#2e8019] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
          >
            <ProjectorIcon className="w-4 h-4" />
            <span>Buka Layar Proyektor (Window Baru)</span>
          </button>

          <button
            type="button"
            onClick={onEnterFullscreen}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-semibold text-sm shadow-sm transition-all active:scale-[0.98]"
          >
            <ExpandIcon className="w-4 h-4" />
            <span className="hidden sm:inline">Layar Penuh (Tab Ini)</span>
            <span className="sm:hidden">Layar Penuh</span>
          </button>
        </div>
      </div>
    </header>
  );
}
