import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowRight, Check } from '@/components/slab'
import { profile } from '@/data/profile'
import { A11Y_EVENT, motionReduced } from '@/lib/a11y'
import { PHONE_QUERY } from '@/hooks/useMediaQuery'

const STEPS = [
  { label: 'Plan', art: 'plan', time: 0.2 },
  { label: 'Design', art: 'design', time: 0.58 },
  { label: 'Build', art: 'build', time: 0.96 },
  { label: 'Launch', art: 'launch', time: 1.4 },
] as const

const WORDS = profile.role.split(' ')

function releasePage() {
  document.documentElement.classList.remove('is-intro', 'is-intro-landing')
}

export default function IntroOverlay() {
  const { pathname } = useLocation()
  const [show, setShow] = useState(() =>
    pathname === '/' &&
    !window.matchMedia(PHONE_QUERY).matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
    !motionReduced(),
  )
  const overlayRef = useRef<HTMLDivElement>(null)

  const finish = useCallback(() => {
    const moveFocus = overlayRef.current?.contains(document.activeElement)
    releasePage()
    setShow(false)
    if (moveFocus) document.querySelector<HTMLElement>('.shell__panel')?.focus({ preventScroll: true })
  }, [])

  useLayoutEffect(() => {
    const overlay = overlayRef.current
    if (!show || !overlay) return
    if (pathname !== '/') {
      finish()
      return
    }

    const title = overlay.querySelector<HTMLElement>('.boot__title')
    const target = document.querySelector<HTMLElement>('.home__line')
    const signal = overlay.querySelector<HTMLElement>('.boot__signal')
    const progress = overlay.querySelector<HTMLElement>('.boot__progress')
    if (!title || !target || !signal || !progress) {
      finish()
      return
    }

    const root = document.documentElement
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let cancelled = false
    let stop = () => {}
    root.classList.add('is-intro')
    const timeout = window.setTimeout(finish, 3500)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') finish()
    }
    const onPreference = () => {
      if (preference.matches || motionReduced()) finish()
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', finish)
    window.addEventListener(A11Y_EVENT, onPreference)
    preference.addEventListener('change', onPreference)

    // Collect the landing geometry after Geist loads so the headline can swap
    // with the real one on the same frame.
    void Promise.all([import('gsap'), document.fonts.ready]).then(([{ gsap }]) => {
      if (cancelled) return

      const source = title.getBoundingClientRect()
      const work = overlay.querySelector('.boot__workflow')
      const rail = signal.parentElement
      if (!rail || !work) {
        finish()
        return
      }

      const flight = 1.79
      const timeline = gsap.timeline({ onComplete: finish, defaults: { ease: 'power3.out' } })
      stop = () => timeline.kill()
      gsap.set(progress, { scaleX: 0, transformOrigin: 'left center' })

      const words = title.querySelectorAll('.boot__word-in')
      timeline.fromTo(words[0], { yPercent: 105, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5 }, 0)
      if (words.length > 1) {
        timeline.fromTo(Array.from(words).slice(1), { yPercent: 105, opacity: 0 }, {
          yPercent: 0, opacity: 1, duration: 0.56,
        }, 0.21)
      }
      timeline.fromTo(work, { opacity: 0 }, { opacity: 1, duration: 0.25 }, 0.04)

      const cards = overlay.querySelectorAll<HTMLElement>('.boot__step')
      STEPS.forEach(({ time }, index) => {
        const card = cards[index]
        const sketch = card.querySelector('.boot__sketch')
        const mark = card.querySelector('.boot__step-check')
        const fraction = index / (STEPS.length - 1)
        const travel = time - (STEPS[index - 1]?.time ?? 0)
        const beat = Math.min(0.31, travel)

        timeline.to(signal, { x: rail.clientWidth * fraction, duration: beat, ease: 'power2.inOut' }, time - beat)
        timeline.to(progress, { scaleX: fraction, duration: beat, ease: 'power2.inOut' }, time - beat)
        timeline.set(card, { attr: { 'data-ready': '' } }, time)
        timeline.fromTo(card.querySelectorAll('.boot__detail'), { opacity: 0.3, y: 6 }, {
          opacity: 1, y: 0, duration: 0.24, stagger: { amount: 0.1, from: 'start' },
        }, time)
        timeline.fromTo(mark, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.19 }, time + 0.09)
        timeline.fromTo(sketch, { scale: 0.95 }, { scale: 1, duration: 0.28 }, time)
      })

      timeline.fromTo(overlay.querySelector('.boot__launch-ring'), { scale: 0.95, opacity: 0.85 }, {
        scale: 1.75, opacity: 0, duration: 0.5,
      }, 1.4)
      timeline.call(() => root.classList.add('is-intro-landing'), [], flight)
      timeline.to([work, overlay.querySelector('.boot__backdrop')], { opacity: 0, duration: 0.33 }, flight)
      timeline.to(title, {
        x: () => target.getBoundingClientRect().left - source.left,
        y: () => target.getBoundingClientRect().top - source.top,
        scaleX: () => target.getBoundingClientRect().width / source.width,
        scaleY: () => target.getBoundingClientRect().height / source.height,
        duration: 0.64,
        ease: 'power3.inOut',
      }, flight)
    }).catch(() => {
      if (!cancelled) finish()
    })

    return () => {
      cancelled = true
      stop()
      clearTimeout(timeout)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', finish)
      window.removeEventListener(A11Y_EVENT, onPreference)
      preference.removeEventListener('change', onPreference)
      releasePage()
    }
  }, [finish, pathname, show])

  if (!show) return null

  return (
    <div className="boot" ref={overlayRef}>
      <div className="boot__backdrop" aria-hidden="true" />
      <div className="boot__art" aria-hidden="true">
        <div className="boot__title">
          {WORDS.map((word, index) => (
            <span className="boot__word" key={index}>
              <span className="boot__word-in">{index > 0 ? ' ' : ''}{word}</span>
            </span>
          ))}
        </div>

        <div className="boot__workflow">
          <div className="boot__track">
            <span className="boot__progress" />
            <span className="boot__signal">
              <span className="boot__launch-ring" />
            </span>
          </div>
          <ol className="boot__steps">
            {STEPS.map(({ label, art }) => (
              <li className="boot__step" key={label}>
                <span className="boot__pin" />
                <div className={`boot__sketch boot__sketch--${art}`}>
                  <span className="boot__detail" />
                  <span className="boot__detail" />
                  <span className="boot__detail" />
                </div>
                <span className="boot__step-label">
                  {label}
                  <Check className="boot__step-check" size={14} weight="bold" />
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <button className="boot__skip" type="button" onClick={finish}>
        Skip intro <ArrowRight size={16} aria-hidden="true" />
      </button>
    </div>
  )
}
