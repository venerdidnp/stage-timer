import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_SETTINGS } from '../src/constants.ts';
import { sanitizeSettings } from '../src/lib/storage.ts';

test('sanitizeSettings mengembalikan nilai default jika data tidak valid', () => {
  assert.deepEqual(sanitizeSettings(null), DEFAULT_SETTINGS);
  assert.deepEqual(sanitizeSettings('invalid'), DEFAULT_SETTINGS);
  assert.deepEqual(sanitizeSettings([]), DEFAULT_SETTINGS);
});

test('sanitizeSettings membatasi timerScale dan memvalidasi tipe field', () => {
  const result = sanitizeSettings({
    labelText: 'SESI SIANG',
    finishMode: 'invalid',
    timerScale: 999,
    showHours: 'true',
    audioChime: false,
    customBgDataUrl: 'javascript:alert(1)',
  });

  assert.equal(result.labelText, 'SESI SIANG');
  assert.equal(result.finishMode, DEFAULT_SETTINGS.finishMode);
  assert.equal(result.timerScale, 140);
  assert.equal(result.showHours, DEFAULT_SETTINGS.showHours);
  assert.equal(result.audioChime, false);
  assert.equal(result.customBgDataUrl, null);
});

test('sanitizeSettings menerima data URL gambar yang valid', () => {
  const dataUrl = 'data:image/png;base64,iVBORw0KGgo=';
  const result = sanitizeSettings({ customBgDataUrl: dataUrl });
  assert.equal(result.customBgDataUrl, dataUrl);
});
