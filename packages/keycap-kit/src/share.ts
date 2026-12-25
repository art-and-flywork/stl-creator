// Shareable links: the whole configuration in the URL hash, as base64url JSON.
// Only settings that differ from the .scad defaults are included, so links
// stay short and pick up future default changes for untouched settings.
import { changedFrom, clearHash, CREATORS, creatorUrl, fromBase64Url, mergeKnown, toBase64Url } from '@stl-creator/stl-kit'
import { DEFAULT_FONT, type FontChoice } from '@stl-creator/stl-kit/fonts'
import { DEFAULTS, ownParams, type Mode, type Params } from './params'

export interface SharedSet {
  mode: Mode
  params: Params
  font: FontChoice
}

interface Payload {
  v: 1
  m: Mode
  p: Partial<Params>
  f?: FontChoice
}

const PREFIX = '#set='

export function shareUrl({ mode, params, font }: SharedSet): string {
  const payload: Payload = { v: 1, m: mode, p: ownParams(mode, changedFrom(DEFAULTS, params)) }
  if (JSON.stringify(font) !== JSON.stringify(DEFAULT_FONT)) payload.f = font
  const url = new URL(location.href)
  url.hash = PREFIX.slice(1) + toBase64Url(JSON.stringify(payload))
  return url.toString()
}

/** The set in the current URL, or null when there is none or it is invalid. */
export function readSharedSet(): SharedSet | null {
  if (!location.hash.startsWith(PREFIX)) return null
  try {
    const payload = JSON.parse(fromBase64Url(location.hash.slice(PREFIX.length))) as Payload
    if (payload.v !== 1) return null
    // keep only known settings with the same shape as their default
    const params = mergeKnown(DEFAULTS, payload.p ?? {})
    const font = payload.f?.id ? { ...DEFAULT_FONT, ...payload.f } : DEFAULT_FONT
    return { mode: payload.m === 'key' ? 'key' : 'set', params, font }
  } catch {
    return null
  }
}

/** Remove the set from the address bar once it has been applied. */
export function clearSharedSet() {
  clearHash()
}

/** Address of the creator for one key or for the whole set. */
export function keycapUrl(mode: Mode): string {
  const id = mode === 'key' ? 'single-keycap' : 'keycaps'
  return creatorUrl(CREATORS.find((c) => c.id === id)!)
}

/**
 * Where a shared link for the other creator belongs, or null when it is for
 * this one. Both used to be one creator at /keycaps/, so older links for a
 * single key still point there.
 */
export function otherCreatorLink(mode: Mode): string | null {
  const shared = readSharedSet()
  return shared && shared.mode !== mode ? keycapUrl(shared.mode) + location.hash : null
}
