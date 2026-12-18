import { DEFAULT_SETTINGS } from '../constants.ts';
import type { CountdownSettings, FinishMode } from '../types.ts';

export const SETTINGS_STORAGE_KEY = 'pusba_stage_timer_settings_v1';
export const DURATION_STORAGE_KEY = 'pusba_stage_timer_duration_v1';
export const MIN_DURATION_SECONDS = 1;
export const MAX_DURATION_SECONDS = 99 * 3600 + 59 * 60 + 59;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asString(value: unknown, fallback: string): string {
  return typeof value === 'string' ? value : fallback;
}

function asBoolean(value: unknown, fallback: boolean): boolean {
  return typeof value === 'boolean' ? value : fallback;
}

function asFinishMode(value: unknown, fallback: FinishMode): FinishMode {
  return value === 'zero' || value === 'text' ? value : fallback;
}

function asTimerScale(value: unknown, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.min(140, Math.max(60, Math.round(value)));
}

export function sanitizeSettings(raw: unknown): CountdownSettings {
  if (!isRecord(raw)) return { ...DEFAULT_SETTINGS };

  return {
    labelText: asString(raw.labelText, DEFAULT_SETTINGS.labelText),
    finishMode: asFinishMode(raw.finishMode, DEFAULT_SETTINGS.finishMode),
    finishText: asString(raw.finishText, DEFAULT_SETTINGS.finishText),
    timerScale: asTimerScale(raw.timerScale, DEFAULT_SETTINGS.timerScale),
    showHours: asBoolean(raw.showHours, DEFAULT_SETTINGS.showHours),
    warningEffect: asBoolean(raw.warningEffect, DEFAULT_SETTINGS.warningEffect),
    audioChime: asBoolean(raw.audioChime, DEFAULT_SETTINGS.audioChime),
    showFooter: asBoolean(raw.showFooter, DEFAULT_SETTINGS.showFooter),
    footerWA: asString(raw.footerWA, DEFAULT_SETTINGS.footerWA),
    footerIG: asString(raw.footerIG, DEFAULT_SETTINGS.footerIG),
    footerWeb: asString(raw.footerWeb, DEFAULT_SETTINGS.footerWeb),
    footerYT: asString(raw.footerYT, DEFAULT_SETTINGS.footerYT),
    customBgDataUrl:
      typeof raw.customBgDataUrl === 'string' && raw.customBgDataUrl.startsWith('data:image/')
        ? raw.customBgDataUrl
        : null,
  };
}

export function sanitizeDurationSeconds(value: unknown, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  const rounded = Math.round(value);
  if (rounded < MIN_DURATION_SECONDS || rounded > MAX_DURATION_SECONDS) return fallback;
  return rounded;
}

export function loadDurationSeconds(fallback: number): number {
  try {
    const raw = window.localStorage.getItem(DURATION_STORAGE_KEY);
    if (!raw) return fallback;
    return sanitizeDurationSeconds(JSON.parse(raw), fallback);
  } catch {
    return fallback;
  }
}

export function saveDurationSeconds(totalSeconds: number): void {
  try {
    window.localStorage.setItem(DURATION_STORAGE_KEY, JSON.stringify(Math.round(totalSeconds)));
  } catch {
    // Ignore storage quota or private-mode errors.
  }
}

export function loadSettings(): CountdownSettings {
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return sanitizeSettings(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings: CountdownSettings): void {
  try {
    window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota or private-mode errors.
  }
}

export function clearSettings(): void {
  try {
    window.localStorage.removeItem(SETTINGS_STORAGE_KEY);
  } catch {
    // Ignore storage access errors.
  }
}
