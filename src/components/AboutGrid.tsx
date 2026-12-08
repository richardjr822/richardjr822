import { useSyncExternalStore } from 'react'
import { MapPin } from '@/components/slab'
import { profile } from '@/data/profile'
import { services } from '@/data/services'
import { A11Y_EVENT, motionReduced } from '@/lib/a11y'
import ToolMarks from './ToolMarks'

function subscribeToPreferences(onChange: () => void) {
  window.addEventListener(A11Y_EVENT, onChange)
  return () => window.removeEventListener(A11Y_EVENT, onChange)
}

export default function AboutGrid() {
  const reduceMotion = useSyncExternalStore(subscribeToPreferences, motionReduced)
  return (
    <section className="pgrid agrid" aria-labelledby="about-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">About</span>
        <h1 className="pgrid__title" id="about-title">Hi, I&apos;m {profile.firstName}.</h1>
        <p className="pgrid__lede">I build practical technology solutions that make everyday work easier.</p>
      </header>

      <div className="home__glass agrid__glass">
        <div className="agrid__copy">
          <p className="agrid__lead">
            I make complex workflows <span>easier to use.</span>
          </p>
          <p className="agrid__note">
            I map out where people get stuck, prototype improvements, and build accessible interfaces that help
            them move through the work.
          </p>

          <ul className="agrid__caps" role="list">
            {services.map(({ title, marks }, index) => (
              <li key={title} className="agrid__cap">
                <span className="agrid__cap-title">{title}</span>
                <ToolMarks marks={marks} />
                <span className="agrid__cap-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </li>
            ))}
          </ul>

          <div className="agrid__bar">
            <span className="agrid__cell">
              <span className="agrid__cell-mark agrid__cell-mark--logo">
                <img className="agrid__tesda-logo" src="/icons/tesda.png" alt="TESDA" width={24} height={24} />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">Computer Systems Servicing</span>
                <span className="agrid__cell-meta">NC II</span>
              </span>
            </span>

            <span className="agrid__cell">
              <span className="agrid__cell-mark agrid__cell-mark--logo">
                <img src="/icons/cisco.svg" alt="Cisco" width={26} height={18} />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">CCNA SRWE training</span>
                <span className="agrid__cell-meta">Switching, Routing, and Wireless Essentials</span>
              </span>
            </span>

            <span className="agrid__cell">
              <span className="agrid__cell-mark agrid__cell-mark--logo">
                <img className="agrid__college-logo" src="/icons/gordon-college.png" alt="Gordon College, Olongapo City" width={32} height={32} />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">BS in Information Technology</span>
                <span className="agrid__cell-meta">Expected graduation in 2027</span>
              </span>
            </span>

            <span className="agrid__cell">
              <span className="agrid__cell-mark">
                <MapPin size={16} weight="fill" aria-hidden="true" />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">{profile.location}</span>
                <span className="agrid__cell-meta">Philippine time (UTC+8)</span>
              </span>
            </span>
          </div>
        </div>

        <picture className="agrid__workstation">
          {!reduceMotion && (
            <source media="(prefers-reduced-motion: no-preference)" srcSet="/about-workstation-animated.webp" />
          )}
          <img
            src="/about-workstation.webp"
            alt="Pixel art of Richard from behind, working at a white desk with a raised laptop and a purple-lit monitor."
            loading="eager"
            decoding="async"
            width={1152}
            height={768}
          />
        </picture>
      </div>
    </section>
  )
}
