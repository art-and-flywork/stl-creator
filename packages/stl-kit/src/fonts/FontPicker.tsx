import { useEffect, useId, useRef, useState } from 'react'
import { FONT_GROUPS, FONTS, namePreviewUrl, switchFamily } from './fontList'
import type { FontChoice } from './fonts'

interface Props {
  value: FontChoice
  status: 'loading' | 'ready' | 'error'
  onChange: (choice: FontChoice) => void
}

/** Loads the letters of the font names once, when a list opens for the first time. */
function loadNamePreviews() {
  const id = 'font-name-previews'
  if (document.getElementById(id)) return
  const link = document.createElement('link')
  link.id = id
  link.rel = 'stylesheet'
  link.href = namePreviewUrl()
  document.head.append(link)
}

/**
 * Choice from the short list of fonts, with weight and italic. The list stays open
 * while trying fonts. A font from an old link or saved settings that is not in the
 * list keeps working: its name shows on the button until another one is picked.
 */
export function FontPicker({ value, status, onChange }: Props) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const id = useId()

  useEffect(() => {
    if (!open) return
    loadNamePreviews()
    const menu = box.current?.querySelector<HTMLElement>('.font-menu')
    const checked = menu?.querySelector<HTMLInputElement>('input:checked')
    if (menu && checked) {
      const offset = checked.getBoundingClientRect().top - menu.getBoundingClientRect().top
      menu.scrollTop += offset - menu.clientHeight / 2
    }
    // the list can hang below the bottom of the panel
    menu?.scrollIntoView({ block: 'nearest' })
    const close = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [open])

  const current = FONTS.find((f) => f.id === value.id)
  const weights = current?.weights.includes(value.weight) ? current.weights : [value.weight, ...(current?.weights ?? [])]

  return (
    <div className="font-picker" ref={box}>
      <div
        className="field"
        onKeyDown={(e) => {
          if (e.key !== 'Escape' || !open) return
          setOpen(false)
          button.current?.focus()
        }}
        onBlur={(e) => {
          // tabbed out of the list; clicks elsewhere are handled above
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false)
        }}
      >
        <span className="label" id={`${id}-label`}>
          Font
        </span>
        <div className="combo">
          <button
            ref={button}
            id={`${id}-button`}
            type="button"
            className="font-button"
            aria-expanded={open}
            aria-controls={`${id}-menu`}
            aria-labelledby={`${id}-label ${id}-button`}
            onClick={() => setOpen(!open)}
          >
            {value.family}
          </button>
          <span className={`font-status ${status}`} aria-live="polite">
            {status === 'loading' ? 'Loading' : status === 'error' ? 'Failed' : ''}
          </span>
        </div>
        <div className="font-menu" id={`${id}-menu`} hidden={!open}>
          {FONT_GROUPS.map((group) => (
            <fieldset key={group.name}>
              <legend>{group.name}</legend>
              {group.fonts.map((font) => (
                <label key={font.id} style={{ fontFamily: `"${font.family}", ${group.generic}` }}>
                  <input
                    type="radio"
                    name={`${id}-font`}
                    checked={font.id === value.id}
                    onChange={() => onChange(switchFamily(font, value))}
                  />
                  {font.family}
                </label>
              ))}
            </fieldset>
          ))}
        </div>
      </div>

      <div className="font-options">
        <select
          aria-label="Font weight"
          value={value.weight}
          onChange={(e) => onChange({ ...value, weight: Number(e.target.value) })}
        >
          {weights.map((w) => (
            <option key={w} value={w}>
              Weight {w}
            </option>
          ))}
        </select>
        <label className="toggle">
          <input
            type="checkbox"
            checked={value.italic}
            disabled={current ? !current.italic : !value.italic}
            onChange={(e) => onChange({ ...value, italic: e.target.checked })}
          />
          <span>Italic</span>
        </label>
      </div>
    </div>
  )
}
