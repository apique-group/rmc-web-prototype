/**
 * Laundry-profile options on the RGP sign-up form (staging apique-web-rmc src/features/auth/lib/profil-daftar.ts, revised
 * 25–26 Nov 2026). Staging's backend (crm-rsq rmc-profil-daftar) refuses values outside these lists; the prototype stores
 * them on the demo account.
 */
const PROVINSI_KOTA: Readonly<Record<string, readonly string[]>> = {
  'DKI Jakarta': [
    'Kota Jakarta Pusat',
    'Kota Jakarta Utara',
    'Kota Jakarta Barat',
    'Kota Jakarta Selatan',
    'Kota Jakarta Timur',
    'Kabupaten Kepulauan Seribu',
  ],
  'Jawa Barat': [
    'Kabupaten Bandung',
    'Kabupaten Bandung Barat',
    'Kabupaten Bekasi',
    'Kabupaten Bogor',
    'Kabupaten Ciamis',
    'Kabupaten Cianjur',
    'Kabupaten Cirebon',
    'Kabupaten Garut',
    'Kabupaten Indramayu',
    'Kabupaten Karawang',
    'Kabupaten Kuningan',
    'Kabupaten Majalengka',
    'Kabupaten Pangandaran',
    'Kabupaten Purwakarta',
    'Kabupaten Subang',
    'Kabupaten Sukabumi',
    'Kabupaten Sumedang',
    'Kabupaten Tasikmalaya',
    'Kota Bandung',
    'Kota Banjar',
    'Kota Bekasi',
    'Kota Bogor',
    'Kota Cimahi',
    'Kota Cirebon',
    'Kota Depok',
    'Kota Sukabumi',
    'Kota Tasikmalaya',
  ],
  Banten: [
    'Kabupaten Lebak',
    'Kabupaten Pandeglang',
    'Kabupaten Serang',
    'Kabupaten Tangerang',
    'Kota Cilegon',
    'Kota Serang',
    'Kota Tangerang',
    'Kota Tangerang Selatan',
  ],
}

export const PROVINSI_ASAL: readonly string[] = Object.keys(PROVINSI_KOTA)

/** Kabupaten/kota milik provinsi itu; kosong bila provinsi belum dipilih. */
export function kotaAsalUntuk(provinsi: string): readonly string[] {
  return Object.prototype.hasOwnProperty.call(PROVINSI_KOTA, provinsi) ? PROVINSI_KOTA[provinsi]! : []
}

export const MEREK_DETERJEN = ['Rinso', 'Berkah', 'Smart Kijang'] as const
/** Nilai Select untuk 'isi sendiri'; tidak pernah dikirim ke backend. */
export const MEREK_LAINNYA = 'LAINNYA'

/** Merek yang dikirim: pilihan preset, atau isian sendiri yang dirapikan bila memilih 'Lainnya'. */
export function merekTerpilih(pilihan: string, isian: string | undefined): string | undefined {
  if (pilihan === MEREK_LAINNYA) return isian?.trim() || undefined
  return pilihan || undefined
}

export const BELANJA_BULANAN_OPSI = [
  { value: 'RP_1_5_JT', label: 'Rp1–5 juta' },
  { value: 'RP_5_10_JT', label: 'Rp5–10 juta' },
  { value: 'DI_ATAS_10_JT', label: 'Di atas Rp10 juta' },
] as const

export const SUMBER_INFO_OPSI = [
  { value: 'ADS', label: 'Iklan (Ads)' },
  { value: 'COMMUNITY_EVENT', label: 'Community Event (Commeet/Kulique)' },
  { value: 'SOSMED', label: 'Media sosial' },
  { value: 'BROADCAST', label: 'Broadcast' },
] as const

export const KAPASITAS_MAKS_KG = 100_000

/** Kapasitas dari input teks: angka bulat 1–100.000 kg, selain itu null. */
export function kapasitasKg(teks: string): number | null {
  const t = teks.trim()
  if (!/^\d+$/.test(t)) return null
  const n = Number(t)
  return n >= 1 && n <= KAPASITAS_MAKS_KG ? n : null
}
