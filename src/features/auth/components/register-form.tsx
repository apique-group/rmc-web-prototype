'use client'

import Link from 'next/link'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/layout/reveal'
import { displayPhone, normalizePhone } from '@/lib/phone'
import { Button } from '@/components/ui/button'
import { Field } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { RadioCard, RadioGroup } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { Separator } from '@/components/ui/separator'
import { REGISTER_DEFAULTS, registerSchema, type RegisterFormValues } from '@/features/auth/lib/register-schema'
import { BELANJA_BULANAN_OPSI, MEREK_DETERJEN, MEREK_LAINNYA, PROVINSI_ASAL, SUMBER_INFO_OPSI, kotaAsalUntuk } from '@/features/auth/lib/profil-daftar'

/* ---------------------------------------------------------------------------
   Registration, PRD Fitur 2. The form never shows a password up front: the matching cascade
   decides. LINKED (path 1/2) gets a temp password by email; PENDING/LEAD (path 3/4) choose one
   in a second step before the account is created. Fields follow staging's RGP form revision (25–26 Nov 2026): laundry
   profile, laundry name optional, no referral code and no nearest-outlet city.
   --------------------------------------------------------------------------- */
export type FormValues = RegisterFormValues

/* ------------------------------ Step 1: form ------------------------------ */
export function RegisterFormStep({ onValid, submitError }: { onValid: (v: FormValues) => void; submitError: string | null }) {
  const { control, register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(registerSchema),
    mode: 'onTouched',
    defaultValues: REGISTER_DEFAULTS,
  })
  const provinsi = watch('provinsiAsal')
  const kotaAsalList = kotaAsalUntuk(provinsi)
  const merek = watch('merek')
  const phoneRaw = watch('phone')
  const hasCard = watch('hasCard')
  const phonePreview = normalizePhone(phoneRaw)
  const dup = !!submitError && /terdaftar/i.test(submitError)

  return (
    <div>
      <Reveal>
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="u-slide arrow-nudge inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-semibold text-ink-3 transition-colors hover:text-navy-700 [--u-bottom:8px]"><ArrowLeft className="h-4 w-4" strokeWidth={1.6} /> Beranda</Link>
          <Link href="/login" className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-3 text-[13px] font-semibold text-navy-700 transition-colors hover:bg-navy-50">Sudah punya akun? Masuk</Link>
        </div>
        <p className="t-eyebrow mt-4">Resique Member Card</p>
        <h1 className="t-h1 mt-2 text-ink">Daftar RMC</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-3 sm:text-base sm:leading-6">Isi data laundry-mu. Kalau nomor HP sudah ada di data Resique, poin RMC langsung tersambung.</p>
      </Reveal>

      <Reveal delay={80}>
        <form onSubmit={handleSubmit(onValid)} noValidate className="mt-8 stack-y-6">
          <Field label="Sudah punya Resique Member Card" required error={errors.hasCard?.message}>
            <Controller name="hasCard" control={control} render={({ field }) => (
              <RadioGroup value={field.value} onValueChange={field.onChange} className="grid-cols-2" aria-invalid={!!errors.hasCard}>
                <RadioCard id="rc-card-ya" value="ya" title="Ya" />
                <RadioCard id="rc-card-tidak" value="tidak" title="Tidak" />
              </RadioGroup>
            )} />
          </Field>

          <Separator />

          <Field label="Nama laundry" htmlFor="laundry" error={errors.laundry?.message} hint="Jika belum memiliki laundry, silakan dikosongkan.">
            <Input id="laundry" placeholder="Fresh Laundry Kemang" autoComplete="organization" aria-invalid={!!errors.laundry} {...register('laundry')} />
          </Field>

          <Field label="Nama PIC" required htmlFor="pic" error={errors.pic?.message} hint="Nama pemilik atau PIC yang tercatat di Resique">
            <Input id="pic" placeholder="Maya Anggraini" autoComplete="name" aria-invalid={!!errors.pic} {...register('pic')} />
          </Field>

          <Field label="No. HP (WhatsApp)" required htmlFor="phone" error={errors.phone?.message} hint={phonePreview ? `Disimpan sebagai ${phonePreview} · ${displayPhone(phonePreview)}` : 'Nomor ini dipakai untuk masuk'}>
            <Input id="phone" type="tel" spellCheck={false} inputMode="tel" placeholder="0812 3456 7890" autoComplete="tel" aria-invalid={!!errors.phone} {...register('phone')} />
          </Field>

          <Field label="Email" required htmlFor="email" error={errors.email?.message} hint="Kata sandi sementara dikirim ke sini kalau data cocok">
            <Input id="email" type="email" spellCheck={false} inputMode="email" placeholder="nama@laundry.id" autoComplete="email" aria-invalid={!!errors.email} {...register('email')} />
          </Field>

          <Field label="Provinsi asal" required htmlFor="provinsiAsal" error={errors.provinsiAsal?.message}>
            <Controller name="provinsiAsal" control={control} render={({ field }) => (
              <Select value={field.value || undefined} onValueChange={v => { field.onChange(v); if (!kotaAsalUntuk(v).includes(watch('kotaAsal'))) setValue('kotaAsal', '') }}>
                <SelectTrigger id="provinsiAsal" aria-invalid={!!errors.provinsiAsal} className={cn(errors.provinsiAsal && 'border-danger')}><SelectValue placeholder="Pilih provinsi" /></SelectTrigger>
                <SelectContent>{PROVINSI_ASAL.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
              </Select>
            )} />
          </Field>
          <Field label="Kota/kabupaten asal" required htmlFor="kotaAsal" error={errors.kotaAsal?.message}>
            <Controller name="kotaAsal" control={control} render={({ field }) => (
              <Select value={field.value || undefined} onValueChange={v => { field.onChange(v) }}>
                <SelectTrigger id="kotaAsal" aria-invalid={!!errors.kotaAsal} className={cn(errors.kotaAsal && 'border-danger')}><SelectValue placeholder={kotaAsalList.length === 0 ? 'Pilih provinsi dulu' : 'Pilih kota/kabupaten'} /></SelectTrigger>
                <SelectContent>{kotaAsalList.map(k => <SelectItem key={k} value={k}>{k}</SelectItem>)}</SelectContent>
              </Select>
            )} />
          </Field>
          <Field label="Kapasitas laundry" required htmlFor="kapasitas" error={errors.kapasitas?.message} hint="Isi angka saja, dalam kilogram. Apabila belum memiliki laundry, boleh diisi target jika punya laundry.">
            <div className="relative">
              <Input id="kapasitas" inputMode="numeric" placeholder="50" aria-invalid={!!errors.kapasitas} className="pr-12" {...register('kapasitas')} />
              <span className="pointer-events-none absolute inset-y-0 right-4 grid place-items-center text-[14px] font-semibold text-ink-3">kg</span>
            </div>
          </Field>
          <Field label="Merek deterjen yang digunakan" required htmlFor="merek" error={errors.merek?.message || errors.merekLainnya?.message} hint="Jika belum memiliki laundry, bisa diisi bebas.">
            <div className="stack-y-2">
              <Controller name="merek" control={control} render={({ field }) => (
                <Select value={field.value || undefined} onValueChange={field.onChange}>
                  <SelectTrigger id="merek" aria-invalid={!!errors.merek} className={cn(errors.merek && 'border-danger')}><SelectValue placeholder="Pilih merek" /></SelectTrigger>
                  <SelectContent>
                    {MEREK_DETERJEN.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                    <SelectItem value={MEREK_LAINNYA}>Lainnya (isi sendiri)</SelectItem>
                  </SelectContent>
                </Select>
              )} />
              {merek === MEREK_LAINNYA && <Input id="merekLainnya" placeholder="Tulis merek deterjen" aria-label="Merek deterjen lainnya" aria-invalid={!!errors.merekLainnya} maxLength={60} {...register('merekLainnya')} />}
            </div>
          </Field>
          <Field label="Rata-rata belanja per bulan" htmlFor="belanjaBulanan" error={errors.belanjaBulanan?.message} hint="Jika belum memiliki laundry, bisa dikosongkan.">
            <Controller name="belanjaBulanan" control={control} render={({ field }) => (
              <Select value={field.value || undefined} onValueChange={v => { field.onChange(v) }}>
                <SelectTrigger id="belanjaBulanan" aria-invalid={!!errors.belanjaBulanan} className={cn(errors.belanjaBulanan && 'border-danger')}><SelectValue placeholder="Pilih kisaran" /></SelectTrigger>
                <SelectContent>{BELANJA_BULANAN_OPSI.map(o => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}</SelectContent>
              </Select>
            )} />
          </Field>
          <Field label="Tahu program ini dari mana?" required htmlFor="sumberInfo" error={errors.sumberInfo?.message}>
            <Controller name="sumberInfo" control={control} render={({ field }) => (
              <Select value={field.value || undefined} onValueChange={v => { field.onChange(v) }}>
                <SelectTrigger id="sumberInfo" aria-invalid={!!errors.sumberInfo} className={cn(errors.sumberInfo && 'border-danger')}><SelectValue placeholder="Pilih sumber informasi" /></SelectTrigger>
                <SelectContent>{SUMBER_INFO_OPSI.map(o => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}</SelectContent>
              </Select>
            )} />
          </Field>

          {hasCard === 'ya' && (
            <Field label="Nomor Member Card" htmlFor="rsl" error={errors.rsl?.message} hint="Opsional. Ada di kartu, contoh RSL40001. Dipakai kalau nomor HP-mu belum ada di data Resique.">
              <Input id="rsl" placeholder="RSL40001" className="t-code uppercase tracking-wider" autoCapitalize="characters" {...register('rsl')} />
            </Field>
          )}

          <div className="stack-y-1.5">
            <Controller name="consent" control={control} render={({ field }) => (
              <label htmlFor="consent" className={cn('flex min-h-[44px] cursor-pointer items-start gap-3 rounded-xl border bg-white p-4 transition-colors has-data-checked:border-navy has-data-checked:bg-navy-50/60 hover:border-ink-4', errors.consent ? 'border-danger' : 'border-line')}>
                <Checkbox id="consent" checked={field.value} onCheckedChange={v => field.onChange(v === true)} aria-invalid={!!errors.consent} className="mt-0.5" />
                <span className="text-[14px] leading-relaxed text-ink-2">Saya setuju dihubungi via WhatsApp dan menyetujui syarat program Resique Year End Sale<span className="ml-0.5 text-danger" aria-hidden>*</span></span>
              </label>
            )} />
            {errors.consent && <p className="text-[12px] text-danger" role="alert">{errors.consent.message}</p>}
          </div>

          {submitError && (
            <div role="alert" className="rounded-xl border border-danger-100 bg-danger-50 px-4 py-3 text-[13px] text-danger">
              {submitError}{dup && <> · <Link href={`/login?phone=${encodeURIComponent(phonePreview || phoneRaw)}`} className="font-bold underline underline-offset-2">Masuk di sini</Link></>}
            </div>
          )}

          <Button type="submit" size="xl" className="w-full" disabled={isSubmitting}>
            Daftar sekarang
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Button>
          <p className="text-center text-[12px] text-ink-4">Kata sandi menyusul setelah data dicocokkan: via email, atau dibuat di langkah 2.</p>
        </form>
      </Reveal>
    </div>
  )
}
