import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { PRESET_MINUTES } from '../constants';
import { parseManualDuration } from '../lib/time';
import { PauseIcon, PlayIcon, ResetIcon } from './icons';

interface TimerControlsProps {
  initialSeconds: number;
  remainingMs: number;
  isRunning: boolean;
  onToggle: () => void;
  onReset: () => void;
  onAdjust: (deltaSeconds: number) => void;
  onSetPreset: (minutes: number) => void;
  onApplyManual: (hours: number, minutes: number, seconds: number) => void;
}

const quickAdjustments = [
  { label: '-1 Mnt', seconds: -60, tone: 'danger' },
  { label: '-10 Dtk', seconds: -10, tone: 'danger' },
  { label: '+10 Dtk', seconds: 10, tone: 'success' },
  { label: '+1 Mnt', seconds: 60, tone: 'success' },
  { label: '+5 Mnt', seconds: 300, tone: 'success' },
] as const;

export function TimerControls({
  initialSeconds,
  remainingMs,
  isRunning,
  onToggle,
  onReset,
  onAdjust,
  onSetPreset,
  onApplyManual,
}: TimerControlsProps) {
  const [manualHours, setManualHours] = useState('0');
  const [manualMinutes, setManualMinutes] = useState('10');
  const [manualSeconds, setManualSeconds] = useState('0');
  const [manualError, setManualError] = useState<string | null>(null);
  const [resetArmed, setResetArmed] = useState(false);

  const hasProgress = remainingMs < initialSeconds * 1000 && remainingMs > 0;
  const startPauseLabel = isRunning ? 'Jeda Timer' : hasProgress ? 'Lanjutkan Timer' : 'Mulai Timer';

  useEffect(() => {
    if (!resetArmed) return;
    const timeoutId = window.setTimeout(() => setResetArmed(false), 3000);
    return () => window.clearTimeout(timeoutId);
  }, [resetArmed]);

  useEffect(() => {
    setManualHours(String(Math.floor(initialSeconds / 3600)));
    setManualMinutes(String(Math.floor((initialSeconds % 3600) / 60)));
    setManualSeconds(String(initialSeconds % 60));
    setManualError(null);
  }, [initialSeconds]);

  const handleReset = () => {
    if (!resetArmed && (isRunning || hasProgress)) {
      setResetArmed(true);
      return;
    }

    setResetArmed(false);
    onReset();
  };

  const applyPreset = (minutes: number) => {
    setManualHours(String(Math.floor(minutes / 60)));
    setManualMinutes(String(minutes % 60));
    setManualSeconds('0');
    setManualError(null);
    setResetArmed(false);
    onSetPreset(minutes);
  };

  const applyManual = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = parseManualDuration(manualHours, manualMinutes, manualSeconds);

    if (!parsed) {
      setManualError('Durasi minimal harus lebih dari 0 detik.');
      return;
    }

    setManualHours(String(parsed.hours));
    setManualMinutes(String(parsed.minutes));
    setManualSeconds(String(parsed.seconds));
    setManualError(null);
    setResetArmed(false);
    onApplyManual(parsed.hours, parsed.minutes, parsed.seconds);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-5 flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={onToggle}
          className={`sm:col-span-2 flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl bg-gradient-to-r text-white font-extrabold text-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] ${
            isRunning
              ? 'from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600'
              : 'from-[#265D1B] to-[#3A8426] hover:from-[#1f4d16] hover:to-[#30701f]'
          }`}
        >
          {isRunning ? <PauseIcon className="w-6 h-6" /> : <PlayIcon className="w-6 h-6" />}
          <span>{startPauseLabel}</span>
          <kbd className="hidden sm:inline-block ml-1 px-2 py-0.5 text-xs font-semibold bg-white/20 rounded-md">
            Space
          </kbd>
        </button>

        <button
          type="button"
          onClick={handleReset}
          className={`flex items-center justify-center gap-2 py-4 px-5 rounded-xl font-bold text-base border transition-all active:scale-[0.98] ${
            resetArmed
              ? 'bg-rose-600 hover:bg-rose-700 text-white border-rose-700'
              : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
          }`}
        >
          <ResetIcon className="w-5 h-5" />
          <span>{resetArmed ? 'Yakin Reset?' : 'Reset'}</span>
          <kbd
            className={`hidden sm:inline-block px-1.5 py-0.5 text-xs font-semibold rounded border ${
              resetArmed
                ? 'bg-white/20 text-white border-white/30'
                : 'bg-white text-slate-500 border-slate-300'
            }`}
          >
            R
          </kbd>
        </button>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          Penyesuaian Cepat (Live Saat Jalan / Berhenti)
        </label>
        <div className="grid grid-cols-5 gap-2">
          {quickAdjustments.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onAdjust(item.seconds)}
              className={`py-2.5 px-2 rounded-xl font-bold text-xs sm:text-sm border transition active:scale-95 ${
                item.tone === 'danger'
                  ? 'bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200'
                  : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          Preset Waktu Cepat
        </label>
        <div className="flex flex-wrap gap-2">
          {PRESET_MINUTES.map((minutes, index) => {
            const isActive = initialSeconds === minutes * 60;
            return (
              <button
                key={minutes}
                type="button"
                aria-pressed={isActive}
                aria-keyshortcuts={String(index + 1)}
                title={`Pintasan: ${index + 1}`}
                onClick={() => applyPreset(minutes)}
                className={`px-3.5 py-2 rounded-xl font-bold text-sm border transition ${
                  isActive
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                    : 'bg-slate-100 hover:bg-emerald-100 hover:text-emerald-800 text-slate-700 border-slate-200'
                }`}
              >
                {String(minutes).padStart(2, '0')}:00
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={applyManual} className="pt-3 border-t border-slate-100">
        <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          Atur Waktu Manual
        </span>
        <div className="flex flex-wrap items-end gap-2.5">
          <div className="w-20">
            <label htmlFor="manual-hours" className="block text-[11px] font-semibold text-slate-500 mb-1">
              Jam (HH)
            </label>
            <input
              id="manual-hours"
              type="number"
              min="0"
              max="99"
              value={manualHours}
              onChange={(event) => {
                setManualHours(event.target.value);
                if (manualError) setManualError(null);
              }}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-center font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <span className="pb-2.5 font-bold text-slate-400" aria-hidden="true">:</span>
          <div className="w-20">
            <label htmlFor="manual-minutes" className="block text-[11px] font-semibold text-slate-500 mb-1">
              Menit (MM)
            </label>
            <input
              id="manual-minutes"
              type="number"
              min="0"
              max="59"
              value={manualMinutes}
              onChange={(event) => {
                setManualMinutes(event.target.value);
                if (manualError) setManualError(null);
              }}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-center font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <span className="pb-2.5 font-bold text-slate-400" aria-hidden="true">:</span>
          <div className="w-20">
            <label htmlFor="manual-seconds" className="block text-[11px] font-semibold text-slate-500 mb-1">
              Detik (SS)
            </label>
            <input
              id="manual-seconds"
              type="number"
              min="0"
              max="59"
              value={manualSeconds}
              onChange={(event) => {
                setManualSeconds(event.target.value);
                if (manualError) setManualError(null);
              }}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-center font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-sm shadow-sm transition active:scale-95"
          >
            Terapkan
          </button>
        </div>
        {manualError ? (
          <p role="alert" className="mt-2 text-xs font-semibold text-rose-600">
            {manualError}
          </p>
        ) : null}
      </form>
    </div>
  );
}
