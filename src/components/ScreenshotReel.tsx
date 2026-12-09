import { useEffect, useLayoutEffect, useRef, useSyncExternalStore } from 'react'
import { CaretLeft, CaretRight, X } from '@/components/slab'
import type { ProjectScreenshot } from '@/data/case-studies'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { A11Y_EVENT, motionReduced } from '@/lib/a11y'

type Props = {
  screenshots: readonly ProjectScreenshot[]
  startIndex?: number
  suspended?: boolean
  horizontalPreview?: boolean
  onClose?: () => void
}

function subscribeMotion(listener: () => void) {
  window.addEventListener(A11Y_EVENT, listener)
  return () => window.removeEventListener(A11Y_EVENT, listener)
}

export default function ScreenshotReel({ screenshots, startIndex = 0, suspended, horizontalPreview = false, onClose }: Props) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const player = useRef<Animation | null>(null)
  const navigate = useRef<(target: 'next' | 'previous' | 'first' | 'last') => void>(() => {})
  const systemReduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const siteReduced = useSyncExternalStore(subscribeMotion, motionReduced, () => false)
  const reduced = systemReduced || siteReduced
  const count = screenshots.length
  const viewer = Boolean(onClose)

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    const group = track?.firstElementChild as HTMLElement | null
    if (!viewport || !track || !group) return

    // Identical groups carry the next screenshots into view across the seam.
    const duration = count === 1 ? 7000 : count * (viewer ? 7000 : 4500)
    const axis = viewer || horizontalPreview ? 'X' : 'Y'
    const transforms = count === 1
      ? [`translate${axis}(-2%) scale(${viewer ? 0.96 : 1.05})`, `translate${axis}(2%) scale(${viewer ? 0.96 : 1.05})`]
      : ['none', `translate${axis}(calc(-100% / 3))`]
    const animation = track.animate(
      transforms.map(transform => ({ transform })),
      { duration, iterations: Infinity, direction: count === 1 ? 'alternate' : 'normal', easing: count === 1 ? 'ease-in-out' : 'linear' },
    )
    animation.pause()
    player.current = animation

    function center(index: number) {
      if (!viewer || count < 2 || !group || !viewport || !group.offsetWidth) return
      const image = group.children[index] as HTMLElement
      const offset = image.offsetLeft + image.offsetWidth / 2 - viewport.clientWidth / 2
      const phase = ((offset / group.offsetWidth) % 1 + 1) % 1
      animation.currentTime = phase * duration
    }
    // A dialog acquires its dimensions when its parent calls showModal().
    let aligned = false
    const alignOnOpen = () => {
      if (aligned || !viewport.clientWidth) return
      center(startIndex)
      aligned = true
    }
    alignOnOpen()
    const observer = new ResizeObserver(alignOnOpen)
    observer.observe(viewport)

    navigate.current = target => {
      if (count < 2) return
      const frame = viewport.getBoundingClientRect()
      const middle = frame.left + frame.width / 2
      let nearest = 0
      let distance = Infinity
      for (const image of track.querySelectorAll<HTMLImageElement>('img')) {
        const box = image.getBoundingClientRect()
        const delta = Math.abs(box.left + box.width / 2 - middle)
        if (delta < distance) {
          nearest = Number(image.dataset.shotIndex)
          distance = delta
        }
      }
      if (target === 'first') center(0)
      else if (target === 'last') center(count - 1)
      else center((nearest + (target === 'next' ? 1 : -1) + count) % count)
    }

    const dialog = viewport.closest('dialog')
    const onKey = (event: KeyboardEvent) => {
      const keys = { ArrowLeft: 'previous', ArrowRight: 'next', Home: 'first', End: 'last' } as const
      if (!(event.key in keys)) return
      event.preventDefault()
      navigate.current(keys[event.key as keyof typeof keys])
    }
    dialog?.addEventListener('keydown', onKey)
    return () => {
      dialog?.removeEventListener('keydown', onKey)
      observer.disconnect()
      animation.cancel()
      player.current = null
    }
  }, [count, startIndex, viewer, horizontalPreview])

  useEffect(() => {
    const update = () => {
      if (reduced || suspended || document.hidden) player.current?.pause()
      else player.current?.play()
    }
    update()
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [reduced, suspended, count, startIndex, viewer, horizontalPreview])

  return (
    <div className={viewer ? 'screenshot-reel screenshot-reel--viewer' : 'screenshot-reel'}
      data-single={count === 1 || undefined} data-horizontal-preview={horizontalPreview || undefined}>
      <div ref={viewportRef} className="screenshot-reel__viewport">
        <div ref={trackRef} className="screenshot-reel__track">
          {(count === 1 ? [0] : [0, 1, 2]).map(copy => (
            <div className="screenshot-reel__group" key={copy} aria-hidden={!viewer || copy !== 0 || undefined}>
              {screenshots.map(({ src, alt, width, height }, index) => (
                <img key={src} data-shot-index={index} src={src} alt={alt} width={width} height={height} draggable={false} />
              ))}
            </div>
          ))}
        </div>
      </div>
      {viewer && count > 1 && (
        <div className="screenshot-reel__controls">
          <button type="button" aria-label="Previous screenshot" onClick={() => navigate.current('previous')}><CaretLeft /></button>
          <button type="button" aria-label="Next screenshot" onClick={() => navigate.current('next')}><CaretRight /></button>
        </div>
      )}
      {onClose && <button className="screenshot-reel__close" type="button" aria-label="Close screenshots" onClick={onClose}><X /></button>}
    </div>
  )
}
