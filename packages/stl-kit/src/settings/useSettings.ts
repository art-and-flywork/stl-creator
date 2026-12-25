import { useEffect, useRef, useState } from 'react'
import type { FontChoice } from '../fonts/fonts'
import { clearHash } from '../share'
import type { SettingsStore } from './createSettings'

/**
 * A creator's settings: from a shared link or as saved in this browser, and
 * saved on every change. A shared link replaces the visitor's own settings;
 * `undoShared` brings those back.
 */
export function useSettings<P extends object>(store: SettingsStore<P>) {
  const [initial] = useState(() => {
    const stored = store.load()
    return { stored, shared: store.readShared(stored) }
  })
  const [params, setRawParams] = useState<P>((initial.shared ?? initial.stored).params)
  const [fontChoice, setFontChoice] = useState<FontChoice>((initial.shared ?? initial.stored).font)
  const [sharedNotice, setSharedNotice] = useState(initial.shared !== null)
  const undoTo = useRef(initial.stored)

  useEffect(() => {
    if (initial.shared) clearHash()
    // a shared link pasted into a tab that already has the app open
    const onHash = () => {
      const other = store.redirect?.()
      if (other) {
        location.replace(other)
        return
      }
      const stored = store.load()
      const shared = store.readShared(stored)
      if (!shared) return
      undoTo.current = stored
      setRawParams(shared.params)
      setFontChoice(shared.font)
      setSharedNotice(true)
      clearHash()
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [initial, store])

  useEffect(() => store.save({ params, font: fontChoice }), [store, params, fontChoice])

  const setParams = (update: (params: P) => P) => setRawParams((p) => store.clean(update(p)))

  return {
    params,
    /** Params and font together, for share links. */
    current: { params, font: fontChoice },
    setParams,
    set: <K extends keyof P>(key: K, value: P[K]) => setParams((p) => ({ ...p, [key]: value })),
    fontChoice,
    setFontChoice,
    reset: () => {
      setRawParams({ ...store.defaults.params })
      setFontChoice(store.defaults.font)
    },
    sharedNotice,
    dismissShared: () => setSharedNotice(false),
    undoShared: () => {
      setRawParams(undoTo.current.params)
      setFontChoice(undoTo.current.font)
      setSharedNotice(false)
    },
  }
}
