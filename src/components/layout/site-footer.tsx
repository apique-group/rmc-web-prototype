import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCart } from '@/stores/cart.store'
import { Clock, ExternalLink, Mail, MessageCircle, Store } from 'lucide-react'
import { FacebookIcon, InstagramIcon, YoutubeIcon } from '@/components/layout/social-icons'
import { srcSet2x } from '@/lib/logo'
import { Reveal } from '@/components/layout/reveal'
import { cn } from '@/lib/utils'
import { CONTACTS, EXT, SOCIALS } from '@/lib/contacts'
import { useAppConfig } from '@/features/landing/hooks/use-config'
import { useTampilan } from '@/features/landing/hooks/use-tampilan'
import { useCurrentAccount } from '@/features/auth/hooks/use-auth'
import { tautanFooterTampil } from '@/lib/tampilan-konten'

const SOCIAL_ICON = { instagram: InstagramIcon, youtube: YoutubeIcon, facebook: FacebookIcon } as const

/* Footer (R.017): navy-900 with the white lockup, three columns — brand + socials · Hubungi kami (real contacts) ·
   Golden Privilege links. Single scroll-in reveal for the block, per-link underline + press. */
export function SiteFooter() {
  const cfg = useAppConfig()
  const t = useTampilan()
  const acc = useCurrentAccount()
  // on the landing page with items in the cart, the fixed basket bar covers the footer's last line → clearance below it
  const hasCart = useCart(s => Object.keys(s.qty).length > 0)
  const onLanding = usePathname() === '/'
  const link = 'u-slide inline-flex min-h-[32px] items-center gap-2 text-[14px] text-white/85 transition-colors duration-base hover:text-white [--u-bottom:2px]'
  const contact = [
    { icon: MessageCircle, label: `WhatsApp ${CONTACTS.waDisplay}`, href: CONTACTS.wa, ext: true },
    { icon: Clock, label: `Jam buka ${CONTACTS.hours}` },
    { icon: Mail, label: CONTACTS.email, href: `mailto:${CONTACTS.email}`, ext: false },
    { icon: Store, label: 'Katalog produk', href: CONTACTS.catalog, ext: true },
    { icon: ExternalLink, label: 'Semua outlet & hotline', href: CONTACTS.outlets, ext: true },
  ]
  // Golden Privilege links: ticked in the Tampilan editor and their section shown; Golden Sale and Klasemen follow the
  // menu labels. "Masuk / cek poin" and "Daftar RMC" are for signed-out visitors only (staging, 25 Nov 2026).
  const site = ([
    { key: 'benefit', label: 'Benefit RMC', to: '/#benefit' },
    { key: 'tier', label: 'Tier RMC', to: '/#tier' },
    { key: 'golden-sale', label: t.menu.goldenSale, to: '/#golden-sale' },
    { key: 'klasemen', label: t.menu.klasemen, to: '/#klasemen' },
  ] as const).filter(l => tautanFooterTampil(t, l.key))
  const showMasuk = !acc && tautanFooterTampil(t, 'masuk')
  const showDaftar = !acc && tautanFooterTampil(t, 'daftar')
  const jump = (to: string) => (e: React.MouseEvent) => { if (to.startsWith('/#') && window.location.pathname === '/') { e.preventDefault(); document.getElementById(to.slice(2))?.scrollIntoView({ behavior: 'smooth' }) } }
  return (
    <footer className={cn("tex tex-grain relative isolate mt-auto overflow-hidden bg-navy-900 text-white [&.tex-grain::before]:opacity-[.06]", hasCart && onLanding && "pb-24")}>
      <Reveal className="container relative z-10 grid grid-cols-1 gap-10 pb-12 pt-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-14 lg:pb-16 lg:pt-12">
        <div>
          <img src={cfg.assets.logoWhite} srcSet={srcSet2x(cfg.assets.logoWhite)} alt="Resique Supermarket Laundry" width={180} height={39} className="h-9 w-auto" loading="lazy" decoding="async" />
          <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-pretty text-white/75">{t.konten.footer.tagline}</p>
          <p className="mt-2 text-[13px] text-white/60">Apique Group · {cfg.campaign.label}</p>
          <ul className="mt-5 flex items-center gap-2" aria-label="Media sosial Resique">
            {SOCIALS.map(s => { const Icon = SOCIAL_ICON[s.id]; return (
              <li key={s.id}>
                <a href={s.href} {...EXT} aria-label={s.label} className="grid h-10 w-10 place-items-center rounded-md bg-white/10 text-white transition-[transform,background-color] duration-base hover:-translate-y-0.5 hover:bg-white/15"><Icon className="h-5 w-5" strokeWidth={1.7} /></a>
              </li>
            ) })}
          </ul>
        </div>
        <div>
          <p className="text-[13px] font-bold text-green-200">Hubungi kami</p>
          <ul className="mt-3 stack-y-1.5">
            {contact.map(c => (
              <li key={c.label}>
                {c.href ? (
                  <a href={c.href} {...(c.ext ? EXT : {})} className={link}><c.icon className="h-4 w-4 shrink-0 text-green-200" strokeWidth={1.7} aria-hidden />{c.label}</a>
                ) : (
                  <span className="inline-flex min-h-[32px] items-center gap-2 text-[14px] text-white/85"><c.icon className="h-4 w-4 shrink-0 text-green-200" strokeWidth={1.7} aria-hidden />{c.label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[13px] font-bold text-green-200">Golden Privilege</p>
          <ul className="mt-3 stack-y-1.5" aria-label="Tautan kaki">
            {site.map(s => <li key={s.to}><a href={s.to} onClick={jump(s.to)} className={link}>{s.label}</a></li>)}
            {showMasuk && <li><Link href="/login" className={cn(link, "font-bold text-green-200 hover:text-green-100")}>Masuk / cek poin</Link></li>}
            {showDaftar && <li><Link href="/register" className={cn(link, "font-bold text-green-200 hover:text-green-100")}>Daftar RMC</Link></li>}
          </ul>
        </div>
      </Reveal>
      <div className="relative z-10 border-t border-white/10">
        <div className="container flex flex-col gap-2 py-5 text-[13px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Resique Supermarket Laundry · Apique Group</p>
          <a href={CONTACTS.site} {...EXT} className="u-slide inline-flex min-h-[32px] items-center gap-1.5 font-semibold text-white/85 transition-colors duration-base hover:text-white [--u-bottom:2px]">Situs resmi {CONTACTS.siteLabel} <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden /></a>
        </div>
      </div>
    </footer>
  )
}
