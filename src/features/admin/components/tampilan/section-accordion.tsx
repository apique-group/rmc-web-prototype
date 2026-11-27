import * as React from 'react'
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'

interface SectionAccordionProps {
  nama: string
  /** undefined = no checkbox (Footer, always shown) */
  tampil?: boolean
  onToggleTampil?: (tampil: boolean) => void
  terbuka: boolean
  onToggleTerbuka: () => void
  onReset: () => void
  disabled: boolean
  /** none = a section without editable text (show/hide checkbox only) */
  children?: React.ReactNode
}

/** One landing-section row (staging section-accordion): show/hide checkbox, name, "Atur konten" fold-out, and
 *  "Kembalikan ke default" under its content. A section without text only has the checkbox. */
export function SectionAccordion({ nama, tampil, onToggleTampil, terbuka, onToggleTerbuka, onReset, disabled, children }: SectionAccordionProps) {
  const adaCheckbox = tampil !== undefined
  const adaKonten = children != null
  const id = `section-${nama.replace(/\W+/g, '-').toLowerCase()}`
  return (
    <div className={cn('rounded-lg border transition-colors', terbuka || tampil ? 'border-green-300' : 'border-line', !terbuka && tampil && 'bg-green-50/40')} data-tampilan-section={nama}>
      <div className="flex items-center gap-3 px-4 py-3">
        {adaCheckbox ? (
          <label htmlFor={id} className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">
            <Checkbox id={id} checked={tampil} disabled={disabled} onCheckedChange={v => onToggleTampil?.(v === true)} />
            <span className="truncate text-[14px] font-semibold text-ink">{nama}</span>
          </label>
        ) : (
          <div className="flex min-w-0 flex-1 items-center gap-2 pl-7">
            <span className="text-[14px] font-semibold text-ink">{nama}</span>
            <span className="text-[12px] text-ink-3">Selalu tampil</span>
          </div>
        )}
        {adaKonten
          ? <button type="button" onClick={onToggleTerbuka} aria-expanded={terbuka} className="inline-flex min-h-9 items-center gap-1 text-[13px] font-semibold text-green-700 hover:underline">
              {terbuka ? 'Tutup' : 'Atur konten'}{terbuka ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
          : <span className="text-[12px] text-ink-3">Isi tetap</span>}
      </div>
      {adaKonten && terbuka && (
        <div className="stack-y-4 border-t border-line-2 px-4 pb-4 pt-4 sm:pl-11">
          {children}
          <div className="flex justify-end border-t border-dashed border-line pt-3">
            <Button type="button" variant="ghost" size="sm" onClick={onReset} disabled={disabled}><RotateCcw className="h-3.5 w-3.5" />Kembalikan ke default</Button>
          </div>
        </div>
      )}
    </div>
  )
}
