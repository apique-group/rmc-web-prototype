import * as React from 'react'
import { ImageIcon, RotateCcw, Upload } from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const MAX_EDGE = 800
const MAX_BYTES = 300 * 1024

/** Read a File → dataURL, downscaled to ≤ maxEdge px on the long edge (localStorage quota guard; 800 px by default). */
export async function fileToDataUrl(file: File, maxEdge = MAX_EDGE, maxBytes = MAX_BYTES): Promise<string> {
  const raw = await new Promise<string>((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.onerror = () => rej(r.error); r.readAsDataURL(file) })
  if (file.type === 'image/svg+xml') return raw
  const img = await new Promise<HTMLImageElement>((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('Gambar tidak terbaca')); i.src = raw })
  const scale = Math.min(1, maxEdge / Math.max(img.width, img.height))
  if (scale === 1 && dataUrlBytes(raw) <= maxBytes) return raw
  const c = document.createElement('canvas')
  c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale)
  c.getContext('2d')?.drawImage(img, 0, 0, c.width, c.height)
  const png = file.type === 'image/png' && dataUrlBytes(raw) <= maxBytes * 2
  return png ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.86)
}

export const dataUrlBytes = (s: string) => Math.round((s.length - (s.indexOf(',') + 1)) * 0.75)

interface Props {
  value: string
  onChange: (v: string) => void
  /** path restored by "Pakai bawaan" (omit to hide the button) */
  defaultValue?: string
  label?: string
  hint?: string
  /** small thumbnail + stacked controls (table cells) */
  compact?: boolean
  id?: string
  className?: string
  /** larger images than the 800 px / 300 KB default (e.g. the hero background) */
  maxEdge?: number
  maxBytes?: number
  /** refuse picked files bigger than this before processing (staging: 2 MB for the hero background) */
  maxInputBytes?: number
  /** allowed MIME types (default: any image) */
  mime?: readonly string[]
  /** extra check on the picked file (e.g. pixel size): galat = refuse, peringatan = keep with a warning */
  check?: (file: File) => Promise<{ galat?: string; peringatan?: string }>
  /** label of the restore button (default "Pakai bawaan") */
  defaultLabel?: string
  disabled?: boolean
  /** hide the manual path/URL box */
  noUrl?: boolean
}

/** Image picker: preview + file upload (downscaled dataURL) + manual URL/path + restore default. */
export function ImageField({ value, onChange, defaultValue, label, hint, compact, id, className, maxEdge = MAX_EDGE, maxBytes = MAX_BYTES, maxInputBytes, mime, check, defaultLabel = 'Pakai bawaan', disabled, noUrl }: Props) {
  const fileRef = React.useRef<HTMLInputElement>(null)
  const uid = React.useId()
  const inputId = id || `img-${uid}`
  const [busy, setBusy] = React.useState(false)

  const pick = async (f: File | undefined) => {
    if (!f) return
    if (!f.type.startsWith('image/') || (mime && !mime.includes(f.type))) { toast.error(mime ? `Pilih berkas ${mime.map(m => m.split('/')[1].toUpperCase()).join(', ')}` : 'Pilih berkas gambar (PNG/JPG/SVG/WebP)'); return }
    if (maxInputBytes && f.size > maxInputBytes) { toast.error(`Berkas ${Math.round(f.size / 1024 / 1024 * 10) / 10} MB, maksimum ${Math.round(maxInputBytes / 1024 / 1024)} MB.`); if (fileRef.current) fileRef.current.value = ''; return }
    setBusy(true)
    try {
      const cek = check ? await check(f) : {}
      if (cek.galat) { toast.error(cek.galat); return }
      const url = await fileToDataUrl(f, maxEdge, maxBytes)
      const kb = Math.round(dataUrlBytes(url) / 1024)
      if (dataUrlBytes(url) > maxBytes) { toast.error(`Gambar masih ${kb} KB setelah diperkecil, maksimum ${Math.round(maxBytes / 1024)} KB. Gunakan gambar yang lebih ringan.`); return }
      onChange(url)
      if (cek.peringatan) toast.warning(cek.peringatan)
      else toast.success(`Gambar dimuat (${kb} KB)`)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Gagal membaca gambar')
    } finally {
      setBusy(false)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  const isData = value.startsWith('data:')
  const preview = (
    <div className={cn('grid shrink-0 place-items-center overflow-hidden rounded-lg border border-line bg-surface-2', compact ? 'h-12 w-12' : 'h-24 w-24')}>
      {value ? <img src={value} alt="" className="h-full w-full object-contain" /> : <ImageIcon className={cn('text-ink-4', compact ? 'h-5 w-5' : 'h-7 w-7')} strokeWidth={1.6} />}
    </div>
  )

  return (
    <div className={cn('stack-y-1.5', className)}>
      {label && <Label htmlFor={inputId}>{label}</Label>}
      <div className={cn('flex gap-3', compact ? 'items-center' : 'items-start')}>
        {preview}
        <div className="min-w-0 flex-1 stack-y-2">
          {!noUrl && <Input
            id={inputId} value={isData ? '(gambar unggahan)' : value} readOnly={isData || disabled} placeholder="/img/nama-gambar.jpg atau https://…"
            className={cn(compact ? 'h-9 text-[13px]' : 'h-10 text-[14px]', isData && 'text-ink-3')}
            onChange={e => onChange(e.target.value)}
          />}
          <div className="flex flex-wrap items-center gap-1.5">
            <input ref={fileRef} type="file" accept="image/*" className="sr-only" tabIndex={-1} aria-hidden onChange={e => pick(e.target.files?.[0])} />
            <Button type="button" variant="outline" size="sm" disabled={busy || disabled} id={noUrl ? inputId : undefined} onClick={() => fileRef.current?.click()}><Upload strokeWidth={1.6} />{busy ? 'Memproses…' : 'Pilih gambar'}</Button>
            {defaultValue !== undefined && value !== defaultValue && (
              <Button type="button" variant="ghost" size="sm" disabled={disabled} onClick={() => onChange(defaultValue)}><RotateCcw strokeWidth={1.6} />{defaultLabel}</Button>
            )}
            {isData && !compact && <span className="text-[12px] text-ink-3">{Math.round(dataUrlBytes(value) / 1024)} KB · tersimpan di browser</span>}
          </div>
          {hint && !compact && <p className="text-[12px] text-ink-3">{hint}</p>}
        </div>
      </div>
    </div>
  )
}
