import { z } from 'zod'
import { normalizePhone } from '@/lib/phone'
import { MEREK_LAINNYA, kapasitasKg, kotaAsalUntuk, merekTerpilih } from './profil-daftar'
import type { RegisterForm } from '@/lib/api/mock/accounts'

const YA_TIDAK = ['ya', 'tidak'] as const

/** RGP sign-up form (`/register`), same rules as staging register-schema.ts (26 Nov 2026). Kept apart from the component
 *  so the rules can be tested. */
export const registerSchema = z
  .object({
    hasCard: z.enum(YA_TIDAK, { required_error: 'Pilih salah satu' }),
    // May be empty since 26 Nov 2026 (no laundry yet): the account then uses the PIC's name. When filled, ≥ 2 characters.
    laundry: z.string().trim().refine(v => v === '' || v.length >= 2, { message: 'Nama laundry minimal 2 karakter' }),
    pic: z.string().trim().min(2, 'Nama PIC wajib diisi'),
    phone: z.string().refine(v => normalizePhone(v) !== null, 'Nomor HP tidak valid. Contoh: 0812 3456 7890'),
    email: z.string().trim().email('Format email tidak valid'),
    rsl: z.string().optional(),
    // Laundry profile (25 Nov 2026). Strings with "" defaults so the Selects and Inputs are controlled from the first render.
    provinsiAsal: z.string().min(1, 'Pilih provinsi asal'),
    kotaAsal: z.string().min(1, 'Pilih kota asal'),
    kapasitas: z.string().refine(v => kapasitasKg(v) !== null, { message: 'Isi angka bulat dalam kg, contoh 50' }),
    merek: z.string().min(1, 'Pilih merek deterjen'),
    merekLainnya: z.string().optional(),
    // May be empty since 26 Nov 2026 (no laundry yet).
    belanjaBulanan: z.string(),
    sumberInfo: z.string().min(1, 'Pilih sumber informasi'),
    consent: z.boolean().refine(v => v, 'Centang persetujuan dulu'),
  })
  .superRefine((v, ctx) => {
    if (v.kotaAsal && !kotaAsalUntuk(v.provinsiAsal).includes(v.kotaAsal)) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['kotaAsal'], message: 'Pilih kota asal' })
    }
    if (v.merek === MEREK_LAINNYA) {
      const isian = v.merekLainnya?.trim() ?? ''
      if (!isian) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['merekLainnya'], message: 'Tulis merek deterjen yang dipakai' })
      else if (isian.length > 60) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['merekLainnya'], message: 'Maksimal 60 karakter' })
    }
  })

export type RegisterFormValues = z.infer<typeof registerSchema>

export const REGISTER_DEFAULTS: Partial<RegisterFormValues> = {
  laundry: '', pic: '', phone: '', email: '', rsl: '', provinsiAsal: '', kotaAsal: '', kapasitas: '', merek: '', merekLainnya: '', belanjaBulanan: '', sumberInfo: '', consent: false,
}

/** Form values → register body (staging toRegisterInput). Empty optional fields are left out. */
export function toRegisterForm(v: RegisterFormValues, phone: string): RegisterForm {
  return {
    phone,
    laundry: v.laundry.trim(),
    pic: v.pic,
    email: v.email,
    hasCard: v.hasCard === 'ya',
    rsl: v.hasCard === 'ya' && v.rsl?.trim() ? v.rsl.trim().toUpperCase() : undefined,
    provinsiAsal: v.provinsiAsal,
    kotaAsal: v.kotaAsal,
    kapasitasKg: kapasitasKg(v.kapasitas) ?? undefined,
    merekDeterjen: merekTerpilih(v.merek, v.merekLainnya),
    belanjaBulanan: v.belanjaBulanan || undefined,
    sumberInfo: v.sumberInfo,
  }
}
