import { Suspense } from 'react'
import { LandingView } from '@/features/landing'

export default function Page() {
  // The screen-tall fallback keeps the footer below the screen until the page draws (else it jumps down: CLS).
  return <Suspense fallback={<div className="min-h-dvh" />}><LandingView /></Suspense>
}
