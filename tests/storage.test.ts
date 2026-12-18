import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_SETTINGS } from '../src/constants.ts';
import { sanitizeDurationSeconds, sanitizeSettings } from '../src/lib/storage.ts';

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

test('sanitizeDurationSeconds membulatkan dan menolak durasi tidak valid', () => {
  assert.equal(sanitizeDurationSeconds(90, 600), 90);
  assert.equal(sanitizeDurationSeconds(90.6, 600), 91);
  assert.equal(sanitizeDurationSeconds('90', 600), 600);
  assert.equal(sanitizeDurationSeconds(0, 600), 600);
  assert.equal(sanitizeDurationSeconds(-5, 600), 600);
  assert.equal(sanitizeDurationSeconds(Number.NaN, 600), 600);
  assert.equal(sanitizeDurationSeconds(100 * 3600, 600), 600);
});

test('sanitizeSettings menerima data URL gambar yang valid', () => {
  const dataUrl = 'data:image/png;base64,iVBORw0KGgo=';
  const result = sanitizeSettings({ customBgDataUrl: dataUrl });
  assert.equal(result.customBgDataUrl, dataUrl);
});

test('sanitizeSettings mempertahankan field footer dan membatasi timerScale minimum', () => {
  const result = sanitizeSettings({
    footerWA: '08123456789',
    footerIG: '@pusbaumsura',
    footerWeb: 'contoh.ac.id',
    footerYT: 'Kanal Resmi',
    finishText: 'SELESAI',
    timerScale: 10,
  });

  assert.equal(result.footerWA, '08123456789');
  assert.equal(result.footerIG, '@pusbaumsura');
  assert.equal(result.footerWeb, 'contoh.ac.id');
  assert.equal(result.footerYT, 'Kanal Resmi');
  assert.equal(result.finishText, 'SELESAI');
  assert.equal(result.timerScale, 60);
  assert.equal(sanitizeSettings({ timerScale: Number.POSITIVE_INFINITY }).timerScale, 100);
});

test('sanitizeSettings memakai fallback untuk tipe field yang salah', () => {
  const result = sanitizeSettings({
    labelText: 123,
    finishText: null,
    footerWA: {},
    footerIG: [],
    showFooter: 'false',
    warningEffect: 0,
  });

  assert.equal(result.labelText, DEFAULT_SETTINGS.labelText);
  assert.equal(result.finishText, DEFAULT_SETTINGS.finishText);
  assert.equal(result.footerWA, DEFAULT_SETTINGS.footerWA);
  assert.equal(result.footerIG, DEFAULT_SETTINGS.footerIG);
  assert.equal(result.showFooter, DEFAULT_SETTINGS.showFooter);
  assert.equal(result.warningEffect, DEFAULT_SETTINGS.warningEffect);
});
