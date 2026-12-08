import { useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { ProjectScreenshot } from '@/data/case-studies'
import ScreenshotReel from './ScreenshotReel'
import '@/styles/project-gallery.css'

type ProjectGalleryProps = {
  title: string
  screenshots: readonly ProjectScreenshot[]
  startIndex: number
  onClose: () => void
}

export default function ProjectGallery({ title, screenshots, startIndex, onClose }: ProjectGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return createPortal(
    <dialog
      ref={dialogRef}
      className="project-gallery"
      data-lenis-prevent
      aria-label={`${title} screenshots`}
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
      onClose={onClose}
    >
      <ScreenshotReel screenshots={screenshots} startIndex={startIndex} onClose={() => dialogRef.current?.close()} />
    </dialog>,
    document.body,
  )
}
