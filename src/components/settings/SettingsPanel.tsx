import { useState } from 'react';
import type { CountdownSettings } from '../../types';
import { AudioSettingsTab } from './AudioSettingsTab';
import { DesignSettingsTab } from './DesignSettingsTab';
import { TextSettingsTab } from './TextSettingsTab';

interface SettingsPanelProps {
  settings: CountdownSettings;
  onChange: (patch: Partial<CountdownSettings>) => void;
  onReset: () => void;
}

type SettingsTab = 'text' | 'audio' | 'design';

const tabs: { id: SettingsTab; label: string }[] = [
  { id: 'text', label: 'Teks & Label' },
  { id: 'audio', label: 'Peringatan & Audio' },
  { id: 'design', label: 'Desain & Footer' },
];

export function SettingsPanel({ settings, onChange, onReset }: SettingsPanelProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>('text');

  return (
    <aside className="lg:col-span-5 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div
        role="tablist"
        aria-label="Pengaturan tampilan dan audio"
        className="grid grid-cols-3 border-b border-slate-200 bg-slate-50 p-1.5 gap-1"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={`py-2.5 px-2 rounded-xl text-xs sm:text-sm font-bold transition ${
              activeTab === tab.id
                ? 'bg-white text-emerald-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${activeTab}`} aria-labelledby={`tab-${activeTab}`}>
        {activeTab === 'text' ? <TextSettingsTab settings={settings} onChange={onChange} /> : null}
        {activeTab === 'audio' ? <AudioSettingsTab settings={settings} onChange={onChange} /> : null}
        {activeTab === 'design' ? <DesignSettingsTab settings={settings} onChange={onChange} /> : null}
      </div>

      <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
        <span className="text-xs text-slate-500">Pengaturan tersimpan otomatis</span>
        <button
          type="button"
          onClick={onReset}
          className="text-xs font-bold text-slate-600 hover:text-rose-700 px-2.5 py-1.5 rounded-lg hover:bg-rose-50 transition"
        >
          Reset Pengaturan
        </button>
      </div>
    </aside>
  );
}
