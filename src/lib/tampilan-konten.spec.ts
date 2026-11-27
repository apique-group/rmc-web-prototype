import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  TAMPILAN_KONTEN_DEFAULT, adaErrorWajib, adaPerubahan, bacaTampilan, copyKeTampilan, latarHero, nilaiEfektif, resetSection,
  setOverride, tampil, tautanFooterTampil,
} from './tampilan-konten'

const ASSETS = { heroPrizes: [], logo: '/l.png', logoWhite: '/lw.png', mark: '/m.png', qrisImage: '/q.png', cardImage: '', heroBg: '', heroBgMobile: '' }

/** Port of staging tampilan-konten.spec.ts (+ the prototype's migration from the old `copy` block). */
describe('setOverride / nilaiEfektif', () => {
  it('equal to default → override and empty parents removed; different → stored', () => {
    const ubah = setOverride(undefined, ['konten', 'reward', 'title'], 'Judul baru')
    assert.deepEqual(ubah, { konten: { reward: { title: 'Judul baru' } } })
    assert.equal(nilaiEfektif(ubah, ['konten', 'reward', 'title']), 'Judul baru')
    assert.equal(nilaiEfektif(ubah, ['konten', 'reward', 'sub']), TAMPILAN_KONTEN_DEFAULT.reward.sub)
    assert.deepEqual(setOverride(ubah, ['konten', 'reward', 'title'], TAMPILAN_KONTEN_DEFAULT.reward.title), {})
    assert.deepEqual(setOverride({ title: 'T', konten: { tier: { sub: 'S' } } }, ['konten', 'tier', 'sub'], TAMPILAN_KONTEN_DEFAULT.tier.sub), { title: 'T' })
  })
  it('an optional field emptied is stored as an empty string', () => {
    const t = setOverride(undefined, ['konten', 'hero', 'slide1', 'headline2'], '')
    assert.deepEqual(t, { konten: { hero: { slide1: { headline2: '' } } } })
    assert.equal(nilaiEfektif(t, ['konten', 'hero', 'slide1', 'headline2']), '')
  })
  it('menu labels have their own defaults (same as staging)', () => assert.equal(nilaiEfektif(undefined, ['menu', 'benefit']), 'RMC'))
})

describe('resetSection', () => {
  it('benefit removes its text and the card image; other sections and checkboxes untouched', () => {
    const r = resetSection({ tampilan: { hiddenSections: ['tier'], konten: { benefit: { title: 'B' }, reward: { title: 'R' } }, footerHiddenLinks: ['daftar'] }, assets: { ...ASSETS, cardImage: 'data:x', logo: '/mine.png' } }, 'benefit', { assets: ASSETS })
    assert.deepEqual(r.tampilan, { hiddenSections: ['tier'], konten: { reward: { title: 'R' } }, footerHiddenLinks: ['daftar'] })
    assert.equal(r.assets.cardImage, '')
    assert.equal(r.assets.logo, '/mine.png')
  })
  it('hero removes both backgrounds; footer removes tagline, hidden links and the footer logo', () => {
    assert.deepEqual(resetSection({ tampilan: {}, assets: { ...ASSETS, heroBg: 'a', heroBgMobile: 'b' } }, 'hero', { assets: ASSETS }).assets, ASSETS)
    const f = resetSection({ tampilan: { konten: { footer: { tagline: 'T' } }, footerHiddenLinks: ['tier'] }, assets: { ...ASSETS, logoWhite: 'data:y' } }, 'footer', { assets: ASSETS })
    assert.deepEqual(f.tampilan, {})
    assert.equal(f.assets.logoWhite, '/lw.png')
  })
})

describe('adaErrorWajib / adaPerubahan', () => {
  it('an emptied required field blocks saving; an emptied optional one does not', () => {
    assert.equal(adaErrorWajib({ konten: { reward: { title: ' ' } } }), true)
    assert.equal(adaErrorWajib({ konten: { hero: { slide1: { headline2: '' } } } }), false)
    assert.equal(adaErrorWajib({ menu: { home: '' } }), true)
  })
  it('ticking then unticking, or an empty title, is not a change', () => {
    const saved = { tampilan: {}, assets: ASSETS }
    assert.equal(adaPerubahan({ tampilan: { hiddenSections: [], title: '' }, assets: ASSETS }, saved), false)
    assert.equal(adaPerubahan({ tampilan: { hiddenSections: ['tier'] }, assets: ASSETS }, saved), true)
    assert.equal(adaPerubahan({ tampilan: {}, assets: { ...ASSETS, heroBg: 'data:z' } }, saved), true)
  })
})

describe('bacaTampilan (what the landing reads)', () => {
  it('defaults fill in; an emptied required text falls back; unknown sections are ignored', () => {
    const t = bacaTampilan({ hiddenSections: ['klasemen', 'nope'], konten: { tier: { title: '  ' }, hero: { slide1: { headline2: '' } } }, menu: { klasemen: 'Peringkat' } })
    assert.equal(t.konten.tier.title, TAMPILAN_KONTEN_DEFAULT.tier.title)
    assert.equal(t.konten.hero.slide1.headline2, '')
    assert.deepEqual(t.hiddenSections, ['klasemen'])
    assert.equal(t.menu.klasemen, 'Peringkat')
    assert.equal(tampil(t, 'klasemen'), false)
  })
  it('a footer link hides with its section or when unticked; Daftar has no section', () => {
    const t = bacaTampilan({ hiddenSections: ['cek-poin'], footerHiddenLinks: ['tier'] })
    assert.equal(tautanFooterTampil(t, 'masuk'), false)
    assert.equal(tautanFooterTampil(t, 'tier'), false)
    assert.equal(tautanFooterTampil(t, 'daftar'), true)
    assert.equal(tautanFooterTampil(t, 'benefit'), true)
  })
  it('hero background only with a desktop image; phone falls back to desktop', () => {
    assert.equal(latarHero({ heroBg: '', heroBgMobile: 'm' }), null)
    assert.deepEqual(latarHero({ heroBg: 'd', heroBgMobile: '' }), { desktop: 'd', mobile: 'd' })
    assert.deepEqual(latarHero({ heroBg: 'd', heroBgMobile: 'm' }), { desktop: 'd', mobile: 'm' })
  })
})

describe('copyKeTampilan (old prototype config)', () => {
  it('only texts that differ from today’s defaults become overrides; tagline feeds slide 2 and the reward section', () => {
    const t = copyKeTampilan({ hook: 'Sekarang Turun Harga!', hookSub: 'Diskon gede', tagline: 'Hadiah banyak', saleSub: 'Diskon hingga {pct}%', snapDesktop: true })
    assert.deepEqual(t, { konten: { hero: { slide1: { headline2: 'Diskon gede' }, slide2: { headline1: 'Hadiah banyak' } }, reward: { title: 'Hadiah banyak' }, goldenSale: { sub: 'Diskon hingga {diskon}%' } } })
  })
  it('existing Tampilan overrides win over the old copy', () => {
    assert.deepEqual(copyKeTampilan({ tierTitle: 'Lama' }, { konten: { tier: { title: 'Baru' } } }), { konten: { tier: { title: 'Baru' } } })
  })
  it('the prototype defaults are the texts the landing showed before (look unchanged)', () => {
    assert.equal(TAMPILAN_KONTEN_DEFAULT.hero.slide1.headline1, 'Sekarang Turun Harga!')
    assert.equal(TAMPILAN_KONTEN_DEFAULT.goldenSale.marquee, 'Golden Sale · Harga spesial member Resique')
  })
})
