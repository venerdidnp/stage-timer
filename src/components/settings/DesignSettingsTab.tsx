import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { validateBackgroundImageFile } from '../../lib/image';
import { UploadIcon } from '../icons';
import type { SettingsTabProps } from './types';

export function DesignSettingsTab({ settings, onChange }: SettingsTabProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const validationError = validateBackgroundImageFile(file);
    if (validationError) {
      setUploadError(validationError);
      event.target.value = '';
      return;
    }

    setUploadError(null);
    const reader = new FileReader();
    reader.onload = (readerEvent) => {
      const result = readerEvent.target?.result;
      if (typeof result === 'string') {
        onChange({ customBgDataUrl: result });
      }
    };
    reader.onerror = () => {
      setUploadError('Gagal membaca file gambar. Silakan coba lagi.');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    };
    reader.readAsDataURL(file);
  };

  const resetBackground = () => {
    setUploadError(null);
    onChange({ customBgDataUrl: null });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="p-5 flex flex-col gap-4">
      <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
        <div>
          <span className="block text-sm font-bold text-slate-700">Tampilkan Footer Bar Hijau</span>
          <span className="block text-xs text-slate-500">Bar informasi kontak di bagian bawah layar</span>
        </div>
        <input
          type="checkbox"
          checked={settings.showFooter}
          onChange={(event) => onChange({ showFooter: event.target.checked })}
          className="w-5 h-5 accent-emerald-600 rounded cursor-pointer"
        />
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="footerWA" className="block text-xs font-bold text-slate-600 mb-1">
            WhatsApp
          </label>
          <input
            id="footerWA"
            type="text"
            value={settings.footerWA}
            onChange={(event) => onChange({ footerWA: event.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <div>
          <label htmlFor="footerIG" className="block text-xs font-bold text-slate-600 mb-1">
            Instagram
          </label>
          <input
            id="footerIG"
            type="text"
            value={settings.footerIG}
            onChange={(event) => onChange({ footerIG: event.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <div>
          <label htmlFor="footerWeb" className="block text-xs font-bold text-slate-600 mb-1">
            Website
          </label>
          <input
            id="footerWeb"
            type="text"
            value={settings.footerWeb}
            onChange={(event) => onChange({ footerWeb: event.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <div>
          <label htmlFor="footerYT" className="block text-xs font-bold text-slate-600 mb-1">
            YouTube
          </label>
          <input
            id="footerYT"
            type="text"
            value={settings.footerYT}
            onChange={(event) => onChange({ footerYT: event.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>

      <div className="pt-3 border-t border-slate-200">
        <label className="block text-sm font-bold text-slate-700 mb-1">
          Upload Gambar Background Kustom <span className="font-normal text-slate-400">(Opsional)</span>
        </label>
        <p className="text-xs text-slate-500 mb-2.5">
          Jika Anda punya desain polos dari Canva/Figma (PNG/JPG/WebP/SVG), unggah di sini untuk mengganti
          latar belakang. Ukuran gambar maksimal 2 MB.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-300 cursor-pointer transition">
            <UploadIcon className="w-4 h-4" />
            <span>Pilih Gambar</span>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
          {settings.customBgDataUrl ? (
            <button
              type="button"
              onClick={resetBackground}
              className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs border border-rose-200 transition"
            >
              Kembalikan ke Desain Default
            </button>
          ) : null}
        </div>
        {uploadError ? (
          <p role="alert" className="mt-2 text-xs font-semibold text-rose-600">
            {uploadError}
          </p>
        ) : null}
      </div>
    </div>
  );
}
