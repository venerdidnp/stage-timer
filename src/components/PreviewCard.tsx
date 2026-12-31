import { formatEstimatedFinishTime, formatTime } from '../lib/time';
import type { DisplayPayload } from '../types';
import { ProjectorStage } from './stage/ProjectorStage';

interface PreviewCardProps {
  payload: DisplayPayload;
  initialSeconds: number;
  remainingMs: number;
  isRunning: boolean;
  isFinished: boolean;
  isPaused: boolean;
  warningEffect: boolean;
}

export function PreviewCard({
  payload,
  initialSeconds,
  remainingMs,
  isRunning,
  isFinished,
  isPaused,
  warningEffect,
}: PreviewCardProps) {
  const statusLabel = isRunning ? 'Berjalan' : isFinished ? 'Selesai' : isPaused ? 'Dijeda' : 'Siap';
  const totalMs = Math.max(1000, initialSeconds * 1000);
  const remainingPercent = Math.min(100, Math.max(0, Math.round((remainingMs / totalMs) * 100)));
  const remainingSeconds = remainingMs / 1000;
  const remainingLabel = formatTime(remainingSeconds, remainingSeconds >= 3600);
  const barColorClass = !warningEffect
    ? 'bg-emerald-500'
    : remainingSeconds <= 10
      ? 'bg-rose-600'
      : remainingSeconds <= 60
        ? 'bg-amber-500'
        : 'bg-emerald-500';

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`w-2.5 h-2.5 rounded-full ${
              isRunning ? 'bg-emerald-500 animate-pulse' : isFinished ? 'bg-rose-500' : 'bg-slate-400'
            }`}
          />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
            Live Preview Layar Proyektor (16:9)
          </span>
        </div>
        <span className="text-xs font-semibold text-slate-500">
          {statusLabel} &bull; {payload.text} ({remainingPercent}%)
          {isRunning && remainingMs > 0 ? (
            <> &bull; Selesai &plusmn; {formatEstimatedFinishTime(remainingMs)}</>
          ) : null}
        </span>
      </div>

      <div className="p-3 sm:p-4 bg-slate-900/5">
        <div className="rounded-xl overflow-hidden shadow-md ring-1 ring-slate-900/10">
          <ProjectorStage payload={payload} isPreview />
        </div>
      </div>

      <div
        role="progressbar"
        aria-label="Sisa waktu timer"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={remainingPercent}
        aria-valuetext={`Sisa waktu ${remainingLabel} (${remainingPercent}%)`}
        className="h-1.5 w-full bg-slate-100"
      >
        <div
          className={`h-full transition-[width,background-color] duration-300 ${barColorClass}`}
          style={{ width: `${remainingPercent}%` }}
        />
      </div>
    </div>
  );
}
