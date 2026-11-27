/* ---------------------------------------------------------------------------
   Domain types, mirrors PRD §5C (Skema Field per Entitas).
   --------------------------------------------------------------------------- */

export type Kota = 'Jakarta' | 'Palembang' | 'Jambi' | 'Bandung' | 'Palu' | 'Pontianak'
export const KOTA_LIST: Kota[] = ['Jakarta', 'Palembang', 'Jambi', 'Bandung', 'Palu', 'Pontianak']
/** RSL digit after the prefix: 0 = Mitra Apique Management, 1..6 = home outlet. */
export const KOTA_DIGIT: Record<Kota, number> = { Jakarta: 1, Palembang: 2, Jambi: 3, Bandung: 4, Palu: 5, Pontianak: 6 }

export interface Tier {
  key: string
  name: string
  /** swatch: badge fill, accent bar */
  sw: string
  /** text-safe colour on white for the tier's figure (≥ 3:1 at 36px bold); falls back to sw */
  fg?: string
  /** 6-month spend band (Rp), min inclusive; max null = no ceiling */
  min: number
  max: number | null
  perMonth: string
  discount: number
  freeDelivMin: number | null
  consult: number
  benefitCopy: string
}

/* figure/figureNote = the big number that leads the card (e.g. "0–5%" / "diskon belanja"); admin-defined */
export interface Benefit { id: string; icon: string; title: string; desc: string; figure?: string; figureNote?: string }
export interface HeroPrize { id: string; image: string; label: string }

export interface GoldenSaleItem {
  id: string
  code: string
  name: string
  cat: string
  unit: string
  realPrice: number
  promoPrice: number
  image: string
  /** null = unlimited (admin leaves Kuota blank); a number is the live counter that order creation consumes (R.051, staging model) */
  quota: number | null
  /** 0 = unlimited */
  maxPerCustomer: number
  active: boolean
}

/** R.051 — a Golden Sale package: a bundle of Golden Sale ITEMS (contents with qty) sold at one price. No stock of its own:
    how many sets are left is derived from the contents (min over items of floor(item remaining ÷ qty)). Own maxPerCustomer;
    its contents never count toward the per-item caps. Mirrors GET /member/packages on staging. */
export interface GoldenSalePackage {
  id: string
  code: string
  name: string
  desc?: string
  image: string
  realPrice: number
  promoPrice: number
  /** 0 = unlimited */
  maxPerCustomer: number
  active: boolean
  items: { itemId: string; qty: number }[]
}

/** type = admin-defined label from Config.prizeTypes (🟣). */
export interface Prize { id: string; name: string; type: string; image: string; pointCost: number; stock: number; active: boolean; desc?: string }

/* Landing page "Tampilan" (staging apique-web-crm types/shared.ts TampilanConfig, 25 Nov 2026). Only text the
   admin CHANGED is stored; a missing field = the default in lib/tampilan-konten.ts. */
export interface HeroSlide {
  headline1?: string
  headline2?: string
  subheadline?: string
  tombol1?: string
  tombol2?: string
}

export interface TampilanKonten {
  hero?: { slide1?: HeroSlide; slide2?: HeroSlide; slide3?: HeroSlide }
  reward?: { title?: string; sub?: string }
  benefit?: { title?: string; sub?: string; cardName?: string; cardIdLabel?: string; cardNumber?: string; tagline1?: string; tagline2?: string }
  tier?: { title?: string; sub?: string }
  cekPoin?: { title?: string; sub?: string; ctaDaftar?: string; ctaMasuk?: string }
  /** sub, paketTitle and itemTitle are prototype-only (staging fills them automatically) */
  goldenSale?: { marquee?: string; badge?: string; title?: string; sub?: string; paketTitle?: string; itemTitle?: string }
  klasemen?: { title?: string; sub?: string }
  footer?: { tagline?: string }
}

export interface TampilanMenu { home?: string; benefit?: string; goldenSale?: string; klasemen?: string }

export interface TampilanConfig {
  /** empty = tab title "Resique Member Card", no text next to the logo */
  title?: string
  hiddenSections?: string[]
  menu?: TampilanMenu
  konten?: TampilanKonten
  footerHiddenLinks?: string[]
}

export interface Config {
  /** landing page texts, menu, hidden sections and footer links (staging "Tampilan") */
  tampilan: TampilanConfig
  /** logo = colour lockup on light surfaces, logoWhite = all-white lockup on navy (footer), mark = the cart alone (small
   *  slots); cardImage / heroBg / heroBgMobile are optional uploads from the Tampilan editor ('' = built-in look) */
  assets: { heroPrizes: HeroPrize[]; logo: string; logoWhite: string; mark: string; qrisImage: string; cardImage: string; heroBg: string; heroBgMobile: string }
  benefits: Benefit[]
  tiers: Tier[]
  mitraFloorDiscount: number
  rules: { earnPerRp: number; poinToRp: number; minRedeem: number; expiry: string }
  /** R.054 — ISO datetimes with offset (staging GET /member/config campaign), e.g. 2026-09-01T00:00:00+07:00 */
  campaign: { start: string; end: string; label: string }
  items: GoldenSaleItem[]
  /** R.051 — bundles of items, shown under "Diskon Paket" above the items */
  packages: GoldenSalePackage[]
  prizes: Prize[]
  /** admin-defined prize categories, e.g. Voucher · Produk Resique · Elektronik · Layanan */
  prizeTypes: string[]
  payment: {
    qrisMerchant: string
    qrisNmid: string
    qrTimeoutSec: number
    uploadDelaySec: number
    vaEnabled: boolean
    ewalletEnabled: boolean
    ewallets: string[]
    vaBanks: string[]
  }
  klasemen: { topN: number; showPic: boolean }
  outlets: Kota[]
  matching: { fuzzyThreshold: number }
  password: { minLength: number }
}

/** Staging link states: LINKED (matched / invited), PENDING (sales verifies a look-alike), NEW_CUSTOMER (no match → a new CRM customer is created),
    LEAD (legacy: claim rejected → lead), UNLINKED (staff detached the account later). */
export type LinkStatus = 'LINKED' | 'PENDING' | 'NEW_CUSTOMER' | 'LEAD' | 'UNLINKED'
/** 0 = invite link (no cascade), 1..4 = the registration cascade paths */
export type MatchPath = 0 | 1 | 2 | 3 | 4

export interface Account {
  id: string
  phone: string
  email: string
  laundry: string
  pic: string
  /** optional since 4 Sep 2026 (Lurd), helps route the lead to the nearest outlet */
  kota?: Kota
  isMitra: boolean
  hasCard: boolean
  rsl?: string
  referral?: string
  /** registered without a laundry yet (26 Nov 2026); `laundry` holds the PIC's name */
  belumPunyaLaundry?: boolean
  /** laundry profile from the sign-up form (staging, 25 Nov 2026) */
  provinsiAsal?: string
  kotaAsal?: string
  kapasitasKg?: number
  merekDeterjen?: string
  belanjaBulanan?: string
  sumberInfo?: string
  consentAt: string
  /** prototype: plain sha-ish hash, never real security */
  passwordHash: string
  mustChangePassword: boolean
  link: LinkStatus
  crmCustomerId?: string
  matchPath: MatchPath
  matchScore?: number
  createdAt: string
  /** login lockout (staging: 5 wrong passwords → 15 minutes) */
  failedLoginCount?: number
  lockedUntil?: string
}

/** R.052 — registration invite generated by sales for an RMC customer without an account (staging RmcInvite). */
export interface Invite { id: string; token: string; customerId: string; createdAt: string; expiresAt: string; usedAt?: string; revokedAt?: string; createdBy?: string }

export interface CrmCustomer {
  id: string
  rsl?: string
  outlet: string
  pic: string
  hp?: string
  email?: string
  kota: Kota
  mitra: boolean
  member: boolean
  /** seeded 6-month spend so tiers look realistic before Golden Sale orders exist */
  priorSpend6: number
  priorPointsEarned: number
  /** seeded monthly spend (yyyy-mm → Rp) for the progression chart */
  monthly: Record<string, number>
}

export interface Lead {
  id: string
  outlet: string
  pic: string
  hp: string
  email: string
  kota?: Kota
  source: 'Golden Privilege Web'
  referral?: string
  createdAt: string
  accountId: string
}

export interface Claim {
  id: string
  accountId: string
  candidateCustomerId: string
  score: number
  status: 'open' | 'approved' | 'rejected'
  createdAt: string
  decidedAt?: string
}

export interface AuditRow { id: string; t: string; event: string; meta: string }

/** Staging POST /member/redemptions → { code RDM-XXXXXXXX, prizeId, prizeName, pointsCost, pointsBalance, status }. */
export interface Redemption { id: string; code?: string; accountId: string; prizeId: string; prizeName: string; points: number; balanceAfter?: number; at: string }

/** Staging PointsLedger row types (GET /member/profile/ledger). */
export type LedgerType = 'earn' | 'redeem' | 'expire' | 'bonus' | 'adjust'
export const LEDGER_LABEL: Record<LedgerType, string> = { earn: 'Poin masuk', redeem: 'Ditukar hadiah', expire: 'Poin hangus', bonus: 'Bonus poin', adjust: 'Penyesuaian' }
export interface LedgerEntry { id: string; type: LedgerType; points: number; balanceAfter: number; at: string; note: string; refType: string | null }

/** Staging GoldenSaleOrder.status codes; the Indonesian labels are display-only (STATUS_LABEL). */
export type OrderStatus = 'AWAITING_PAYMENT' | 'PROOF_UPLOADED' | 'PAID' | 'REJECTED' | 'EXPIRED' | 'CANCELLED'
export const ORDER_STATUSES: OrderStatus[] = ['AWAITING_PAYMENT', 'PROOF_UPLOADED', 'PAID', 'REJECTED', 'EXPIRED', 'CANCELLED']
export const STATUS_LABEL: Record<OrderStatus, string> = { AWAITING_PAYMENT: 'Menunggu Pembayaran', PROOF_UPLOADED: 'Bukti Diunggah', PAID: 'Lunas', REJECTED: 'Ditolak', EXPIRED: 'Kedaluwarsa', CANCELLED: 'Dibatalkan' }
export const statusFromLabel = (v: string): OrderStatus | undefined => (ORDER_STATUSES as string[]).includes(v) ? (v as OrderStatus) : (Object.keys(STATUS_LABEL) as OrderStatus[]).find(k => STATUS_LABEL[k].toLowerCase() === v.trim().toLowerCase())
/** Staging GsFulfilMode; labels Ambil / Kirim are display-only. */
export type FulfilMode = 'PICKUP' | 'DELIVERY'

/** An order line is either an item (itemId) or a package (packageId) — never both (staging POST /member/orders lines[]). */
export interface OrderLine { itemId?: string; packageId?: string; code: string; name: string; qty: number; promoPrice: number; realPrice: number }

export interface Order {
  id: string
  createdAt: string
  expiresAt: string
  status: OrderStatus
  buyer: { name: string; laundry: string; phone: string; email?: string; /** guest identity match answer (staging matchDecision) */ matchDecision?: { customerId: string; confirmed: boolean } }
  accountId?: string
  crmCustomerId?: string
  fulfil: { mode: FulfilMode; outlet?: Kota; address?: string }
  payment: { method: 'QRIS' | 'VA' | 'EWALLET'; proofName?: string; proofDataUrl?: string; proofType?: string; uploadedAt?: string; /** proof arrived after expiresAt (staging allows it; staff verifies manually) */ proofLate?: boolean }
  /** admin cancel (staging CANCELLED) */
  cancelReason?: string
  lines: OrderLine[]
  total: number
  savings: number
  verifiedAt?: string
  rejectReason?: string
  note?: string
  /** Stamped when the buyer ticked "bersedia dihubungi" at checkout. Mirrors Account.consentAt. */
  consentAt?: string
}

export interface InboxMail { id: string; to: string; subject: string; body: string; at: string; read: boolean }
