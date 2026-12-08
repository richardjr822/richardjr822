import type { ServiceMark } from '@/data/services'
import '@/styles/tool-marks.css'

export default function ToolMarks({ marks }: { marks: ServiceMark[] }) {
  return (
    <span className="tool-marks">
      {marks.map((mark) => (
        <span className="tool-mark" key={mark.label} title={mark.label}>
          {'src' in mark ? (
            <img src={mark.src} alt={mark.label} width={20} height={20} />
          ) : (
            <mark.Icon size={20} weight="duotone" role="img" aria-label={mark.label} />
          )}
        </span>
      ))}
    </span>
  )
}
