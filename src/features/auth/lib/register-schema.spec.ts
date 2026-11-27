import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { registerSchema, toRegisterForm, type RegisterFormValues } from './register-schema'

const lengkap: RegisterFormValues = {
  laundry: 'Fresh Laundry', pic: 'Maya', phone: '0812 3456 7890', email: 'maya@contoh.id', hasCard: 'tidak', rsl: '',
  provinsiAsal: 'Banten', kotaAsal: 'Kota Tangerang Selatan', kapasitas: '80', merek: 'Rinso', merekLainnya: '',
  belanjaBulanan: 'RP_1_5_JT', sumberInfo: 'SOSMED', consent: true,
}

const galatDi = (v: RegisterFormValues): string[] => {
  const r = registerSchema.safeParse(v)
  return r.success ? [] : r.error.issues.map(i => String(i.path[0]))
}

/** Port of staging register-schema.spec.ts (RGP form revision 26 Nov 2026: sign-ups without a laundry yet). */
describe('registerSchema', () => {
  it('a complete form passes', () => assert.deepEqual(galatDi(lengkap), []))

  it('laundry name may be empty (no laundry yet)', () => {
    assert.deepEqual(galatDi({ ...lengkap, laundry: '' }), [])
    assert.deepEqual(galatDi({ ...lengkap, laundry: '   ' }), [])
  })

  it('a filled laundry name is still at least 2 characters', () => assert.deepEqual(galatDi({ ...lengkap, laundry: 'A' }), ['laundry']))

  it('average monthly spend may be empty', () => assert.deepEqual(galatDi({ ...lengkap, belanjaBulanan: '' }), []))

  it('capacity, brand, province, city and source stay required', () => {
    const galat = galatDi({ ...lengkap, kapasitas: '', merek: '', provinsiAsal: '', kotaAsal: '', sumberInfo: '' })
    for (const f of ['kapasitas', 'merek', 'provinsiAsal', 'kotaAsal', 'sumberInfo']) assert.ok(galat.includes(f), f)
  })

  it('the city must belong to the province; "Lainnya" needs the brand typed', () => {
    assert.deepEqual(galatDi({ ...lengkap, provinsiAsal: 'DKI Jakarta' }), ['kotaAsal'])
    assert.deepEqual(galatDi({ ...lengkap, merek: 'LAINNYA', merekLainnya: ' ' }), ['merekLainnya'])
    assert.deepEqual(galatDi({ ...lengkap, merek: 'LAINNYA', merekLainnya: 'So Klin' }), [])
  })
})

describe('toRegisterForm', () => {
  it('empty laundry and spend: laundry stays empty (the store uses the PIC name), spend is left out', () => {
    const f = toRegisterForm({ ...lengkap, laundry: '  ', belanjaBulanan: '' }, '+6281234567890')
    assert.equal(f.laundry, '')
    assert.equal(f.belanjaBulanan, undefined)
    assert.equal(f.pic, 'Maya')
  })

  it('a complete form maps every field', () => {
    assert.deepEqual(toRegisterForm({ ...lengkap, hasCard: 'ya', rsl: ' rsl40001 ', merek: 'LAINNYA', merekLainnya: ' So Klin ' }, '+6281234567890'), {
      phone: '+6281234567890', laundry: 'Fresh Laundry', pic: 'Maya', email: 'maya@contoh.id', hasCard: true, rsl: 'RSL40001',
      provinsiAsal: 'Banten', kotaAsal: 'Kota Tangerang Selatan', kapasitasKg: 80, merekDeterjen: 'So Klin', belanjaBulanan: 'RP_1_5_JT', sumberInfo: 'SOSMED',
    })
  })
})
