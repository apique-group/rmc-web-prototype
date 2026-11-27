import * as React from 'react'
import { FieldTeks, type KontenProps } from './field-teks'

/** Small note under the fields: the parts of a section that stay automatic. */
function Catatan({ children }: { children: React.ReactNode }) {
  return <p className="text-[12px] text-ink-3">{children}</p>
}

export function KontenReward(props: KontenProps) {
  return (
    <div className="stack-y-3">
      <FieldTeks {...props} label="Judul" path={['konten', 'reward', 'title']} />
      <FieldTeks {...props} label="Subjudul" path={['konten', 'reward', 'sub']} textarea helper='"TANPA DIUNDI!" tampil sebagai stiker emas' />
      <Catatan>Daftar hadiah otomatis dari tab Hadiah.</Catatan>
    </div>
  )
}

export function KontenTier(props: KontenProps) {
  return (
    <div className="stack-y-3">
      <FieldTeks {...props} label="Judul" path={['konten', 'tier', 'title']} />
      <FieldTeks {...props} label="Subjudul" path={['konten', 'tier', 'sub']} />
    </div>
  )
}

export function KontenGoldenSale(props: KontenProps) {
  return (
    <div className="stack-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <FieldTeks {...props} label="Teks marquee" path={['konten', 'goldenSale', 'marquee']} helper='" · " jadi titik pemisah' />
        <FieldTeks {...props} label="Label badge" path={['konten', 'goldenSale', 'badge']} />
        <FieldTeks {...props} label="Judul" path={['konten', 'goldenSale', 'title']} />
      </div>
      <FieldTeks {...props} label="Subjudul" path={['konten', 'goldenSale', 'sub']} textarea helper="{diskon} diganti persen diskon terbesar" />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <FieldTeks {...props} label="Judul grup paket" path={['konten', 'goldenSale', 'paketTitle']} />
        <FieldTeks {...props} label="Judul grup item" path={['konten', 'goldenSale', 'itemTitle']} />
      </div>
      <Catatan>Produk, paket, periode, dan countdown otomatis dari tab Item, Paket, dan Kampanye.</Catatan>
    </div>
  )
}

export function KontenKlasemen(props: KontenProps) {
  return (
    <div className="stack-y-3">
      <FieldTeks {...props} label="Judul" path={['konten', 'klasemen', 'title']} />
      <FieldTeks {...props} label="Deskripsi" path={['konten', 'klasemen', 'sub']} textarea />
    </div>
  )
}
