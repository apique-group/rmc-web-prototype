import type { TampilanConfig } from '@/types/member'
import { cn } from '@/lib/utils'
import { Input, Textarea } from '@/components/ui/input'
import { batasKarakter, isOpsional, nilaiEfektif, type PathTampilan } from '@/lib/tampilan-konten'

export type UbahTampilan = (path: PathTampilan, nilai: string) => void

export interface KontenProps {
  tampilan: TampilanConfig | undefined
  ubah: UbahTampilan
  disabled: boolean
}

interface FieldTeksProps extends KontenProps {
  label: string
  path: PathTampilan
  textarea?: boolean
  helper?: string
  className?: string
}

/** Tampilan text input (staging field-teks): value = override ?? default, character limit + counter, "Opsional" marker,
 *  and a "Wajib diisi" error when a required field is emptied. */
export function FieldTeks({ label, path, textarea, helper, className, tampilan, ubah, disabled }: FieldTeksProps) {
  const nilai = nilaiEfektif(tampilan, path)
  const maks = batasKarakter(path)
  const opsional = isOpsional(path)
  const error = !opsional && nilai.trim() === ''
  const id = `tampilan-${path.join('-')}`
  return (
    <div className={cn('flex min-w-0 flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-[13px] font-semibold text-ink-2">{label}</label>
      {textarea
        ? <Textarea id={id} rows={2} value={nilai} maxLength={maks} disabled={disabled} aria-invalid={error} onChange={e => ubah(path, e.target.value)} className={cn('min-h-[64px] text-[14px]', error && 'border-danger')} />
        : <Input id={id} value={nilai} maxLength={maks} disabled={disabled} aria-invalid={error} onChange={e => ubah(path, e.target.value)} className={cn('h-10 text-[14px]', error && 'border-danger')} />}
      <p className={cn('text-[12px]', error ? 'text-danger' : 'text-ink-3')}>
        {error ? 'Wajib diisi · ' : opsional ? 'Opsional · ' : ''}{nilai.length}/{maks}{helper ? ` · ${helper}` : ''}
      </p>
    </div>
  )
}
