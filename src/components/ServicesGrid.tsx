import { ClipboardText, Desktop, Globe, type Icon } from '@/components/slab'
import { services } from '@/data/services'
import ServicesProcessScene from './ServicesProcessScene'
import ToolMarks from './ToolMarks'

type Stage = {
  label: string
  body: string
  Icon: Icon
  chips: string[]
}

const STAGES: Stage[] = [
  {
    label: 'Plan',
    body: 'Together we turn your requirements into a plan with clear priorities and deliverables.',
    Icon: ClipboardText,
    chips: ['Requirements', 'Priorities'],
  },
  {
    label: 'Develop',
    body: 'I follow the plan to build features, create graphics, and resolve technical issues.',
    Icon: Desktop,
    chips: ['Web Development', 'Digital Media'],
  },
  {
    label: 'Deliver',
    body: 'I check the work against the plan, document the changes, and help you get set up.',
    Icon: Globe,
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
        <section className="sgrid__method" aria-labelledby="method-title">
          <div className="sgrid__method-intro">
            <h2 className="sgrid__method-title" id="method-title">From brief to <span>handoff.</span></h2>
            <p>Each step picks up where the last one finished.</p>
          </div>

          <div className="sgrid__process">
            <ServicesProcessScene />
            <ol className="sgrid__stages" role="list">
              {STAGES.map(({ label, body, Icon: StageIcon, chips }, index) => (
                <li key={label} className="sgrid__stage">
                  <span className="sgrid__stage-icon" aria-hidden="true">
                    <StageIcon size={22} weight="duotone" />
                  </span>
                  <h3 className="sgrid__stage-label">
                    <span className="sgrid__stage-index" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {label}
                  </h3>
                  <p className="sgrid__stage-body">{body}</p>
                  <ul className="sgrid__stage-chips" role="list">
                    {chips.map((chip) => (
                      <li key={chip} className="sgrid__stage-chip">{chip}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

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
