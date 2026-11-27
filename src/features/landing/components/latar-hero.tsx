/**
 * Hero banner background uploaded in the Tampilan editor (staging apique-web-rmc latar-hero.tsx, 25 Nov 2026). It
 * replaces BannerGround. `<picture>` so the browser downloads one version only: desktop for screens ≥1024px, the
 * phone/tablet version below. object-cover crops from the centre when the ratio is off. The banner text is light and sits
 * left (desktop) or on top (phone); a dark gradient on that side keeps it readable whatever the picture.
 */
export function LatarHero({ latar }: { latar: { desktop: string; mobile: string } }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" data-hero-bg>
      <picture className="block h-full w-full">
        <source media="(min-width: 1024px)" srcSet={latar.desktop} />
        <img src={latar.mobile} alt="" className="h-full w-full object-cover object-center" fetchPriority="high" decoding="async" />
      </picture>
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900/80 via-navy-900/40 to-transparent lg:bg-gradient-to-r lg:from-navy-900/85 lg:via-navy-900/45 lg:to-transparent" />
    </div>
  )
}
