import test from 'node:test';
import assert from 'node:assert/strict';
import { computeDisplayPayload, formatTime } from '../src/lib/time.ts';
import { DEFAULT_SETTINGS } from '../src/constants.ts';

test('formatTime memformat menit dan detik dengan padding nol', () => {
  assert.equal(formatTime(0, true), '00:00');
  assert.equal(formatTime(65, true), '01:05');
  assert.equal(formatTime(599.2, true), '10:00');
});

test('formatTime menampilkan jam hanya saat showHours aktif dan durasi >= 1 jam', () => {
  assert.equal(formatTime(3661, true), '01:01:01');
  assert.equal(formatTime(3661, false), '61:01');
  assert.equal(formatTime(-5, true), '00:00');
});

test('computeDisplayPayload menerapkan warna peringatan dan denyut sesuai sisa waktu', () => {
  const normal = computeDisplayPayload(120_000, false, DEFAULT_SETTINGS);
  assert.equal(normal.color, '#265D1B');
  assert.equal(normal.pulse, false);

  const warning = computeDisplayPayload(45_000, false, DEFAULT_SETTINGS);
  assert.equal(warning.color, '#D97706');
  assert.equal(warning.pulse, false);

  const urgent = computeDisplayPayload(8_000, false, DEFAULT_SETTINGS);
  assert.equal(urgent.color, '#B91C1C');
  assert.equal(urgent.pulse, true);
});

test('computeDisplayPayload menampilkan teks selesai kustom dan skala ukuran timer', () => {
  const payload = computeDisplayPayload(0, true, {
    ...DEFAULT_SETTINGS,
    finishMode: 'text',
    finishText: '  SESI SELESAI  ',
    timerScale: 120,
    labelText: '  SESI PEMBUKA  ',
  });

  assert.equal(payload.text, 'SESI SELESAI');
  assert.equal(payload.labelText, 'SESI PEMBUKA');
  assert.equal(payload.color, '#B91C1C');
  assert.equal(payload.fontSizeCqw, '6.24');
});
