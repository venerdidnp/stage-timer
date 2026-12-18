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

  const baseCqw = isCustomFinish ? 5.2 : text.length > 5 ? 6.9 : 9.2;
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

export function formatDocumentTitle(
  displayText: string,
  options: { isRunning: boolean; isFinished: boolean; hasProgress: boolean },
): string {
  if (options.isRunning) return `▶ ${displayText} — ${BASE_DOCUMENT_TITLE}`;
  if (options.isFinished) return `■ ${displayText} — ${BASE_DOCUMENT_TITLE}`;
  if (options.hasProgress) return `⏸ ${displayText} — ${BASE_DOCUMENT_TITLE}`;
  return BASE_DOCUMENT_TITLE;
}
