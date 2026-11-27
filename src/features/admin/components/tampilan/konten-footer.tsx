import { cn } from '@/lib/utils'
import { Checkbox } from '@/components/ui/checkbox'
import { FOOTER_LINKS, SECTION_TAUTAN_FOOTER, type FooterLink } from '@/lib/tampilan-konten'
import { ImageField } from '@/features/admin/components/image-field'
import { FieldTeks, type KontenProps } from './field-teks'
import { PratinjauFooter } from './pratinjau'

interface KontenFooterProps extends KontenProps {
  /** label of each link (Golden Sale & Klasemen follow the menu labels) */
  labelTautan: Record<FooterLink, string>
  hiddenSections: string[]
  footerLogo: string
  footerLogoDefault: string
  setFooterLogo: (v: string) => void
  toggleTautan: (kunci: FooterLink, tampil: boolean) => void
  title: string
}

/** Footer (always shown, staging konten-footer): tagline, footer logo (separate from the navbar logo), and the Golden
 *  Privilege links. */
export function KontenFooter({ labelTautan, hiddenSections, footerLogo, footerLogoDefault, setFooterLogo, toggleTautan, title, ...props }: KontenFooterProps) {
  const disembunyikan = props.tampilan?.footerHiddenLinks ?? []
  const sectionTersembunyi = (k: FooterLink) => { const s = SECTION_TAUTAN_FOOTER[k]; return s !== null && hiddenSections.includes(s) }
  const tampilDiPortal = FOOTER_LINKS.filter(k => !disembunyikan.includes(k) && !sectionTersembunyi(k))
  return (
    <div className="stack-y-4">
      <FieldTeks {...props} label="Tagline" path={['konten', 'footer', 'tagline']} textarea />
      <ImageField label="Logo footer" value={footerLogo} onChange={setFooterLogo} defaultValue={footerLogoDefault} defaultLabel="Pakai logo bawaan"
        hint="PNG, JPEG, atau WEBP. Tampil di atas latar gelap — pakai logo versi terang." disabled={props.disabled} />
      <div className="stack-y-2">
        <div>
          <p className="text-[13px] font-bold text-ink-2">Tautan Golden Privilege</p>
          <p className="mt-0.5 text-[12px] text-ink-3">Centang tautan yang tampil di footer. &ldquo;Masuk / cek poin&rdquo; dan &ldquo;Daftar RMC&rdquo; hanya tampil untuk pengunjung yang belum login.</p>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {FOOTER_LINKS.map(k => {
            const terkunci = sectionTersembunyi(k)
            const dicentang = !terkunci && !disembunyikan.includes(k)
            return (
              <label key={k} htmlFor={`footer-${k}`} className={cn('flex items-center gap-2.5 rounded-lg border p-3', dicentang ? 'border-green-300 bg-green-50/40' : 'border-line', terkunci ? 'cursor-not-allowed opacity-60' : 'cursor-pointer')}>
                <Checkbox id={`footer-${k}`} checked={dicentang} disabled={props.disabled || terkunci} onCheckedChange={v => toggleTautan(k, v === true)} />
                <span className="text-[14px] text-ink">{labelTautan[k]}</span>
                {terkunci && <span className="text-[12px] text-ink-3">Section disembunyikan</span>}
              </label>
            )
          })}
        </div>
      </div>
      <PratinjauFooter logo={footerLogo} title={title} links={tampilDiPortal.map(k => labelTautan[k])} />
    </div>
  )
}
