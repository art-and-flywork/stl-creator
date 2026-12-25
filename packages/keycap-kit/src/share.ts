// Shareable links: the whole configuration in the URL hash, as base64url JSON.
// Only settings that differ from the .scad defaults are included, so links
// stay short and pick up future default changes for untouched settings.
import { changedFont, changedFrom, CREATORS, creatorUrl, hashUrl, mergeKnown, readHash, sharedFont, type SharePayload } from '@stl-creator/stl-kit'
import { DEFAULT_FONT, type FontChoice } from '@stl-creator/stl-kit/fonts'
import { DEFAULTS, ownParams, type Mode, type Params } from './params'

export interface SharedSet {
  mode: Mode
  params: Params
  font: FontChoice
}

interface Payload extends SharePayload<Params> {
  m: Mode
}

const HASH = 'set'

export function shareUrl({ mode, params, font }: SharedSet): string {
  const payload: Payload = {
    v: 1,
    m: mode,
    p: ownParams(mode, changedFrom(DEFAULTS, params)),
    ...changedFont(font, DEFAULT_FONT),
  }
  return hashUrl(HASH, payload)
}

/** The set in the current URL, or null when there is none or it is invalid. */
export function readSharedSet(): SharedSet | null {
  const payload = readHash<Params>(HASH) as Payload | null
  if (!payload) return null
  return {
    mode: payload.m === 'key' ? 'key' : 'set',
    // only known settings with the same shape as their default
    params: mergeKnown(DEFAULTS, payload.p ?? {}),
    font: sharedFont(payload.f, DEFAULT_FONT),
  }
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
