/**
 * Hero banner background (staging apique-web-crm src/features/rmc/latar-hero.ts, 25 Nov 2026). Banner sizes measured on
 * staging: desktop (≥1024px) up to 1160×574 (≈2:1), phone 320–374×657 (≈9:16), tablet ±728×679. Recommended = ±2× the
 * biggest banner so it stays sharp on retina screens. The image is placed object-cover from the centre (LatarHero), so a
 * wrong ratio still shows, only the edges are cropped.
 */

export type JenisLatar = 'desktop' | 'mobile'

interface Ukuran { w: number; h: number }

export const LATAR_HERO = {
  desktop: { saran: { w: 2400, h: 1200 }, minimal: { w: 1600, h: 800 }, labelRasio: '2:1' },
  mobile: { saran: { w: 1080, h: 1920 }, minimal: { w: 720, h: 1280 }, labelRasio: '9:16' },
  mime: ['image/jpeg', 'image/webp', 'image/png'],
  /** Stricter than the server's 5MB: this image loads first on the front page. */
  maksByte: 2 * 1024 * 1024,
} as const

/** Ratio difference still treated as a fit (15%). */
const TOLERANSI_RASIO = 0.15

const fmt = (u: Ukuran) => `${u.w}×${u.h}`

/** galat = refuse the upload (too small → blurry). peringatan = still uploaded, the edges will be cropped. */
export function periksaUkuranLatar(jenis: JenisLatar, w: number, h: number): { galat?: string; peringatan?: string } {
  const aturan = LATAR_HERO[jenis]
  if (w < aturan.minimal.w || h < aturan.minimal.h) {
    return { galat: `Gambar ${w}×${h} px terlalu kecil, minimal ${fmt(aturan.minimal)} px (disarankan ${fmt(aturan.saran)} px).` }
  }
  const target = aturan.saran.w / aturan.saran.h
  if (Math.abs(w / h - target) / target > TOLERANSI_RASIO) {
    return { peringatan: `Gambar ${w}×${h} px tidak berasio ${aturan.labelRasio}, jadi bagian tepinya akan terpotong. Disarankan ${fmt(aturan.saran)} px.` }
  }
  return {}
}

/** Width & height of an image file (read in the browser). */
export async function bacaUkuranGambar(file: File): Promise<Ukuran> {
  const bmp = await createImageBitmap(file)
  try {
    return { w: bmp.width, h: bmp.height }
  } finally {
    bmp.close()
  }
}
