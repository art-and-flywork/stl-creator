import { useEffect, useState } from 'react'
import { loadFont, type FontChoice, type LoadedFont } from './fonts'

export type FontStatus = 'loading' | 'ready' | 'error'

/**
 * Loads the chosen font. While another one loads, `font` is still the previous
 * one, so previews don't flicker. With `needed` false nothing is downloaded.
 */
export function useFont(choice: FontChoice, needed = true): { font: LoadedFont | null; fontStatus: FontStatus } {
  const [result, setResult] = useState<{ key: string; font: LoadedFont | null } | null>(null)
  const key = `${choice.id}-${choice.weight}-${choice.italic}`

  useEffect(() => {
    if (!needed) return
    let current = true
    loadFont(choice).then(
      (font) => current && setResult({ key, font }),
      () => current && setResult({ key, font: null }),
    )
    return () => {
      current = false
    }
  }, [choice, key, needed])

  return {
    font: result?.font ?? null,
    fontStatus: result?.key !== key ? 'loading' : result.font ? 'ready' : 'error',
  }
}
