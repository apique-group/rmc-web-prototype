import { cn } from '@/lib/utils'

/* Small, non-interactive previews in the Tampilan editor (staging pratinjau.tsx), in the portal's navy + green. */

/** Navbar row preview: logo + title + the menu labels that show. */
export function PratinjauNavbar({ logo, title, labels }: { logo: string; title: string; labels: string[] }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-line bg-surface-2 px-4 py-2.5" aria-label="Pratinjau navbar">
      <div className="flex min-w-0 items-center gap-2.5">
        {logo && <img src={logo} alt="" className="h-6 w-auto" />}
        <span className="truncate text-[13px] font-bold text-navy-700">{title || 'Golden Privilege'}</span>
      </div>
      <div className="flex flex-wrap justify-end gap-x-5 gap-y-1 text-[13px] text-ink-2">
        {labels.map((l, i) => <span key={`${l}-${i}`} className={i === 0 ? 'font-semibold text-navy-700' : undefined}>{l}</span>)}
      </div>
    </div>
  )
}

/** Hero banner card preview for the slide being edited; an uploaded background gets the same dark gradient as the
 *  portal. */
export function PratinjauHero({ headline1, headline2, subheadline, tombol, latar }: { headline1: string; headline2: string; subheadline: string; tombol: string[]; latar: string }) {
  return (
    <div className="relative isolate flex min-h-40 flex-col justify-center overflow-hidden rounded-xl bg-navy-900 p-5 text-white" style={latar ? { aspectRatio: '2 / 1' } : undefined} data-hero-preview>
      {latar && (
        <>
          <img src={latar} alt="" aria-hidden className="absolute inset-0 -z-10 h-full w-full object-cover" />
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-900/85 via-navy-900/45 to-transparent" />
        </>
      )}
      <span className="absolute right-2 top-2 rounded bg-white/90 px-1.5 py-0.5 text-[11px] font-semibold text-ink">Pratinjau</span>
      <p className="break-words text-[18px] font-extrabold uppercase leading-tight">{headline1}</p>
      {headline2 && <p className="mt-1 break-words text-[14px] font-extrabold uppercase">{headline2}</p>}
      {subheadline && <p className="mt-1 break-words text-[12px] text-white/85">{subheadline}</p>}
      <div className="mt-3 flex flex-wrap gap-2">
        {tombol.filter(Boolean).map((t, i) => (
          <span key={i} className={cn('rounded px-2.5 py-1 text-[11px] font-semibold', i === 0 ? 'bg-green text-navy-900' : 'border border-white/70 text-white')}>{t}</span>
        ))}
      </div>
    </div>
  )
}

/** Footer preview (dark): footer logo + title, "Golden Privilege" heading, the links that show. */
export function PratinjauFooter({ logo, title, links }: { logo: string; title: string; links: string[] }) {
  return (
    <div className="rounded-lg bg-navy-900 px-4 py-4 text-white" aria-label="Pratinjau footer">
      <div className="flex items-center gap-2">
        {logo && <img src={logo} alt="" className="h-6 w-auto" />}
        {title && <span className="text-[13px] font-semibold">{title}</span>}
      </div>
      <p className="mt-3 text-[12px] font-bold text-green-200">Golden Privilege</p>
      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-white/85">
        {links.length ? links.map(l => <span key={l}>{l}</span>) : <span className="text-white/50">Tidak ada tautan</span>}
      </div>
    </div>
  )
}
