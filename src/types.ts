export type FinishMode = 'zero' | 'text';

export interface CountdownSettings {
  labelText: string;
  finishMode: FinishMode;
  finishText: string;
  timerScale: number;
  showHours: boolean;
  warningEffect: boolean;
  audioChime: boolean;
  showFooter: boolean;
  footerWA: string;
  footerIG: string;
  footerWeb: string;
  footerYT: string;
  customBgDataUrl: string | null;
}

export interface DisplayPayload {
  text: string;
  color: string;
  pulse: boolean;
  fontSizeCqw: string;
  labelText: string;
  showFooter: boolean;
  footerWA: string;
  footerIG: string;
  footerWeb: string;
  footerYT: string;
  customBgDataUrl: string | null;
  blackout: boolean;
  paused: boolean;
}

export type SyncMessage =
  | { type: 'SYNC_COUNTDOWN'; payload: DisplayPayload }
  | { type: 'REQUEST_SYNC' }
  | { type: 'PROJECTOR_HEARTBEAT' }
  | { type: 'PROJECTOR_CLOSED' };
