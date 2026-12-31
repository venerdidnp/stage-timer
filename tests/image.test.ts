import test from 'node:test';
import assert from 'node:assert/strict';
import { MAX_BACKGROUND_IMAGE_BYTES, validateBackgroundImageFile } from '../src/lib/image.ts';

test('validateBackgroundImageFile menerima gambar dalam batas ukuran', () => {
  assert.equal(validateBackgroundImageFile({ type: 'image/png', size: 1024 }), null);
  assert.equal(validateBackgroundImageFile({ type: 'image/jpeg', size: MAX_BACKGROUND_IMAGE_BYTES }), null);
});

test('validateBackgroundImageFile menolak tipe non-gambar', () => {
  assert.equal(
    validateBackgroundImageFile({ type: 'application/pdf', size: 1024 }),
    'File harus berupa gambar (PNG, JPG, WebP, atau SVG).',
  );
});

test('validateBackgroundImageFile menolak gambar melebihi batas ukuran', () => {
  assert.equal(
    validateBackgroundImageFile({ type: 'image/png', size: MAX_BACKGROUND_IMAGE_BYTES + 1 }),
    'Ukuran gambar maksimal 2 MB.',
  );
});
