import { Link } from 'react-router-dom'
import { ArrowDown, CaretRight } from '@/components/slab'
import { profile } from '@/data/profile'
import QuickMenu from './QuickMenu'
import ToolsMarquee from './ToolsMarquee'

const exploreLinks = [
  {
    to: '/projects',
    label: 'Projects',
    title: 'Web projects I helped build',
    description: 'See my work on school enrollment and academic publishing.',
  },
  {
    to: '/services',
    label: 'Services',
    title: 'How I can help',
    description: 'Web development, digital project management, and support.',
  },
  {
    to: '/about',
    label: 'About',
    title: `Hi, I'm ${profile.firstName}.`,
    description: 'My background, training, and approach to building for the web.',
  },
]

export function MobileHeader() {
  return (
    <header className="mobile-header">
      <Link className="mobile-header__brand" to="/" aria-label={`${profile.name} home`}>
        <img src={profile.avatarSrc} alt="" width={32} height={32} />
        <span>
          <strong>{profile.name}</strong>
          <small>{profile.handle}</small>
        </span>
      </Link>
      <QuickMenu />
    </header>
  )
}

function SocialLinks() {
  return (
    <ul className="mobile-socials" aria-label="Social profiles" role="list">
      {profile.socials.map(({ label, href, iconPath }) => (
        <li key={label}>
          <a href={href} aria-label={label} target="_blank" rel="noreferrer">
            <img src={iconPath} alt="" width={17} height={17} />
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function HomeMobile() {
  return (
    <section className="home mobile-home" aria-labelledby="home-title">
      <div className="mobile-home__hero">
        <div className="mobile-home__photo">
          <img src={profile.hero.portraitSrc} alt={profile.hero.portraitAlt}
            width={600} height={600} fetchPriority="high" />
        </div>
        <div className="mobile-home__intro">
          <p className="mobile-home__eyebrow">{profile.role}</p>
          <h1 id="home-title">Building for<br />a better <span>web.</span></h1>
          <p className="mobile-home__lede">{profile.hero.body}</p>
          <SocialLinks />
          <div className="mobile-home__actions">
            <Link to="/contact">Get in touch</Link>
            <a href="#explore"><ArrowDown size={17} aria-hidden="true" /> Explore my work</a>
          </div>
        </div>
      </div>

      <section className="mobile-home__section" id="explore" aria-labelledby="explore-title">
        <h2 className="mobile-home__heading" id="explore-title">Explore</h2>
        <ul className="mobile-explore" role="list">
          {exploreLinks.map(({ to, label, title, description }) => (
            <li key={to}>
              <Link to={to}>
                <span className="mobile-explore__label">{label}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <CaretRight size={16} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mobile-home__section" aria-labelledby="tools-title">
        <h2 className="mobile-home__heading" id="tools-title">Tools I work with</h2>
        <ToolsMarquee />
      </section>

      <ul className="mobile-home__stats" aria-label="At a glance" role="list">
        {profile.stats.map(({ value, label }) => (
          <li key={label}><strong>{value}</strong><span>{label}</span></li>
        ))}
      </ul>

      <footer className="mobile-home__footer">
        <SocialLinks />
        <span>© {new Date().getFullYear()} {profile.name}</span>
      </footer>
    </section>
  )
}
