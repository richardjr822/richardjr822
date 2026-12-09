import { useRef, useState } from 'react'
import { CursorClick, Globe, GraduationCap } from '@/components/slab'
import { caseStudies, type CaseStudy } from '@/data/case-studies'
import { useIsPhone } from '@/hooks/useMediaQuery'
import ProjectGallery from './ProjectGallery'
import ScreenshotReel from './ScreenshotReel'

function ProjectCard({ project, phone }: { project: CaseStudy; phone: boolean }) {
  const screenshots = project.screenshots ?? [project.screenshot]
  const horizontal = phone && screenshots.length > 1
  const Icon = project.id === 'tshs-sems' ? GraduationCap : Globe
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const opener = useRef<HTMLButtonElement | null>(null)

  function open(event: React.MouseEvent<HTMLButtonElement>) {
    opener.current = event.currentTarget
    const viewport = event.currentTarget.closest('article')?.querySelector('.screenshot-reel__viewport')
    if (!viewport) return
    const bounds = viewport.getBoundingClientRect()
    const clickedPreview = event.detail > 0 && event.clientX >= bounds.left && event.clientX <= bounds.right &&
      event.clientY >= bounds.top && event.clientY <= bounds.bottom
    const point = horizontal
      ? (clickedPreview ? event.clientX : bounds.left + bounds.width / 2)
      : (clickedPreview ? event.clientY : bounds.top + bounds.height / 2)
    let nearest = 0
    let distance = Infinity
    for (const image of viewport.querySelectorAll('img')) {
      const box = image.getBoundingClientRect()
      const delta = horizontal
        ? Math.max(box.left - point, point - box.right, 0)
        : Math.max(box.top - point, point - box.bottom, 0)
      if (delta < distance) {
        nearest = Number(image.dataset.shotIndex)
        distance = delta
      }
    }
    setOpenIndex(nearest)
  }

  return (
    <article className="case-study-card">
      <div className="case-study-card__body">
        <span className="bento__icon" aria-hidden="true"><Icon size={20} weight="duotone" /></span>
        <h2>
          <button type="button" className="case-study-card__open" aria-haspopup="dialog"
            aria-label={`View ${project.title} screenshots`} onClick={open}>
            {project.title}
          </button>
        </h2>
        <p className="case-study-card__summary">{project.summary}</p>
      </div>
      <ScreenshotReel screenshots={screenshots} horizontalPreview={horizontal} suspended={openIndex !== null} />
      {openIndex !== null && (
        <ProjectGallery title={project.title} screenshots={screenshots} startIndex={openIndex} onClose={() => {
          setOpenIndex(null)
          opener.current?.focus({ preventScroll: true })
        }} />
      )}
    </article>
  )
}

export default function ProjectsGrid() {
  const phone = useIsPhone()

  return (
    <section className="pgrid pgrid--case-studies" aria-labelledby="projects-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">Projects</span>
        <h1 className="pgrid__title" id="projects-title">Web projects I helped build</h1>
        <p className="pgrid__lede">A look at my work on school enrollment and academic publishing.</p>
      </header>

      <div className="home__glass pgrid__glass">
        <span className="pgrid__hint" aria-hidden="true"><CursorClick size={15} /> Open a project</span>
        <div className="bento--case-studies">
          {caseStudies.map(project => <ProjectCard key={project.id} project={project} phone={phone} />)}
        </div>
      </div>
    </section>
  )
}
