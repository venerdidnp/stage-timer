import { BASE_DOCUMENT_TITLE } from '../constants.ts';
import type { CountdownSettings, DisplayPayload } from '../types.ts';

export function formatTime(totalSeconds: number, showHours: boolean): string {
  const clamped = Math.max(0, Math.ceil(totalSeconds));
  const hours = Math.floor(clamped / 3600);
  const minutes = Math.floor((clamped % 3600) / 60);
  const seconds = clamped % 60;

  if (showHours && hours > 0) {
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  const totalMinutes = Math.floor(clamped / 60);
  return `${String(totalMinutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function formatEstimatedFinishTime(remainingMs: number, now = Date.now()): string {
  const finishDate = new Date(now + Math.max(0, remainingMs));
  return `${String(finishDate.getHours()).padStart(2, '0')}:${String(finishDate.getMinutes()).padStart(2, '0')}`;
}

function finishTextBaseCqw(length: number): number {
  if (length <= 12) return 5.2;
  if (length <= 16) return 3.8;
  if (length <= 24) return 2.6;
  if (length <= 36) return 1.8;
  return 1.4;
}

export function computeDisplayPayload(
  remainingMs: number,
  isFinished: boolean,
  settings: CountdownSettings,
  blackout = false,
  paused = false,
): DisplayPayload {
  const remainingSeconds = remainingMs / 1000;
  const isZero = remainingSeconds <= 0;

  let text = formatTime(remainingSeconds, settings.showHours);
  let isCustomFinish = false;

  if (isZero && isFinished && settings.finishMode === 'text' && settings.finishText.trim() !== '') {
    text = settings.finishText.trim();
    isCustomFinish = true;
  }

  let color = '#265D1B';
  let pulse = false;

  if (settings.warningEffect) {
    if (remainingSeconds <= 10 && remainingSeconds > 0) {
      color = '#B91C1C';
      pulse = true;
    } else if (remainingSeconds <= 60 && remainingSeconds > 10) {
      color = '#D97706';
    } else if (isZero && isFinished) {
      color = '#B91C1C';
    }
  }

  const baseCqw = isCustomFinish ? finishTextBaseCqw(text.length) : text.length > 5 ? 6.9 : 9.2;
  const fontSizeCqw = (baseCqw * (settings.timerScale / 100)).toFixed(2);

  return {
    text,
    color,
    pulse,
    fontSizeCqw,
    labelText: settings.labelText.trim(),
    showFooter: settings.showFooter,
    footerWA: settings.footerWA,
    footerIG: settings.footerIG,
    footerWeb: settings.footerWeb,
    footerYT: settings.footerYT,
    customBgDataUrl: settings.customBgDataUrl,
    blackout,
    paused,
  };
}

export interface ManualDuration {
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
}

export function parseManualDuration(
  hoursRaw: string,
  minutesRaw: string,
  secondsRaw: string,
): ManualDuration | null {
  const hours = Math.min(99, Math.max(0, Number.parseInt(hoursRaw, 10) || 0));
  const minutes = Math.min(59, Math.max(0, Number.parseInt(minutesRaw, 10) || 0));
  const seconds = Math.min(59, Math.max(0, Number.parseInt(secondsRaw, 10) || 0));
  const totalSeconds = hours * 3600 + minutes * 60 + seconds;

  if (totalSeconds <= 0) return null;

  return { hours, minutes, seconds, totalSeconds };
}

export function formatDocumentTitle(
  displayText: string,
  options: { isRunning: boolean; isFinished: boolean; hasProgress: boolean },
): string {
  if (options.isRunning) return `▶ ${displayText} — ${BASE_DOCUMENT_TITLE}`;
  if (options.isFinished) return `■ ${displayText} — ${BASE_DOCUMENT_TITLE}`;
  if (options.hasProgress) return `⏸ ${displayText} — ${BASE_DOCUMENT_TITLE}`;
  return BASE_DOCUMENT_TITLE;
}
