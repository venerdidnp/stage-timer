import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeDisplayPayload,
  formatDocumentTitle,
  formatEstimatedFinishTime,
  formatTime,
  parseManualDuration,
} from '../src/lib/time.ts';
import { BASE_DOCUMENT_TITLE, DEFAULT_SETTINGS } from '../src/constants.ts';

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

test('formatTime membulatkan detik ke atas dan menangani batas satu jam', () => {
  assert.equal(formatTime(0.1, false), '00:01');
  assert.equal(formatTime(59.1, false), '01:00');
  assert.equal(formatTime(3599, true), '59:59');
  assert.equal(formatTime(3599.2, true), '01:00:00');
  assert.equal(formatTime(3600, true), '01:00:00');
  assert.equal(formatTime(3600, false), '60:00');
  assert.equal(formatTime(3661.5, true), '01:01:02');
});

test('formatEstimatedFinishTime menghitung jam selesai dari sisa waktu', () => {
  const now = new Date(2026, 0, 1, 14, 5, 30).getTime();
  assert.equal(formatEstimatedFinishTime(0, now), '14:05');
  assert.equal(formatEstimatedFinishTime(90_000, now), '14:07');
  assert.equal(formatEstimatedFinishTime(60 * 60 * 1000, now), '15:05');

  const lateNight = new Date(2026, 0, 1, 23, 30).getTime();
  assert.equal(formatEstimatedFinishTime(60 * 60 * 1000, lateNight), '00:30');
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

test('computeDisplayPayload menangani batas tepat 60 detik, 10 detik, dan 0 belum selesai', () => {
  const aboveWarning = computeDisplayPayload(60_001, false, DEFAULT_SETTINGS);
  assert.equal(aboveWarning.color, '#265D1B');
  assert.equal(aboveWarning.pulse, false);

  const exactWarning = computeDisplayPayload(60_000, false, DEFAULT_SETTINGS);
  assert.equal(exactWarning.color, '#D97706');
  assert.equal(exactWarning.pulse, false);

  const aboveUrgent = computeDisplayPayload(10_001, false, DEFAULT_SETTINGS);
  assert.equal(aboveUrgent.color, '#D97706');
  assert.equal(aboveUrgent.pulse, false);

  const exactUrgent = computeDisplayPayload(10_000, false, DEFAULT_SETTINGS);
  assert.equal(exactUrgent.color, '#B91C1C');
  assert.equal(exactUrgent.pulse, true);

  const zeroNotFinished = computeDisplayPayload(0, false, DEFAULT_SETTINGS);
  assert.equal(zeroNotFinished.color, '#265D1B');
  assert.equal(zeroNotFinished.pulse, false);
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
  assert.equal(payload.blackout, false);
  assert.equal(payload.paused, false);

  const blackoutPayload = computeDisplayPayload(60_000, false, DEFAULT_SETTINGS, true);
  assert.equal(blackoutPayload.blackout, true);

  const pausedPayload = computeDisplayPayload(60_000, false, DEFAULT_SETTINGS, false, true);
  assert.equal(pausedPayload.paused, true);
});

test('computeDisplayPayload menyesuaikan ukuran font teks selesai kustom yang panjang', () => {
  const makeFinishPayload = (finishText: string, timerScale = 100) =>
    computeDisplayPayload(0, true, {
      ...DEFAULT_SETTINGS,
      finishMode: 'text',
      finishText,
      timerScale,
    });

  assert.equal(makeFinishPayload('SESI SELESAI YA').fontSizeCqw, '3.80');
  assert.equal(makeFinishPayload('SESI TELAH SELESAI').fontSizeCqw, '2.60');
  assert.equal(makeFinishPayload('SESI ACARA TELAH BERAKHIR').fontSizeCqw, '1.80');
  assert.equal(makeFinishPayload('MOHON PARA PESERTA UNTUK KEMBALI KE RUANGAN', 120).fontSizeCqw, '1.68');
});

test('computeDisplayPayload mematikan efek peringatan saat warningEffect nonaktif', () => {
  const payload = computeDisplayPayload(5_000, false, { ...DEFAULT_SETTINGS, warningEffect: false });
  assert.equal(payload.color, '#265D1B');
  assert.equal(payload.pulse, false);
});

test('computeDisplayPayload menyesuaikan ukuran font untuk teks jam yang panjang', () => {
  const payload = computeDisplayPayload(3_661_000, false, DEFAULT_SETTINGS);
  assert.equal(payload.text, '01:01:01');
  assert.equal(payload.fontSizeCqw, '6.90');

  const shortPayload = computeDisplayPayload(120_000, false, DEFAULT_SETTINGS);
  assert.equal(shortPayload.fontSizeCqw, '9.20');
});

test('computeDisplayPayload mempertahankan 00:00 saat mode selesai nol atau teks kosong', () => {
  const zero = computeDisplayPayload(0, true, DEFAULT_SETTINGS);
  assert.equal(zero.text, '00:00');
  assert.equal(zero.color, '#B91C1C');

  const emptyFinishText = computeDisplayPayload(0, true, {
    ...DEFAULT_SETTINGS,
    finishMode: 'text',
    finishText: '   ',
  });
  assert.equal(emptyFinishText.text, '00:00');
});

test('formatDocumentTitle menampilkan status dan sisa waktu sesuai kondisi timer', () => {
  assert.equal(
    formatDocumentTitle('10:00', { isRunning: false, isFinished: false, hasProgress: false }),
    BASE_DOCUMENT_TITLE,
  );
  assert.equal(
    formatDocumentTitle('09:45', { isRunning: true, isFinished: false, hasProgress: true }),
    `▶ 09:45 — ${BASE_DOCUMENT_TITLE}`,
  );
  assert.equal(
    formatDocumentTitle('04:20', { isRunning: false, isFinished: false, hasProgress: true }),
    `⏸ 04:20 — ${BASE_DOCUMENT_TITLE}`,
  );
  assert.equal(
    formatDocumentTitle('00:00', { isRunning: false, isFinished: true, hasProgress: false }),
    `■ 00:00 — ${BASE_DOCUMENT_TITLE}`,
  );
});

test('parseManualDuration mem-parsing, membatasi, dan menolak durasi nol', () => {
  assert.deepEqual(parseManualDuration('1', '5', '30'), {
    hours: 1,
    minutes: 5,
    seconds: 30,
    totalSeconds: 3930,
  });

  assert.deepEqual(parseManualDuration('120', '900', '90'), {
    hours: 99,
    minutes: 59,
    seconds: 59,
    totalSeconds: 99 * 3600 + 59 * 60 + 59,
  });
  assert.equal(parseManualDuration('0', '75', '0')?.totalSeconds, 59 * 60);

  assert.equal(parseManualDuration('0', '0', '0'), null);
  assert.equal(parseManualDuration('', '', ''), null);
  assert.equal(parseManualDuration('-2', '-5', '-10'), null);
  assert.equal(parseManualDuration('abc', '2', 'xyz')?.totalSeconds, 120);
});
