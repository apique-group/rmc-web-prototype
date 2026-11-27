'use client'

import { useCountUp } from '@/features/landing/hooks/use-count-up'
import { useInView } from '@/hooks/use-in-view'
import { rupiah } from '@/lib/format'
import { cn } from '@/lib/utils'

/* a rupiah figure that counts up once in view (podium spend) */
export function CountRupiah({ value, className }: { value: number; className?: string }) {
  const { ref, inView } = useInView<HTMLParagraphElement>()
  const v = useCountUp(value, inView, 1100)
  // The final amount sits invisibly under the counting one, so the figure has its final width from the start; a
  // widening "Rp0 → Rp12.345.000" made the name beside it wrap and pushed the page below down (CLS while scrolling).
  return (
    <p ref={ref} className={cn('t-fig grid', className)} data-spend={value}>
      <span aria-hidden className="invisible col-start-1 row-start-1">{rupiah(value)}</span>
      <span className="col-start-1 row-start-1">{rupiah(v)}</span>
    </p>
  )
}
