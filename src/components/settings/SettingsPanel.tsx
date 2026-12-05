import { useState } from 'react';
import type { CountdownSettings } from '../../types';
import { AudioSettingsTab } from './AudioSettingsTab';
import { DesignSettingsTab } from './DesignSettingsTab';
import { TextSettingsTab } from './TextSettingsTab';

interface SettingsPanelProps {
  settings: CountdownSettings;
  onChange: (patch: Partial<CountdownSettings>) => void;
}

type SettingsTab = 'text' | 'audio' | 'design';

const tabs: { id: SettingsTab; label: string }[] = [
  { id: 'text', label: 'Teks & Label' },
  { id: 'audio', label: 'Peringatan & Audio' },
  { id: 'design', label: 'Desain & Footer' },
];

export function SettingsPanel({ settings, onChange }: SettingsPanelProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>('text');

  return (
    <aside className="lg:col-span-5 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50 p-1.5 gap-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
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

      {activeTab === 'text' ? <TextSettingsTab settings={settings} onChange={onChange} /> : null}
      {activeTab === 'audio' ? <AudioSettingsTab settings={settings} onChange={onChange} /> : null}
      {activeTab === 'design' ? <DesignSettingsTab settings={settings} onChange={onChange} /> : null}
    </aside>
  );
}
