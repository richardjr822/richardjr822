import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  ChatCircle,
  Code,
  FolderOpen,
  GraduationCap,
  Medal,
  SealCheck,
  Stack,
  type Icon,
} from '@/components/slab'
import { caseStudies } from '@/data/case-studies'
import { profile } from '@/data/profile'
import { services } from '@/data/services'
import ProjectShowcase from './ProjectShowcase'

const focusLogoLabels = ['Google Antigravity', 'Cloudflare', 'Supabase', 'GitHub', 'Canva', 'Adobe Photoshop', 'CapCut', 'Trello']
const focusLogos = services.flatMap(({ marks }) => marks.flatMap(mark =>
  'src' in mark && focusLogoLabels.includes(mark.label) ? [mark] : [],
))

function CardHead({ Icon, title, description }: { Icon: Icon; title: string; description?: string }) {
  return (
    <header className="bento__head">
      <h2 className="bento__label">
        <span className="bento__icon"><Icon size={19} weight="duotone" aria-hidden="true" /></span>
        <span className="bento__title">{title}</span>
      </h2>
      {description && <p className="bento__desc">{description}</p>}
    </header>
  )
}

export default function HomeBento() {
  const [emailName, emailDomain] = profile.email.split('@')

  return (
    <nav className="bento bento--home" aria-label="Explore the portfolio">
      <Link to="/about" className="bento__card bento__card--portrait">
        <span className="bento__portrait-link">About me <ArrowUpRight size={13} aria-hidden="true" /></span>
        <img className="bento__portrait" src={profile.hero.portraitSrc} alt={profile.hero.portraitAlt} width={600} height={600} />
        <div className="bento__portrait-caption">
          <p>Hi, I’m</p>
          <h2>{profile.name}</h2>
          <span>{profile.role} · {profile.location}</span>
          <span>{profile.handle}</span>
        </div>
      </Link>

      <section className="bento__card bento__card--projects" aria-label="Projects">
        <Link to="/projects" className="bento__project-link">
          <CardHead Icon={FolderOpen} title="Projects" description="Web projects for school enrollment and academic publishing." />
          <ul className="bento__card-list" role="list">
            {caseStudies.map(project => (
              <li key={project.id}><span>{project.title}<small>{project.category}</small></span></li>
            ))}
          </ul>
        </Link>
        <ProjectShowcase />
      </section>

      <Link to="/about" className="bento__card bento__card--credentials">
        <CardHead Icon={Medal} title="Credentials" />
        <ul className="bento__card-list" role="list">
          <li><SealCheck size={17} weight="duotone" aria-hidden="true" /><span>Computer Systems Servicing<small>NC II</small></span></li>
          <li><GraduationCap size={17} weight="duotone" aria-hidden="true" /><span>CCNA SRWE<small>Training</small></span></li>
        </ul>
      </Link>

      <Link to="/about" className="bento__card bento__card--focus">
        <CardHead Icon={Code} title="Focus" description="Aspiring software developer" />
        <div className="bento__media bento__badge">
          <span className="bento__badge-ring" aria-hidden="true">
            <Code className="bento__focus-icon" size={36} weight="duotone" />
            <span className="bento__focus-orbit">
              {focusLogos.map(({ label, src }, index) => (
                <span
                  className="bento__focus-logo"
                  key={label}
                  style={{
                    '--angle': `${(index + 0.5) * 360 / focusLogos.length}deg`,
                    '--index': index,
                  } as CSSProperties}
                >
                  <img src={src} alt="" width={17} height={17} />
                </span>
              ))}
            </span>
          </span>
          <span className="bento__badge-tag">Web Development</span>
        </div>
      </Link>

      <Link to="/services" className="bento__card bento__card--offers">
        <CardHead Icon={Stack} title="Services" />
        <ul className="bento__card-list" role="list">
          {services.map(({ Icon, title, skills }) => (
            <li key={title}>
              <Icon size={16} weight="duotone" aria-hidden="true" />
              <span>{title}<small>{skills[0]}</small></span>
            </li>
          ))}
        </ul>
      </Link>

      <Link to="/contact" className="bento__card bento__card--contact">
        <CardHead Icon={ChatCircle} title="Contact" description="FAQs and inquiries" />
        <div className="bento__contact">
          <strong>Get in touch</strong>
          <span>{emailName}<wbr />@{emailDomain}</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </div>
      </Link>
    </nav>
  )
}
