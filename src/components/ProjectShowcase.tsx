import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowsOutSimple, CaretLeft, CaretRight } from '@/components/slab'
import { caseStudies } from '@/data/case-studies'
import ProjectGallery from './ProjectGallery'

export default function ProjectShowcase() {
  const [index, setIndex] = useState(0)
  const [galleryOpen, setGalleryOpen] = useState(false)
  const previewRef = useRef<HTMLButtonElement>(null)
  const project = caseStudies[index]

  function advance(offset: number) {
    setIndex(current => (current + offset + caseStudies.length) % caseStudies.length)
  }

  return (
    <>
      <figure className="project-showcase" aria-label="Project screenshots">
        <button
          ref={previewRef}
          type="button"
          className="project-showcase__image"
          aria-haspopup="dialog"
          aria-label={`Enlarge ${project.title} screenshot`}
          onClick={() => setGalleryOpen(true)}
        >
          <img src={project.screenshot.src} alt={project.screenshot.alt} width={project.screenshot.width} height={project.screenshot.height} />
          <ArrowsOutSimple size={16} aria-hidden="true" />
        </button>
        <figcaption>
          <div className="project-showcase__caption" aria-live="polite" aria-atomic="true">
            <Link to="/projects">{project.title}</Link>
            <span>{project.category}</span>
          </div>
          <div className="project-showcase__controls">
            <button type="button" aria-label="Previous project screenshot" onClick={() => advance(-1)}>
              <CaretLeft size={16} weight="bold" aria-hidden="true" />
            </button>
            <span aria-hidden="true">{index + 1} / {caseStudies.length}</span>
            <button type="button" aria-label="Next project screenshot" onClick={() => advance(1)}>
              <CaretRight size={16} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </figcaption>
      </figure>
      {galleryOpen && (
        <ProjectGallery
          title={project.title}
          screenshots={[project.screenshot, ...(project.screenshots ?? []).filter(shot => shot.src !== project.screenshot.src)]}
          startIndex={0}
          onClose={() => {
            setGalleryOpen(false)
            previewRef.current?.focus({ preventScroll: true })
          }}
        />
      )}
    </>
  )
}
