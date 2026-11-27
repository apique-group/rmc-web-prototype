import { ImageField } from '@/features/admin/components/image-field'
import { FieldTeks, type KontenProps } from './field-teks'

interface KontenBenefitProps extends KontenProps {
  cardImage: string
  setCardImage: (v: string) => void
}

/** Membership Benefits (staging konten-benefit): title, description, and the RMC card (uploaded picture or the built-in
 *  card with text). */
export function KontenBenefit({ cardImage, setCardImage, ...props }: KontenBenefitProps) {
  const adaGambar = !!cardImage
  return (
    <div className="stack-y-4">
      <FieldTeks {...props} label="Judul" path={['konten', 'benefit', 'title']} helper='"Tak Terbatas" disorot hijau' />
      <FieldTeks {...props} label="Deskripsi" path={['konten', 'benefit', 'sub']} textarea />
      <div className="stack-y-3">
        <div>
          <p className="text-[13px] font-bold text-ink-2">Kartu RMC</p>
          <p className="mt-0.5 text-[12px] text-ink-3">Unggah gambar kartu, atau pakai kartu bawaan dengan teks di bawah. Bila gambar kartu diunggah, nama kartu, label ID, dan nomor contoh tidak dipakai; tagline tetap tampil di bawah kartu.</p>
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <ImageField label="Gambar kartu" value={cardImage} onChange={setCardImage} defaultValue="" defaultLabel="Hapus gambar kartu" noUrl
            mime={['image/png', 'image/webp']} maxInputBytes={2 * 1024 * 1024} maxEdge={1000} maxBytes={400 * 1024}
            hint="Opsional. PNG/WEBP 85:54, maks 2MB." disabled={props.disabled} />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <FieldTeks {...props} disabled={props.disabled || adaGambar} label="Nama kartu" path={['konten', 'benefit', 'cardName']} />
            <FieldTeks {...props} disabled={props.disabled || adaGambar} label="Label ID" path={['konten', 'benefit', 'cardIdLabel']} />
            <FieldTeks {...props} disabled={props.disabled || adaGambar} label="Nomor contoh" path={['konten', 'benefit', 'cardNumber']} />
            <FieldTeks {...props} label="Tagline baris 1" path={['konten', 'benefit', 'tagline1']} className="sm:col-span-3 lg:col-span-1" />
            <FieldTeks {...props} label="Tagline baris 2" path={['konten', 'benefit', 'tagline2']} className="sm:col-span-3 lg:col-span-2" />
          </div>
        </div>
      </div>
    </div>
  )
}
