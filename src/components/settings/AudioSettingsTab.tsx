import { playEventChime } from '../../lib/chime';
import { SoundIcon } from '../icons';
import type { SettingsTabProps } from './types';

export function AudioSettingsTab({ settings, onChange }: SettingsTabProps) {
  return (
    <div className="p-5 flex flex-col gap-4">
      <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
        <div className="pr-3">
          <span className="block text-sm font-bold text-slate-700">Efek Peringatan &lt; 1 Menit</span>
          <span className="block text-xs text-slate-500">
            Angka berubah oranye saat &lt; 60 detik, dan merah tua berdenyut halus saat &lt; 10 detik terakhir.
          </span>
        </div>
        <input
          type="checkbox"
          checked={settings.warningEffect}
          onChange={(event) => onChange({ warningEffect: event.target.checked })}
          className="w-5 h-5 accent-emerald-600 rounded cursor-pointer shrink-0"
        />
      </label>

      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col gap-3">
        <label className="flex items-center justify-between cursor-pointer">
          <div className="pr-3">
            <span className="block text-sm font-bold text-slate-700">Bunyikan Bel Saat Waktu Habis</span>
            <span className="block text-xs text-slate-500">
              Menggunakan Web Audio API (suara chime acara elegan, tanpa file audio eksternal).
            </span>
          </div>
          <input
            type="checkbox"
            checked={settings.audioChime}
            onChange={(event) => onChange({ audioChime: event.target.checked })}
            className="w-5 h-5 accent-emerald-600 rounded cursor-pointer shrink-0"
          />
        </label>
        <button
          type="button"
          onClick={playEventChime}
          className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-emerald-50 text-emerald-700 font-bold text-sm border border-emerald-200 flex items-center justify-center gap-2 transition active:scale-[0.98]"
        >
          <SoundIcon className="w-4 h-4" />
          <span>Tes Suara Bel Acara</span>
        </button>
      </div>

      <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-900 leading-relaxed">
        <strong className="block mb-1">Tips Operator:</strong>
        Timer menggunakan kalkulasi timestamp <code className="bg-white px-1 py-0.5 rounded">Date.now()</code>{' '}
        sehingga waktu tetap 100% akurat meskipun tab browser di-minimize atau laptop berpindah jendela.
      </div>
    </div>
  );
}
