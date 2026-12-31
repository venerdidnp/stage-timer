export const MAX_BACKGROUND_IMAGE_BYTES = 2 * 1024 * 1024;

export interface BackgroundImageFileLike {
  type: string;
  size: number;
}

export function validateBackgroundImageFile(file: BackgroundImageFileLike): string | null {
  if (!file.type.startsWith('image/')) {
    return 'File harus berupa gambar (PNG, JPG, WebP, atau SVG).';
  }

  if (file.size > MAX_BACKGROUND_IMAGE_BYTES) {
    return 'Ukuran gambar maksimal 2 MB.';
  }

  return null;
}
