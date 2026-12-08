import { Link } from 'react-router-dom'
import {
  ArrowRight,
  FolderOpen,
  GraduationCap,
  Medal,
  SealCheck,
  Stack,
  User,
  type Icon,
} from '@/components/slab'
import ProjectShowcase from './ProjectShowcase'
import { services } from '@/data/services'
import { profile } from '@/data/profile'

function CardHead({ Icon, title }: { Icon: Icon; title: string }) {
  return (
    <header className="home-bento__head">
      <span className="home-bento__icon">
        <Icon size={19} weight="duotone" aria-hidden="true" />
      </span>
      <h2 className="home-bento__title">{title}</h2>
      <span className="home-bento__arrow" aria-hidden="true">
        <ArrowRight size={16} weight="bold" />
      </span>
    </header>
  )
}

function CardItem({ Icon, title, detail }: { Icon: Icon; title: string; detail: string }) {
  return (
    <li className="home-bento__item">
      <Icon className="home-bento__item-icon" size={20} weight="duotone" aria-hidden="true" />
      <div className="home-bento__copy">
        <span className="home-bento__item-title">{title}</span>
        <span className="home-bento__detail">{detail}</span>
      </div>
    </li>
  )
}

export default function HomeBento() {
  return (
    <nav className="home-bento" aria-label="Explore the portfolio">
      <section className="home-bento__card home-bento__projects">
        <Link to="/projects"><CardHead Icon={FolderOpen} title="Projects" /></Link>
        <ProjectShowcase />
      </section>

      <Link to="/about" className="home-bento__card">
        <CardHead Icon={User} title="About" />
        <div className="home-bento__profile">
          <img src={profile.avatarSrc} alt="" width={92} height={92} loading="lazy" decoding="async" />
          <p className="home-bento__copy">
            <span className="home-bento__item-title">IT student</span>
            <span className="home-bento__detail">Gordon College</span>
          </p>
        </div>
      </Link>

      <Link to="/about" className="home-bento__card">
        <CardHead Icon={Medal} title="Credentials" />
        <ul className="home-bento__items" role="list">
          <CardItem Icon={SealCheck} title="Computer Systems Servicing" detail="NC II" />
          <CardItem Icon={GraduationCap} title="CCNA SRWE" detail="Training" />
        </ul>
      </Link>

      <Link to="/services" className="home-bento__card home-bento__services">
        <CardHead Icon={Stack} title="Services" />
        <ul className="home-bento__items" role="list">
          {services.map(({ Icon, title, skills }) => (
            <CardItem key={title} Icon={Icon} title={title} detail={skills[0]} />
          ))}
        </ul>
      </Link>
    </nav>
  )
}
