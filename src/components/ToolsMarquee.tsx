type Tool = {
  name: string
  iconPath: string
  color?: string
}

const tools: Tool[] = [
  { name: 'Codex', iconPath: '/icons/codex.svg', color: 'var(--tools-monochrome, #000000)' },
  { name: 'Gemini', iconPath: '/icons/ai/gemini.svg' },
  { name: 'VS Code', iconPath: '/icons/vscode.svg' },
  { name: 'GitHub', iconPath: '/icons/ai/github.svg', color: 'var(--tools-monochrome, #181717)' },
  { name: 'Vercel', iconPath: '/icons/ai/vercel.svg', color: 'var(--tools-monochrome, #000000)' },
  { name: 'Cloudflare', iconPath: '/icons/ai/cloudflare.svg', color: '#F38020' },
  { name: 'Supabase', iconPath: '/icons/ai/supabase.svg' },
  { name: 'ElevenLabs', iconPath: '/icons/ai/elevenlabs.svg', color: 'var(--tools-monochrome, #000000)' },
  { name: 'Google Workspace', iconPath: '/icons/googleworkspace.svg' },
]

// Duplicate the visible track so it loops without a gap.
const track = [...tools, ...tools]

export default function ToolsMarquee() {
  return (
    <section className="tools-marquee" aria-label="Tools I work with" data-reveal>
      <div className="tools-marquee__track" aria-hidden="true">
        {track.map(({ name, iconPath, color }, index) => (
          <div key={`${name}-${index}`} className="tools-marquee__item">
            <span className="tools-marquee__tile">
              {color ? (
                <span
                  className="tools-marquee__icon"
                  style={{ ['--icon-url' as string]: `url('${iconPath}')`, ['--brand-color' as string]: color }}
                />
              ) : (
                <img className="tools-marquee__img" src={iconPath} alt="" width={20} height={20} loading="lazy" decoding="async" />
              )}
            </span>
            <span className="tools-marquee__label">{name}</span>
          </div>
        ))}
      </div>

      <ul className="sr-only">
        {tools.map(({ name }) => <li key={name}>{name}</li>)}
      </ul>
    </section>
  )
}
