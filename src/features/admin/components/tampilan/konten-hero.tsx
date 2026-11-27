import * as React from 'react'
import { Info } from 'lucide-react'
import { cn } from '@/lib/utils'
import { nilaiEfektif } from '@/lib/tampilan-konten'
import { LATAR_HERO, bacaUkuranGambar, periksaUkuranLatar, type JenisLatar } from '@/lib/latar-hero'
import { ImageField } from '@/features/admin/components/image-field'
import { FieldTeks, type KontenProps } from './field-teks'
import { PratinjauHero } from './pratinjau'

const SLIDES = ['slide1', 'slide2', 'slide3'] as const

const periksaLatar = (jenis: JenisLatar) => async (file: File) => {
  const { w, h } = await bacaUkuranGambar(file)
  return periksaUkuranLatar(jenis, w, h)
}
const ukuran = (jenis: JenisLatar) => {
  const a = LATAR_HERO[jenis]
  return `${a.saran.w}×${a.saran.h} px (rasio ${a.labelRasio}), minimal ${a.minimal.w}×${a.minimal.h} px`
}
/* Stored in the browser in the prototype: the picture is downscaled to the recommended size and saved as JPEG. */
const SIMPAN = { desktop: { maxEdge: 2400, maxBytes: 900 * 1024 }, mobile: { maxEdge: 1920, maxBytes: 700 * 1024 } }

interface KontenHeroProps extends KontenProps {
  heroBg: string
  heroBgMobile: string
  setHeroBg: (v: string) => void
  setHeroBgMobile: (v: string) => void
}

/** Hero Banner (staging konten-hero): one background for the three slides (desktop + phone), and each slide's text and
 *  button labels. Slide pictures and button targets stay in code. */
export function KontenHero({ heroBg, heroBgMobile, setHeroBg, setHeroBgMobile, ...props }: KontenHeroProps) {
  const [slide, setSlide] = React.useState<(typeof SLIDES)[number]>('slide1')
  const p = (field: string) => ['konten', 'hero', slide, field] as const
  const v = (field: string) => nilaiEfektif(props.tampilan, p(field))
  const duaTombol = slide === 'slide1'
  return (
    <div className="stack-y-4">
      <div className="stack-y-3">
        <div>
          <p className="text-[13px] font-bold text-ink-2">Background banner</p>
          <p className="mt-0.5 text-[12px] text-ink-3">Satu background untuk ketiga slide, menggantikan latar navy bawaan. Teks banner berwarna putih di kiri (desktop) atau atas (HP); sisi itu otomatis diberi gradasi gelap supaya teks tetap terbaca. Gambar dipotong dari tengah bila rasionya berbeda, jadi jangan taruh tulisan atau logo penting di tepi.</p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <ImageField label="Background desktop" value={heroBg} onChange={setHeroBg} defaultValue="" defaultLabel="Pakai background bawaan" noUrl
            mime={LATAR_HERO.mime} maxInputBytes={LATAR_HERO.maksByte} check={periksaLatar('desktop')} {...SIMPAN.desktop}
            hint={`Layar ≥1024px. Disarankan ${ukuran('desktop')}. JPG/WEBP/PNG maks 2MB (sebaiknya <1MB).`} disabled={props.disabled} />
          <ImageField label="Background HP/tablet" value={heroBgMobile} onChange={setHeroBgMobile} defaultValue="" defaultLabel="Pakai background desktop" noUrl
            mime={LATAR_HERO.mime} maxInputBytes={LATAR_HERO.maksByte} check={periksaLatar('mobile')} {...SIMPAN.mobile}
            hint={`Layar <1024px. Disarankan ${ukuran('mobile')}. ${heroBg ? 'Kosong = background desktop dipotong bagian tengahnya.' : 'Bisa diunggah setelah background desktop.'}`}
            disabled={props.disabled || !heroBg} />
        </div>
      </div>
      <p className="flex items-center gap-2 rounded-md bg-surface-2 px-3 py-2 text-[12px] text-ink-2">
        <Info className="h-3.5 w-3.5 shrink-0" />
        Tombol 1 di semua slide membuka halaman Daftar RMC (tombol 2 slide 1: halaman Masuk). Gambar produk di tiap slide tetap. Di bawah ini teks dan label tombol tiap slide.
      </p>
      <div className="inline-flex rounded-lg bg-surface-2 p-1" role="tablist" aria-label="Pilih slide">
        {SLIDES.map((s, i) => (
          <button key={s} type="button" role="tab" aria-selected={slide === s} onClick={() => setSlide(s)}
            className={cn('min-h-8 rounded-md px-3 py-1 text-[13px]', slide === s ? 'bg-white font-semibold text-ink shadow-1' : 'text-ink-3')}>Slide {i + 1}</button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <PratinjauHero latar={heroBg} headline1={v('headline1')} headline2={v('headline2')} subheadline={v('subheadline')} tombol={duaTombol ? [v('tombol1'), v('tombol2')] : [v('tombol1')]} />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <FieldTeks {...props} label="Headline baris 1" path={p('headline1')} />
          <FieldTeks {...props} label="Headline baris 2" path={p('headline2')} />
          <FieldTeks {...props} label="Subheadline" path={p('subheadline')} textarea className="sm:col-span-2" helper={slide === 'slide3' ? '{diskon} diganti persen diskon terbesar Golden Sale' : undefined} />
          <FieldTeks {...props} label={duaTombol ? 'Label tombol 1' : 'Label tombol'} path={p('tombol1')} />
          {duaTombol && <FieldTeks {...props} label="Label tombol 2" path={p('tombol2')} />}
        </div>
      </div>
    </div>
  )
}
