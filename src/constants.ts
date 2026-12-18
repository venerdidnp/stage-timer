import type { CountdownSettings, DisplayPayload } from './types';

export const CHANNEL_NAME = 'pusba_event_countdown_channel_v1';
export const PROJECTOR_HASH = 'projector';
export const INITIAL_SECONDS = 10 * 60;
export const BASE_DOCUMENT_TITLE = 'Event Countdown Controller — Pusba Umsura';

export const PRESET_MINUTES = [1, 2, 3, 5, 10, 15, 30, 45, 60] as const;

export const DEFAULT_SETTINGS: CountdownSettings = {
  labelText: '',
  finishMode: 'zero',
  finishText: 'WAKTU HABIS!',
  timerScale: 100,
  showHours: true,
  warningEffect: true,
  audioChime: true,
  showFooter: true,
  footerWA: '08981726060',
  footerIG: '@pusbaumsura',
  footerWeb: 'pusba.um-surabaya.ac.id',
  footerYT: 'Pusba Umsura',
  customBgDataUrl: null,
};

export const INITIAL_PAYLOAD: DisplayPayload = {
  text: '10:00',
  color: '#265D1B',
  pulse: false,
  fontSizeCqw: '9.20',
  labelText: '',
  showFooter: true,
  footerWA: DEFAULT_SETTINGS.footerWA,
  footerIG: DEFAULT_SETTINGS.footerIG,
  footerWeb: DEFAULT_SETTINGS.footerWeb,
  footerYT: DEFAULT_SETTINGS.footerYT,
  customBgDataUrl: null,
  blackout: false,
  paused: false,
};
