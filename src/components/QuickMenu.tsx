import { useCallback, useEffect, useId, useRef, useState, type FocusEvent } from 'react'
import { NavLink } from 'react-router-dom'
import { PersonArmsSpread, CaretRight, ListBullets, X } from '@/components/slab'
import ThemeGlyph from './ThemeGlyph'
import { RAIL_LINKS } from './Rail'
import { A11Y_OPEN_EVENT } from './AccessMenu'
import { getTheme, toggleTheme, type Theme } from '@/lib/theme'
import { useDismiss, type DismissReason } from '@/hooks/useDismiss'

export default function QuickMenu() {
  const [open, setOpen] = useState(false)
  const [theme, setThemeState] = useState<Theme>(getTheme)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()

  // The rail or another QuickMenu can switch the theme too.
  useEffect(() => {
    const onTheme = (e: Event) => setThemeState((e as CustomEvent<Theme>).detail)
    window.addEventListener('themechange', onTheme)
    return () => window.removeEventListener('themechange', onTheme)
  }, [])

  const close = useCallback((reason: DismissReason) => {
    setOpen(false)
    if (reason === 'escape') buttonRef.current?.focus()
  }, [])
  useDismiss(open, rootRef, close)

  // Tabbing out of the panel closes it, so it never floats open behind focus.
  const onBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!rootRef.current?.contains(e.relatedTarget as Node | null)) setOpen(false)
  }

  const openAccessibility = () => {
    setOpen(false)
    window.dispatchEvent(new CustomEvent(A11Y_OPEN_EVENT, { detail: buttonRef.current }))
  }

  return (
    <div className="qmenu" ref={rootRef} onBlur={onBlur}>
      <button
        type="button"
        className="qmenu__button"
        ref={buttonRef}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? 'Close menu' : 'Open menu'}
      >
        {open ? <X size={24} aria-hidden="true" /> : <ListBullets size={26} aria-hidden="true" />}
      </button>

      <div id={panelId} className={`qmenu__panel${open ? ' is-open' : ''}`} inert={!open || undefined}>
        <nav aria-label="Primary navigation">
          {RAIL_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} end className="qmenu__link" onClick={() => setOpen(false)}>
              {label}
              <CaretRight size={16} aria-hidden="true" />
            </NavLink>
          ))}
        </nav>
        <span className="qmenu__sep" aria-hidden="true" />
        <button
          type="button"
          role="switch"
          aria-checked={theme === 'dark'}
          className="qmenu__row"
          onClick={(e) => setThemeState(toggleTheme(e.currentTarget))}
        >
          <ThemeGlyph theme={theme} size={19} />
          <span className="qmenu__label">Dark theme</span>
          <span className="qmenu__switch" aria-hidden="true" />
        </button>
        <span className="qmenu__sep" aria-hidden="true" />
        <button type="button" className="qmenu__row" aria-haspopup="dialog" onClick={openAccessibility}>
          <PersonArmsSpread size={19} weight="fill" aria-hidden="true" />
          <span className="qmenu__label">Accessibility</span>
          <CaretRight size={15} weight="bold" aria-hidden="true" className="qmenu__caret" />
        </button>
      </div>
    </div>
  )
}
