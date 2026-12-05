import type { SettingsTabProps } from './types';

export function TextSettingsTab({ settings, onChange }: SettingsTabProps) {
  return (
    <div className="p-5 flex flex-col gap-5">
      <div>
        <label htmlFor="labelText" className="block text-sm font-bold text-slate-700 mb-1">
          Judul / Keterangan di Layar <span className="font-normal text-slate-400">(Opsional)</span>
        </label>
        <input
          id="labelText"
          type="text"
          placeholder="Contoh: ACARA SEGERA DIMULAI / COFFEE BREAK"
          value={settings.labelText}
          onChange={(event) => onChange({ labelText: event.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <p className="text-xs text-slate-500 mt-1">
          Kosongkan agar tampilan kertas 100% sama persis dengan desain awal.
        </p>
      </div>

      <div>
        <label className="block text-sm font-bold text-slate-700 mb-1.5">Tampilan Saat Waktu Habis</label>
        <div className="grid grid-cols-2 gap-2 mb-2.5">
          <label className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50">
            <input
              type="radio"
              name="finishMode"
              value="zero"
              checked={settings.finishMode === 'zero'}
              onChange={() => onChange({ finishMode: 'zero' })}
              className="accent-emerald-600"
            />
            <span className="text-sm font-semibold text-slate-700">Tetap 00:00</span>
          </label>
          <label className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50">
            <input
              type="radio"
              name="finishMode"
              value="text"
              checked={settings.finishMode === 'text'}
              onChange={() => onChange({ finishMode: 'text' })}
              className="accent-emerald-600"
            />
            <span className="text-sm font-semibold text-slate-700">Teks Kustom</span>
          </label>
        </div>
        <input
          id="finishText"
          type="text"
          value={settings.finishText}
          disabled={settings.finishMode !== 'text'}
          onChange={(event) => onChange({ finishText: event.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-800 disabled:bg-slate-100 disabled:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label htmlFor="timerScale" className="text-sm font-bold text-slate-700">
            Ukuran Teks Timer
          </label>
          <span className="text-xs font-extrabold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700">
            {settings.timerScale}%
          </span>
        </div>
        <input
          id="timerScale"
          type="range"
          min="60"
          max="140"
          value={settings.timerScale}
          step="5"
          onChange={(event) => onChange({ timerScale: Number(event.target.value) })}
          className="w-full accent-emerald-600 cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-slate-400 mt-0.5">
          <span>60%</span>
          <span>100% (Default)</span>
          <span>140%</span>
        </div>
      </div>

      <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
        <div>
          <span className="block text-sm font-bold text-slate-700">Tampilkan Jam jika &gt; 59 Menit</span>
          <span className="block text-xs text-slate-500">Otomatis format HH:MM:SS (jika mati selalu MM:SS)</span>
        </div>
        <input
          type="checkbox"
          checked={settings.showHours}
          onChange={(event) => onChange({ showHours: event.target.checked })}
          className="w-5 h-5 accent-emerald-600 rounded cursor-pointer"
        />
      </label>
    </div>
  );
}
