import { Suspense } from 'react'
import { CheckoutView } from '@/features/checkout'

export default function Page() {
  // The screen-tall fallback keeps the footer below the screen until the page draws (else it jumps down: CLS).
  return <Suspense fallback={<div className="min-h-dvh" />}><CheckoutView /></Suspense>
}
