import type { ImageMetadata } from 'astro';

// Tutte le immagini in src/assets, indicizzate per nome file
const images = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/*.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);

/** Restituisce un'immagine di src/assets dato il nome del file (es. "avatar.jpg"). */
export function getAsset(name: string): ImageMetadata | undefined {
  if (!name) return undefined;
  const image = images[`/src/assets/${name}`]?.default;
  if (!image) console.warn(`[assets] Immagine "src/assets/${name}" non trovata.`);
  return image;
}
