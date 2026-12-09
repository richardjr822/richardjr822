import { useRef, useState } from 'react'
import { caseStudies, type CaseStudy } from '@/data/case-studies'
import ProjectGallery from './ProjectGallery'

export default function ProjectShowcase() {
  const [project, setProject] = useState<CaseStudy | null>(null)
  const previewRef = useRef<HTMLButtonElement>(null)

  return (
    <>
      <ul className="bento__project-list" aria-label="Project screenshots" role="list">
        {caseStudies.map(caseStudy => (
          <li key={caseStudy.id}>
            <button
              type="button"
              className="bento__shot"
              aria-haspopup="dialog"
              aria-label={`Enlarge ${caseStudy.title} screenshot`}
              title={`${caseStudy.title} · ${caseStudy.category}`}
              onClick={event => {
                previewRef.current = event.currentTarget
                setProject(caseStudy)
              }}
            >
              <img src={caseStudy.screenshot.src} alt="" width={caseStudy.screenshot.width} height={caseStudy.screenshot.height} />
            </button>
          </li>
        ))}
      </ul>
      {project && (
        <ProjectGallery
          title={project.title}
          screenshots={[project.screenshot, ...(project.screenshots ?? []).filter(shot => shot.src !== project.screenshot.src)]}
          startIndex={0}
          onClose={() => {
            setProject(null)
            previewRef.current?.focus({ preventScroll: true })
          }}
        />
      )}
    </>
  )
}
