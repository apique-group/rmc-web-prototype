import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { LATAR_HERO, periksaUkuranLatar } from './latar-hero'

/** Port of staging latar-hero.spec.ts. Banner sizes measured on staging: desktop 1160×574, phone ±350×657. */
describe('LATAR_HERO', () => {
  it('recommended = 2× the biggest banner: desktop 2400×1200 (2:1), phone 1080×1920 (9:16); 2 MB', () => {
    assert.deepEqual(LATAR_HERO.desktop.saran, { w: 2400, h: 1200 })
    assert.deepEqual(LATAR_HERO.mobile.saran, { w: 1080, h: 1920 })
    assert.equal(LATAR_HERO.maksByte, 2 * 1024 * 1024)
  })
})

describe('periksaUkuranLatar', () => {
  it('good sizes pass without a note', () => {
    for (const [jenis, w, h] of [['desktop', 2400, 1200], ['desktop', 1600, 800], ['desktop', 3000, 1500], ['mobile', 1080, 1920], ['mobile', 720, 1280]] as const) {
      assert.deepEqual(periksaUkuranLatar(jenis, w, h), {}, `${jenis} ${w}×${h}`)
    }
  })
  it('too small → error naming the minimum and recommended size', () => {
    assert.match(periksaUkuranLatar('desktop', 1200, 600).galat!, /1200×600.*minimal 1600×800.*2400×1200/)
    assert.match(periksaUkuranLatar('mobile', 600, 1000).galat!, /minimal 720×1280.*1080×1920/)
  })
  it('big enough but ratio off by >15% → warning about cropping, not an error', () => {
    const r = periksaUkuranLatar('desktop', 2400, 1800)
    assert.equal(r.galat, undefined)
    assert.match(r.peringatan!, /2400×1800.*2:1.*terpotong/)
    assert.match(periksaUkuranLatar('mobile', 1440, 1920).peringatan!, /9:16/)
  })
  it('ratio off by ≤15% counts as a fit', () => assert.deepEqual(periksaUkuranLatar('desktop', 2400, 1300), {}))
})
