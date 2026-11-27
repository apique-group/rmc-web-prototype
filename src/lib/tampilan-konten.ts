// Landing page "Tampilan": default texts, character limits and override helpers. Same shape and names as staging
// (apique-web-crm src/features/rmc/tampilan-konten.ts + apique-web-rmc src/lib/tampilan-konten.ts, 25 Nov 2026).
// The config keeps only CHANGED text: a field equal to its default is removed, and "Kembalikan ke default" removes the
// section. Defaults are the prototype's own landing texts (its approved look), not staging's.
import type { Config, TampilanConfig } from '@/types/member'

export const FOOTER_LINKS = ['benefit', 'tier', 'golden-sale', 'klasemen', 'masuk', 'daftar'] as const
export type FooterLink = (typeof FOOTER_LINKS)[number]

/** Landing sections in page order (staging LANDING_SECTIONS). `langkah` (the 4-step strip) can only be shown/hidden. */
export const LANDING_SECTIONS = [
  { key: 'hero', label: 'Hero Banner' },
  { key: 'reward', label: 'Reward Showcase' },
  { key: 'benefit', label: 'Membership Benefits' },
  { key: 'langkah', label: '4 Langkah Untung' },
  { key: 'tier', label: 'Membership Tier' },
  { key: 'cek-poin', label: 'Cek Poin / Daftar RMC' },
  { key: 'golden-sale', label: 'Golden Sale' },
  { key: 'klasemen', label: 'Klasemen' },
] as const
export type LandingSection = (typeof LANDING_SECTIONS)[number]['key']

/** Section a footer link points to; the link hides with its section. */
export const SECTION_TAUTAN_FOOTER: Record<FooterLink, LandingSection | null> = {
  benefit: 'benefit',
  tier: 'tier',
  'golden-sale': 'golden-sale',
  klasemen: 'klasemen',
  masuk: 'cek-poin',
  daftar: null,
}

/** Fields that may be left empty on purpose; every other text field is required. */
export const KONTEN_OPSIONAL: ReadonlySet<string> = new Set(['headline2', 'subheadline'])

export const MENU_DEFAULT = { home: 'Home', benefit: 'RMC', goldenSale: 'Golden Sale', klasemen: 'Klasemen' }

export const TAMPILAN_KONTEN_DEFAULT = {
  hero: {
    slide1: { headline1: 'Sekarang Turun Harga!', headline2: '+ Banyak Bonusnya!', subheadline: '', tombol1: 'Daftar Sekarang', tombol2: 'Cek poin-mu!' },
    slide2: { headline1: 'Tingkatkan Transaksi dan Dapatkan Hadiahnya!', headline2: '', subheadline: 'Belanja di Resique untuk dapatkan Hadiahnya, TANPA DIUNDI!', tombol1: 'Daftar Sekarang', tombol2: '' },
    slide3: { headline1: 'Golden Sale!!', headline2: '', subheadline: 'Harga turun paling besar sampai -{diskon}%', tombol1: 'Daftar Sekarang', tombol2: '' },
  },
  reward: {
    title: 'Tingkatkan Transaksi dan Dapatkan Hadiahnya!',
    sub: 'Belanja di Resique untuk dapatkan Hadiahnya, TANPA DIUNDI!',
  },
  benefit: {
    title: 'Benefit Tak Terbatas dari Resique Member Card',
    sub: 'Memberikan berbagai keuntungan eksklusif untuk setiap pembelian kebutuhan laundry Anda semakin menguntungkan.',
    cardName: 'Resique Member Card',
    cardIdLabel: 'Member ID',
    cardNumber: 'RMC 2025 0321 0839',
    tagline1: 'Lebih Rutin,',
    tagline2: 'Lebih Untung',
  },
  tier: {
    title: 'Terus naik tingkat & nikmati keuntungan yang lebih besar lagi!',
    sub: 'Tier dihitung dari total belanja 6 bulan (Jan–Jun / Jul–Des).',
  },
  cekPoin: {
    title: 'Daftar RMC Sekarang!',
    sub: 'Mulai nikmati seluruh keuntungan Member Resique mulai dari transaksi pertama',
    ctaDaftar: 'Daftar Sekarang',
    ctaMasuk: 'Masuk & cek poin',
  },
  goldenSale: {
    marquee: 'Golden Sale · Harga spesial member Resique',
    badge: 'Flash Sale',
    title: 'Golden Sale!!',
    sub: 'Harga spesial khusus Member Resique, diskon hingga {diskon}% untuk semua produk',
    paketTitle: 'Diskon Paket',
    itemTitle: 'Diskon Item',
  },
  klasemen: {
    title: 'Klasemen Golden Privilege',
    sub: 'Urutan total belanja dari pesanan Lunas. Belanja terbanyak dapat hadiah utama.',
  },
  footer: {
    tagline: 'Supermarket laundry terlengkap di Indonesia. Chemical, perlengkapan, mesin, dan paket usaha laundry di satu tempat.',
  },
}
export type TampilanKontenLengkap = typeof TAMPILAN_KONTEN_DEFAULT

const BATAS_SLIDE = { headline1: 50, headline2: 50, subheadline: 120, tombol1: 24, tombol2: 24 }

export const BATAS_TAMPILAN = {
  title: 60,
  menu: { home: 24, benefit: 24, goldenSale: 24, klasemen: 24 },
  konten: {
    hero: { slide1: BATAS_SLIDE, slide2: BATAS_SLIDE, slide3: BATAS_SLIDE },
    reward: { title: 80, sub: 140 },
    benefit: { title: 80, sub: 200, cardName: 30, cardIdLabel: 16, cardNumber: 24, tagline1: 24, tagline2: 24 },
    tier: { title: 80, sub: 120 },
    cekPoin: { title: 60, sub: 160, ctaDaftar: 24, ctaMasuk: 24 },
    goldenSale: { marquee: 60, badge: 20, title: 40, sub: 160, paketTitle: 40, itemTitle: 40 },
    klasemen: { title: 60, sub: 160 },
    footer: { tagline: 160 },
  },
}

/** Sections that have editable text (keys of `tampilan.konten`). */
export type KontenSection = keyof typeof TAMPILAN_KONTEN_DEFAULT

/** Path to one field, e.g. ['konten','hero','slide1','headline1'] or ['menu','goldenSale']. */
export type PathTampilan = readonly string[]

type Pohon = { [k: string]: unknown }

const BAWAAN: Pohon = { menu: MENU_DEFAULT, konten: TAMPILAN_KONTEN_DEFAULT }
const isObjek = (v: unknown): v is Pohon => !!v && typeof v === 'object' && !Array.isArray(v)

function ambil(obj: unknown, path: PathTampilan): unknown {
  let cur: unknown = obj
  for (const k of path) {
    if (!isObjek(cur)) return undefined
    cur = cur[k]
  }
  return cur
}

export function nilaiDefault(path: PathTampilan): string {
  const v = ambil(BAWAAN, path)
  if (typeof v !== 'string') throw new Error(`Path tampilan tidak dikenal: ${path.join('.')}`)
  return v
}

export function batasKarakter(path: PathTampilan): number | undefined {
  const v = ambil(BATAS_TAMPILAN, path)
  return typeof v === 'number' ? v : undefined
}

export function isOpsional(path: PathTampilan): boolean {
  return KONTEN_OPSIONAL.has(path[path.length - 1])
}

/** Value shown in the editor: the override if any, otherwise the default. */
export function nilaiEfektif(tampilan: TampilanConfig | undefined, path: PathTampilan): string {
  const v = ambil(tampilan, path)
  return typeof v === 'string' ? v : nilaiDefault(path)
}

/** Copy `obj` and set (or remove when `nilai === undefined`) the leaf at `path`; parents that become empty are removed
 *  too, so the config only holds what changed. */
function setDaun(obj: Pohon, path: PathTampilan, nilai: unknown): Pohon {
  const [kunci, ...sisa] = path
  const salinan: Pohon = { ...obj }
  if (sisa.length === 0) {
    if (nilai === undefined) delete salinan[kunci]
    else salinan[kunci] = nilai
    return salinan
  }
  const anak = isObjek(salinan[kunci]) ? (salinan[kunci] as Pohon) : {}
  const baru = setDaun(anak, sisa, nilai)
  if (Object.keys(baru).length === 0) delete salinan[kunci]
  else salinan[kunci] = baru
  return salinan
}

/** Store an override; a value equal to the default removes the override. */
export function setOverride(tampilan: TampilanConfig | undefined, path: PathTampilan, nilai: string): TampilanConfig {
  return setDaun((tampilan ?? {}) as Pohon, path, nilai === nilaiDefault(path) ? undefined : nilai) as TampilanConfig
}

/** "Kembalikan ke default" for one section: its text, plus the hero backgrounds (hero), the card image (benefit), or the
 *  footer logo and footer links (footer). The section's show/hide checkbox is left alone. */
export function resetSection(cfg: Pick<Config, 'tampilan' | 'assets'>, section: KontenSection, defaults: Pick<Config, 'assets'>) {
  let tampilan = setDaun(cfg.tampilan as Pohon, ['konten', section], undefined) as TampilanConfig
  let assets = cfg.assets
  if (section === 'hero') assets = { ...assets, heroBg: '', heroBgMobile: '' }
  if (section === 'benefit') assets = { ...assets, cardImage: '' }
  if (section === 'footer') {
    tampilan = setDaun(tampilan as Pohon, ['footerHiddenLinks'], undefined) as TampilanConfig
    assets = { ...assets, logoWhite: defaults.assets.logoWhite }
  }
  return { tampilan, assets }
}

/** A required field was emptied by the admin (empty-string override on a non-optional field). */
export function adaErrorWajib(tampilan: TampilanConfig | undefined): boolean {
  const cek = (node: unknown, kunci: string): boolean => {
    if (typeof node === 'string') return !KONTEN_OPSIONAL.has(kunci) && node.trim() === ''
    if (isObjek(node)) return Object.entries(node).some(([k, v]) => cek(v, k))
    return false
  }
  return cek(tampilan?.menu, '') || cek(tampilan?.konten, '')
}

/** Full texts for the landing page: defaults merged with the overrides. Anything invalid falls back to the default, and
 *  an emptied required field shows its default (staging apique-web-rmc gabungKonten). */
export function gabungKonten<T>(bawaan: T, raw: unknown): T {
  if (!isObjek(bawaan) || !isObjek(raw)) return bawaan
  const hasil: Pohon = { ...bawaan }
  for (const [kunci, def] of Object.entries(bawaan)) {
    const v = raw[kunci]
    if (isObjek(def)) hasil[kunci] = gabungKonten(def, v)
    else if (typeof v === 'string') {
      const t = v.trim()
      if (t || KONTEN_OPSIONAL.has(kunci)) hasil[kunci] = t
    }
  }
  return hasil as T
}

/** Everything the landing reads from `tampilan`, with defaults filled in. */
export function bacaTampilan(t: TampilanConfig | undefined) {
  const sections = LANDING_SECTIONS.map(s => s.key) as readonly string[]
  return {
    title: (t?.title ?? '').trim(),
    hiddenSections: [...new Set((t?.hiddenSections ?? []).filter(s => sections.includes(s)))] as LandingSection[],
    menu: gabungKonten(MENU_DEFAULT, t?.menu),
    konten: gabungKonten(TAMPILAN_KONTEN_DEFAULT, t?.konten),
    footerHiddenLinks: (t?.footerHiddenLinks ?? []).filter((k): k is FooterLink => (FOOTER_LINKS as readonly string[]).includes(k)),
  }
}
export type Tampilan = ReturnType<typeof bacaTampilan>

export const tampil = (t: Tampilan, section: LandingSection) => !t.hiddenSections.includes(section)

/** A footer link shows unless the admin unticked it or its section is hidden. */
export function tautanFooterTampil(t: Tampilan, kunci: FooterLink): boolean {
  const section = SECTION_TAUTAN_FOOTER[kunci]
  return !t.footerHiddenLinks.includes(kunci) && (section === null || tampil(t, section))
}

/** Hero background: active only when a desktop image is set; an empty phone image reuses the desktop one. */
export function latarHero(assets: Pick<Config['assets'], 'heroBg' | 'heroBgMobile'>): { desktop: string; mobile: string } | null {
  if (!assets.heroBg) return null
  return { desktop: assets.heroBg, mobile: assets.heroBgMobile || assets.heroBg }
}

/** Canonical form: sorted keys; undefined, empty arrays and empty objects dropped, so ticking then unticking something
 *  does not count as a change. */
function kanonis(v: unknown): unknown {
  if (Array.isArray(v)) {
    const isi = [...v].sort()
    return isi.length ? isi : undefined
  }
  if (isObjek(v)) {
    const hasil: Pohon = {}
    for (const k of Object.keys(v).sort()) {
      const c = kanonis(v[k])
      if (c !== undefined) hasil[k] = c
    }
    return Object.keys(hasil).length ? hasil : undefined
  }
  return v
}

/** The part of the config the Tampilan editor owns, for change detection. An empty title equals no title. */
export function potongTampilan(cfg: Pick<Config, 'tampilan' | 'assets'>) {
  const a = cfg.assets
  return kanonis({
    tampilan: { ...cfg.tampilan, title: cfg.tampilan.title || undefined },
    logo: a.logo, logoWhite: a.logoWhite, cardImage: a.cardImage || undefined, heroBg: a.heroBg || undefined, heroBgMobile: a.heroBgMobile || undefined,
  })
}

export function adaPerubahan(cfg: Pick<Config, 'tampilan' | 'assets'>, saved: Pick<Config, 'tampilan' | 'assets'>): boolean {
  return JSON.stringify(potongTampilan(cfg)) !== JSON.stringify(potongTampilan(saved))
}

/* Old prototype config (before 27 Nov 2026) kept every landing text in `copy`. Each old key → its Tampilan path.
   hook/hookSub were slide 1; tagline/taglineSub were both slide 2 and the reward showcase. */
const COPY_KE_TAMPILAN: Record<string, PathTampilan[]> = {
  hook: [['konten', 'hero', 'slide1', 'headline1']],
  hookSub: [['konten', 'hero', 'slide1', 'headline2']],
  tagline: [['konten', 'hero', 'slide2', 'headline1'], ['konten', 'reward', 'title']],
  taglineSub: [['konten', 'hero', 'slide2', 'subheadline'], ['konten', 'reward', 'sub']],
  benefitTitle: [['konten', 'benefit', 'title']],
  benefitSub: [['konten', 'benefit', 'sub']],
  tierTitle: [['konten', 'tier', 'title']],
  tierSub: [['konten', 'tier', 'sub']],
  ctaPoints: [['konten', 'cekPoin', 'title']],
  ctaPointsSub: [['konten', 'cekPoin', 'sub']],
  saleTitle: [['konten', 'goldenSale', 'title']],
  saleSub: [['konten', 'goldenSale', 'sub']],
  salePaketTitle: [['konten', 'goldenSale', 'paketTitle']],
  saleItemTitle: [['konten', 'goldenSale', 'itemTitle']],
  klasemenTitle: [['konten', 'klasemen', 'title']],
  klasemenSub: [['konten', 'klasemen', 'sub']],
}

/** Turn a saved old `copy` block into Tampilan overrides (only texts that differ from today's defaults survive). */
export function copyKeTampilan(copy: unknown, tampilan: TampilanConfig = {}): TampilanConfig {
  if (!isObjek(copy)) return tampilan
  let t = tampilan
  for (const [kunci, paths] of Object.entries(COPY_KE_TAMPILAN)) {
    const v = copy[kunci]
    if (typeof v !== 'string' || !v.trim()) continue
    const teks = kunci === 'saleSub' ? v.replace('{pct}', '{diskon}') : v
    for (const p of paths) if (ambil(t, p) === undefined) t = setOverride(t, p, teks)
  }
  return t
}
