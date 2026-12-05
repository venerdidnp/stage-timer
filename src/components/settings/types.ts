import type { CountdownSettings } from '../../types';

export interface SettingsTabProps {
  settings: CountdownSettings;
  onChange: (patch: Partial<CountdownSettings>) => void;
}
