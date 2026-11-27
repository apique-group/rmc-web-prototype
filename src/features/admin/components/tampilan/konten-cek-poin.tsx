import { FieldTeks, type KontenProps } from './field-teks'

/** Cek Poin / Daftar RMC: title, description and button labels. Prototype difference from staging: the sample member card
 *  is computed from the demo member's real orders, so it has no typed sample fields. */
export function KontenCekPoin(props: KontenProps) {
  return (
    <div className="stack-y-4">
      <FieldTeks {...props} label="Judul" path={['konten', 'cekPoin', 'title']} />
      <FieldTeks {...props} label="Deskripsi" path={['konten', 'cekPoin', 'sub']} textarea />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <FieldTeks {...props} label="Label tombol daftar" path={['konten', 'cekPoin', 'ctaDaftar']} />
        <FieldTeks {...props} label="Label tombol masuk" path={['konten', 'cekPoin', 'ctaMasuk']} />
      </div>
      <p className="text-[12px] text-ink-3">Contoh kartu member di sebelah kanan dihitung otomatis dari member demo.</p>
    </div>
  )
}
