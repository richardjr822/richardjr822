import { useEffect, useRef } from 'react'
import { getPerfTier } from '@/lib/perf'

export default function ServicesProcessScene() {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let disposed = false
    let cleanUpScene: (() => void) | undefined
    const visibility = new ResizeObserver(() => {
      if (!host.clientWidth || !host.clientHeight || getPerfTier() === 'low') return
      visibility.disconnect()

      void import('./servicesProcessArt').then(({ mountServicesProcessArt }) => {
        if (!disposed) cleanUpScene = mountServicesProcessArt(host)
      }).catch(() => {
        // The stage icons already cover unsupported graphics and failed loads.
      })
    })
    visibility.observe(host)

    return () => {
      disposed = true
      visibility.disconnect()
      cleanUpScene?.()
    }
  }, [])

  return <div ref={hostRef} className="sgrid__scene" aria-hidden="true" />
}
