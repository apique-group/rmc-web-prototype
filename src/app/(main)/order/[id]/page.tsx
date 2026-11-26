import { Suspense } from 'react'
import { OrderStatusView } from '@/features/order'

export default function Page() {
  // The screen-tall fallback keeps the footer below the screen until the page draws (else it jumps down: CLS).
  return <Suspense fallback={<div className="min-h-dvh" />}><OrderStatusView /></Suspense>
}
