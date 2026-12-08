import type { CSSProperties } from 'react'
import { MagnetStraight, Timer, Trophy, type Icon } from '@/components/slab'
import { services } from '@/data/services'
import ToolMarks from './ToolMarks'

type Stage = {
  index: string
  label: string
  body: string
  Icon: Icon
  chips: string[]
}

const STAGES: Stage[] = [
  {
    index: '01',
    label: 'Plan',
    body: 'Define what you need and agree on priorities, tasks, and deliverables.',
    Icon: MagnetStraight,
    chips: ['Requirements', 'Priorities'],
  },
  {
    index: '02',
    label: 'Develop',
    body: 'Build web features, create digital graphics, and troubleshoot technical issues.',
    Icon: Timer,
    chips: ['Web Development', 'Digital Media'],
  },
  {
    index: '03',
    label: 'Deliver',
    body: 'Check the finished work, document what changed, and help with setup as needed.',
    Icon: Trophy,
    chips: ['Quality checks', 'Software setup'],
  },
]

export default function ServicesGrid() {
  return (
    <section className="pgrid sgrid" aria-labelledby="services-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">Services</span>
        <h1 className="pgrid__title" id="services-title">
          Practical help for digital projects
        </h1>
        <p className="pgrid__lede">
          I build websites, create digital media, organize project work, and troubleshoot technical issues.
        </p>
      </header>

      <div className="home__glass sgrid__glass">
        <div className="sgrid__method" aria-labelledby="method-title">
          <div className="sgrid__method-copy">
            <h2 className="sgrid__method-title" id="method-title">
              How I work
            </h2>
          </div>

          <ol className="sgrid__stages" role="list">
            {STAGES.map((s, i) => {
              const StageIcon = s.Icon
              return (
                <li key={s.index} className="sgrid__stage" style={{ '--i': i } as CSSProperties}>
                  <span className="sgrid__stage-ghost" aria-hidden="true">{s.index}</span>
                  <span className="sgrid__stage-icon" aria-hidden="true">
                    <StageIcon size={22} weight="duotone" />
                  </span>
                  <h3 className="sgrid__stage-label">{s.label}</h3>
                  <p className="sgrid__stage-body">{s.body}</p>
                  <ul className="sgrid__stage-chips" role="list" aria-label={`${s.label} touches`}>
                    {s.chips.map((c) => (
                      <li key={c} className="sgrid__stage-chip">{c}</li>
                    ))}
                  </ul>
                </li>
              )
            })}
          </ol>
        </div>

        <section className="sgrid__offers" aria-labelledby="offers-title">
          <h2 className="sgrid__offers-title" id="offers-title">What I can help with</h2>
          <ol className="sgrid__services" role="list">
            {services.map(({ title, description, marks, skills }, index) => (
              <li key={title} className="sgrid__service">
                <span className="sgrid__service-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="sgrid__service-copy">
                  <h3 className="sgrid__service-title">{title}</h3>
                  <p className="sgrid__service-description">{description}</p>
                </div>
                <ul className="sgrid__deliverables" role="list">
                  {skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
                <ToolMarks marks={marks} />
              </li>
            ))}
          </ol>
        </section>
      </div>
    </section>
  )
}
