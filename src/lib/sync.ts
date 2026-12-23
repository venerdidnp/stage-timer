import { PROJECTOR_HASH } from '../constants.ts';
import type { DisplayPayload, SyncMessage } from '../types.ts';

export function buildProjectorUrl(baseHref: string): string {
  const url = new URL(baseHref);
  url.hash = PROJECTOR_HASH;
  return url.toString();
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isDisplayPayload(value: unknown): value is DisplayPayload {
  if (!isRecord(value)) return false;

  return (
    typeof value.text === 'string' &&
    typeof value.color === 'string' &&
    typeof value.pulse === 'boolean' &&
    typeof value.fontSizeCqw === 'string' &&
    typeof value.labelText === 'string' &&
    typeof value.showFooter === 'boolean' &&
    typeof value.footerWA === 'string' &&
    typeof value.footerIG === 'string' &&
    typeof value.footerWeb === 'string' &&
    typeof value.footerYT === 'string' &&
    (value.customBgDataUrl === null || typeof value.customBgDataUrl === 'string') &&
    typeof value.blackout === 'boolean' &&
    typeof value.paused === 'boolean'
  );
}

export function isSyncMessage(value: unknown): value is SyncMessage {
  if (!isRecord(value)) return false;

  switch (value.type) {
    case 'SYNC_COUNTDOWN':
      return isDisplayPayload(value.payload);
    case 'REQUEST_SYNC':
    case 'PROJECTOR_HEARTBEAT':
    case 'PROJECTOR_CLOSED':
      return true;
    default:
      return false;
  }
}
