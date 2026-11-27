import * as React from 'react'
import type { TampilanConfig } from '@/types/member'
import { Input } from '@/components/ui/input'
import { useDraft } from '@/features/admin/hooks/use-draft'
import { useAdminAccess } from '@/features/admin/hooks/use-admin-access'
import { ImageField } from '@/features/admin/components/image-field'
import { PageHead } from '@/features/admin/components/page-head'
import { SaveBar } from '@/features/admin/components/save-bar'
import { SettingsCard } from '@/features/admin/components/settings-card'
import {
  BATAS_TAMPILAN, LANDING_SECTIONS, adaErrorWajib, adaPerubahan, nilaiEfektif, resetSection, setOverride,
  type FooterLink, type KontenSection, type PathTampilan,
} from '@/lib/tampilan-konten'
import { FieldTeks } from '@/features/admin/components/tampilan/field-teks'
import { SectionAccordion } from '@/features/admin/components/tampilan/section-accordion'
import { PratinjauNavbar } from '@/features/admin/components/tampilan/pratinjau'
import { KontenHero } from '@/features/admin/components/tampilan/konten-hero'
import { KontenGoldenSale, KontenKlasemen, KontenReward, KontenTier } from '@/features/admin/components/tampilan/konten-sederhana'
import { KontenBenefit } from '@/features/admin/components/tampilan/konten-benefit'
import { KontenCekPoin } from '@/features/admin/components/tampilan/konten-cek-poin'
import { KontenFooter } from '@/features/admin/components/tampilan/konten-footer'

/** Landing section key → its `tampilan.konten` key. Sections not listed (`langkah`) have no editable text, only show/hide. */
const KONTEN_SECTION: Partial<Record<string, KontenSection>> = {
  hero: 'hero', reward: 'reward', benefit: 'benefit', tier: 'tier', 'cek-poin': 'cekPoin', 'golden-sale': 'goldenSale', klasemen: 'klasemen',
}

/** Navbar menu label → the section it points to (Home always shows). */
const MENU_FIELD = [
  { key: 'home', label: 'Beranda', section: null },
  { key: 'benefit', label: 'Membership Benefits', section: 'benefit' },
  { key: 'goldenSale', label: 'Katalog Golden Sale', section: 'golden-sale' },
  { key: 'klasemen', label: 'Papan klasemen', section: 'klasemen' },
] as const

/**
 * Tampilan (staging apique-web-crm Loyalty App → Tampilan, 25 Nov 2026): logo, title, navbar menu labels, which landing
 * sections show, each section's texts, the hero background, the member-card picture and the footer. Only changed text is
 * stored; the rest is the default (lib/tampilan-konten.ts). Prototype: saved in this browser (staging: rmc_portal_config).
 */
export function TampilanSection() {
  const t = useDraft('tampilan', 'Tampilan')
  const a = useDraft('assets', 'Tampilan')
  const { canEdit } = useAdminAccess()
  const disabled = !canEdit
  const [terbuka, setTerbuka] = React.useState<string | null>(null)

  const tampilan = t.draft
  const title = tampilan.title ?? ''
  const hidden = tampilan.hiddenSections ?? []
  const menu = (k: string) => nilaiEfektif(tampilan, ['menu', k])
  const errorWajib = adaErrorWajib(tampilan)
  const draft = { tampilan, assets: a.draft }
  const dirty = adaPerubahan(draft, { tampilan: t.stored, assets: a.stored })

  const patchTampilan = (fn: (x: TampilanConfig) => TampilanConfig) => t.setDraft(x => fn(x))
  const ubah = (path: PathTampilan, nilai: string) => patchTampilan(x => setOverride(x, path, nilai))
  const setAset = (kunci: 'logo' | 'logoWhite' | 'cardImage' | 'heroBg' | 'heroBgMobile') => (v: string) =>
    a.patch(kunci === 'heroBg' && !v ? { heroBg: '', heroBgMobile: '' } : { [kunci]: v })

  const toggleSection = (key: string, show: boolean) => patchTampilan(x => {
    const h = (x.hiddenSections ?? []).filter(k => k !== key)
    return { ...x, hiddenSections: show ? h : [...h, key] }
  })
  const toggleTautan = (kunci: FooterLink, show: boolean) => patchTampilan(x => {
    const h = (x.footerHiddenLinks ?? []).filter(k => k !== kunci)
    return { ...x, footerHiddenLinks: show ? h : [...h, kunci] }
  })
  const reset = (section: KontenSection) => {
    const r = resetSection({ tampilan, assets: a.draft }, section, { assets: a.defaults })
    t.setDraft(r.tampilan)
    a.setDraft(r.assets)
  }
  const save = () => {
    if (t.dirty) t.save('Tampilan')
    if (a.dirty) a.save('Tampilan (gambar)')
  }
  const discard = () => { t.reset(); a.reset() }

  // Golden Sale & Klasemen section names follow the navbar labels.
  const namaSection = (key: string, label: string) => key === 'golden-sale' ? menu('goldenSale') : key === 'klasemen' ? menu('klasemen') : label
  const labelTautan: Record<FooterLink, string> = {
    benefit: 'Benefit RMC', tier: 'Tier RMC', 'golden-sale': menu('goldenSale'), klasemen: menu('klasemen'), masuk: 'Masuk / cek poin', daftar: 'Daftar RMC',
  }
  const kontenProps = { tampilan, ubah, disabled }

  const isiSection = (key: string) => {
    switch (key) {
      case 'hero': return <KontenHero {...kontenProps} heroBg={a.draft.heroBg} heroBgMobile={a.draft.heroBgMobile} setHeroBg={setAset('heroBg')} setHeroBgMobile={setAset('heroBgMobile')} />
      case 'reward': return <KontenReward {...kontenProps} />
      case 'benefit': return <KontenBenefit {...kontenProps} cardImage={a.draft.cardImage} setCardImage={setAset('cardImage')} />
      case 'tier': return <KontenTier {...kontenProps} />
      case 'cek-poin': return <KontenCekPoin {...kontenProps} />
      case 'golden-sale': return <KontenGoldenSale {...kontenProps} />
      case 'klasemen': return <KontenKlasemen {...kontenProps} />
      default: return null
    }
  }
  const toggleTerbuka = (key: string) => setTerbuka(cur => (cur === key ? null : key))

  return (
    <div data-admin-section="konten" className="stack-y-4">
      <PageHead title="Tampilan" sub="Logo, title, label menu, section, dan teks yang tampil di halaman Golden Privilege. Hanya teks yang diubah yang disimpan; sisanya teks bawaan." />

      <SettingsCard title="Identitas & menu" desc="Logo dan title di kiri atas, serta label menu navbar.">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <ImageField label="Logo" value={a.draft.logo} onChange={setAset('logo')} defaultValue={a.defaults.logo} defaultLabel="Pakai logo bawaan"
            hint="Tampil setinggi 32px di navbar, jadi pakai logo mendatar. Logo footer diatur di section Footer." disabled={disabled} />
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-semibold text-ink-2" htmlFor="tampilan-title">Title</label>
            <Input id="tampilan-title" value={title} maxLength={BATAS_TAMPILAN.title} disabled={disabled} className="h-10 text-[14px]"
              onChange={e => patchTampilan(x => ({ ...x, title: e.target.value }))} placeholder="Kosong = judul tab “Resique Member Card” dan teks “Golden Privilege”" />
            <p className="text-[12px] text-ink-3">Dipakai sebagai judul tab browser dan teks di sebelah logo. · {title.length}/{BATAS_TAMPILAN.title}</p>
          </div>
        </div>
        <div className="mt-5 stack-y-3 border-t border-line-2 pt-5">
          <div>
            <p className="text-[13px] font-bold text-ink-2">Label menu navbar</p>
            <p className="mt-0.5 text-[12px] text-ink-3">Nama ini juga dipakai sebagai nama section di bawah dan nama tautan di footer.</p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {MENU_FIELD.map(m => (
              <FieldTeks key={m.key} {...kontenProps} label={m.label} path={['menu', m.key]} helper={m.section && hidden.includes(m.section) ? 'Section disembunyikan' : 'Tampil di navbar'} />
            ))}
          </div>
          <PratinjauNavbar logo={a.draft.logo} title={title} labels={MENU_FIELD.filter(m => !m.section || !hidden.includes(m.section)).map(m => menu(m.key))} />
        </div>
      </SettingsCard>

      <SettingsCard title="Section halaman utama" desc="Centang untuk menampilkan section. Section yang tidak dicentang disembunyikan, termasuk tautannya di menu atas. Klik Atur konten untuk mengubah teksnya.">
        <div className="stack-y-2">
          {LANDING_SECTIONS.map(s => (
            <SectionAccordion key={s.key} nama={namaSection(s.key, s.label)} tampil={!hidden.includes(s.key)} onToggleTampil={v => toggleSection(s.key, v)}
              terbuka={terbuka === s.key} onToggleTerbuka={() => toggleTerbuka(s.key)}
              onReset={() => { const k = KONTEN_SECTION[s.key]; if (k) reset(k) }} disabled={disabled}>
              {isiSection(s.key)}
            </SectionAccordion>
          ))}
          <SectionAccordion nama="Footer" terbuka={terbuka === 'footer'} onToggleTerbuka={() => toggleTerbuka('footer')} onReset={() => reset('footer')} disabled={disabled}>
            <KontenFooter {...kontenProps} labelTautan={labelTautan} hiddenSections={hidden} footerLogo={a.draft.logoWhite} footerLogoDefault={a.defaults.logoWhite}
              setFooterLogo={setAset('logoWhite')} toggleTautan={toggleTautan} title={title} />
          </SectionAccordion>
        </div>
        <SaveBar dirty={dirty} onSave={save} onReset={discard} disabled={errorWajib}>
          {errorWajib && <span className="text-[12px] font-semibold text-danger">Ada field wajib yang kosong.</span>}
        </SaveBar>
      </SettingsCard>
    </div>
  )
}

