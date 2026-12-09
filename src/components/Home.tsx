import { Link } from 'react-router-dom'
import { ChatCircle } from '@/components/slab'
import { profile } from '@/data/profile'
import ToolsMarquee from './ToolsMarquee'
import HomeBento from './HomeBento'
import HomeMobile from './HomeMobile'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { useIsPhone } from '@/hooks/useMediaQuery'

/**
 * Home. Three bands:
 *
 *   head       the display line the intro writes, then the lede
 *   tools      "Tools I work with" beside the marquee, on its own plate
 *   showcase   the portfolio cards
 *
 * The showcase fills the remaining space and can grow when the cards need
 * more room.
 *
 * `.home__title` is also the intro's landing target: IntroOverlay measures it
 * and flies its copy into this exact rect, so the line the visitor watched
 * being written is the line that stays on the page.
 */
export default function Home() {
  useScrollReveal()
  const phone = useIsPhone()
  const { role, hero } = profile

  if (phone) return <HomeMobile />

  return (
    <section className="home" aria-labelledby="home-title">
      <div className="home__head">
        <div className="home__headline">
          <h1 className="home__title" id="home-title">
            <span className="home__line">{role}</span>
          </h1>

          <Link className="home__cta" to="/contact">
            <ChatCircle size={16} weight="fill" aria-hidden="true" />
            Get in touch
          </Link>
        </div>

        <p className="home__lede">{hero.body}</p>
      </div>

      <div className="home__glass home__glass--tools">
        <div className="home__tools">
          <div className="home__tools-head">
            <p className="home__tools-eyebrow">Daily drivers</p>
            <h2 className="home__tools-label">Tools I work with</h2>
          </div>
          <ToolsMarquee />
        </div>
      </div>

      <div className="home__glass home__glass--showcase">
        <HomeBento />
      </div>
    </section>
  )
}
