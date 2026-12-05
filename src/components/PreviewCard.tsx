import type { DisplayPayload } from '../types';
import { ProjectorStage } from './stage/ProjectorStage';

interface PreviewCardProps {
  payload: DisplayPayload;
  isRunning: boolean;
  isFinished: boolean;
}

export function PreviewCard({ payload, isRunning, isFinished }: PreviewCardProps) {
  const statusLabel = isRunning ? 'Berjalan' : isFinished ? 'Selesai' : 'Siap / Jeda';

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
            Live Preview Layar Proyektor (16:9)
          </span>
        </div>
        <span className="text-xs font-semibold text-slate-500">
          {statusLabel} &bull; {payload.text}
        </span>
      </div>

      <div className="p-3 sm:p-4 bg-slate-900/5">
        <div className="rounded-xl overflow-hidden shadow-md ring-1 ring-slate-900/10">
          <ProjectorStage payload={payload} />
        </div>
      </div>
    </div>
  );
}
