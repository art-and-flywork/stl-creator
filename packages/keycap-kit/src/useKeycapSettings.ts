import {
  loadFont,
  loadFontChoice,
  saveFontChoice,
  type FontChoice,
  type LoadedFont,
} from '@stl-creator/stl-kit/fonts'
import { useEffect, useRef, useState } from 'react'
import { DEFAULTS, FONT_KEY, loadParams, replaceParams, saveParams, type Mode, type Params, type RowKey } from './params'
import { clearSharedSet, otherCreatorLink, readSharedSet } from './share'

const storedSettings = () => ({ params: loadParams(), font: loadFontChoice(FONT_KEY) })

function initialSettings(mode: Mode) {
  const stored = storedSettings()
  const shared = readSharedSet()
  return {
    stored,
    shared: shared !== null,
    params: shared ? replaceParams(mode, shared.params, stored.params) : stored.params,
    font: shared?.font ?? stored.font,
  }
}

/** Settings and legend font of a keycap creator: stored, or from a shared link. */
export function useKeycapSettings(mode: Mode) {
  const [initial] = useState(() => initialSettings(mode))
  const [params, setParams] = useState<Params>(initial.params)
  const [fontChoice, setFontChoice] = useState<FontChoice>(initial.font)
  const [sharedNotice, setSharedNotice] = useState(initial.shared)
  // a shared link replaces the stored settings; keep those for the undo button
  const undoTo = useRef(initial.stored)
  const [fontResult, setFontResult] = useState<{ key: string; font: LoadedFont | null } | null>(null)

  useEffect(() => {
    if (initial.shared) clearSharedSet()
    // a shared link pasted into a tab that already has the app open
    const onHash = () => {
      const other = otherCreatorLink(mode)
      if (other) {
        location.replace(other)
        return
      }
      const shared = readSharedSet()
      if (!shared) return
      const stored = storedSettings()
      undoTo.current = stored
      setParams(replaceParams(mode, shared.params, stored.params))
      setFontChoice(shared.font)
      setSharedNotice(true)
      clearSharedSet()
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [initial, mode])

  useEffect(() => saveParams(params), [params])
  useEffect(() => saveFontChoice(FONT_KEY, fontChoice), [fontChoice])

  const fontKey = `${fontChoice.id}-${fontChoice.weight}-${fontChoice.italic}`
  const fontStatus: 'loading' | 'ready' | 'error' =
    fontResult?.key !== fontKey ? 'loading' : fontResult.font ? 'ready' : 'error'
  const font = fontResult?.font ?? null

  useEffect(() => {
    let current = true
    loadFont(fontChoice).then(
      (loaded) => current && setFontResult({ key: fontKey, font: loaded }),
      () => current && setFontResult({ key: fontKey, font: null }),
    )
    return () => {
      current = false
    }
  }, [fontChoice, fontKey])

  return {
    params,
    setParams,
    set: <P extends keyof Params>(key: P, value: Params[P]) => setParams((p) => ({ ...p, [key]: value })),
    setRowValue: (key: RowKey, row: number, value: number) =>
      setParams((p) => ({ ...p, [key]: p[key].map((v, i) => (i === row ? value : v)) })),
    /** Back to the defaults, except for what only the other creator uses. */
    resetAll: () => setParams((p) => replaceParams(mode, DEFAULTS, p)),
    fontChoice,
    setFontChoice,
    font,
    fontStatus,
    /** CSS font family for legends in the UI. */
    legendFont: font ? `"${font.cssFamily}", monospace` : undefined,
    sharedNotice,
    dismissShared: () => setSharedNotice(false),
    undoShared: () => {
      setParams(undoTo.current.params)
      setFontChoice(undoTo.current.font)
      setSharedNotice(false)
    },
  }
}

export type KeycapSettings = ReturnType<typeof useKeycapSettings>
