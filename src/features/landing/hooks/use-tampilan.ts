'use client'

import * as React from 'react'
import { bacaTampilan } from '@/lib/tampilan-konten'
import { useAppConfig } from './use-config'

/** Landing texts, menu labels, hidden sections and footer links from the config's `tampilan` (staging lib/tampilan.ts),
 *  with the defaults filled in. */
export function useTampilan() {
  const { tampilan } = useAppConfig()
  return React.useMemo(() => bacaTampilan(tampilan), [tampilan])
}
