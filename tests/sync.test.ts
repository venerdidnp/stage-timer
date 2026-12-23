import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_PAYLOAD } from '../src/constants.ts';
import { buildProjectorUrl, isDisplayPayload, isSyncMessage } from '../src/lib/sync.ts';

test('isDisplayPayload menerima payload lengkap dan menolak struktur rusak', () => {
  assert.equal(isDisplayPayload(INITIAL_PAYLOAD), true);
  assert.equal(isDisplayPayload(null), false);
  assert.equal(isDisplayPayload('payload'), false);
  assert.equal(isDisplayPayload({ ...INITIAL_PAYLOAD, paused: 'true' }), false);
  assert.equal(isDisplayPayload({ ...INITIAL_PAYLOAD, text: 123 }), false);

  const withoutText: Record<string, unknown> = { ...INITIAL_PAYLOAD };
  delete withoutText.text;
  assert.equal(isDisplayPayload(withoutText), false);
});

test('isSyncMessage memvalidasi tipe pesan dan payload countdown', () => {
  assert.equal(isSyncMessage({ type: 'REQUEST_SYNC' }), true);
  assert.equal(isSyncMessage({ type: 'PROJECTOR_HEARTBEAT' }), true);
  assert.equal(isSyncMessage({ type: 'PROJECTOR_CLOSED' }), true);
  assert.equal(isSyncMessage({ type: 'SYNC_COUNTDOWN', payload: INITIAL_PAYLOAD }), true);
  assert.equal(isSyncMessage({ type: 'SYNC_COUNTDOWN', payload: { text: '10:00' } }), false);
  assert.equal(isSyncMessage({ type: 'SYNC_COUNTDOWN' }), false);
  assert.equal(isSyncMessage({ type: 'UNKNOWN' }), false);
  assert.equal(isSyncMessage('SYNC_COUNTDOWN'), false);
});

test('buildProjectorUrl menetapkan hash projector dan mempertahankan query string', () => {
  assert.equal(buildProjectorUrl('https://contoh.ac.id/timer'), 'https://contoh.ac.id/timer#projector');
  assert.equal(
    buildProjectorUrl('https://contoh.ac.id/timer?mode=live#lama'),
    'https://contoh.ac.id/timer?mode=live#projector',
  );
});
