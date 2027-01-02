// The settings of one creator: defaults, what is kept in the browser, and
// share links. A link holds only what differs from the defaults, as base64url
// JSON in the URL hash, so it stays short and picks up new defaults.
import { DEFAULT_FONT, loadFontChoice, saveFontChoice, type FontChoice } from '../fonts/fonts'
import { changedFrom, fromBase64Url, mergeKnown, toBase64Url } from '../share'
import { loadStored, saveStored } from '../storage'

export interface Settings<P> {
  params: P
  /** The Google font of the text; creators without text ignore it. */
  font: FontChoice
}

/** What `useSettings` needs to know about a creator's settings. */
export interface SettingsStore<P> {
  defaults: Settings<P>
  /** Keeps every setting in a valid range. */
  clean: (params: P) => P
  load: () => Settings<P>
  save: (settings: Settings<P>) => void
  /** The settings in the current URL, or null when there are none or they are invalid. */
  readShared: (stored: Settings<P>) => Settings<P> | null
  /** Address of another creator that the link in the current URL is for. */
  redirect?: () => string | null
}

interface Options<P> {
  /** Start of the localStorage keys. Changing it loses what visitors saved. */
  storageKey: string
  /** Name in the URL hash. Changing it breaks shared links. */
  hash: string
  defaults: P
  clean?: (params: P) => P
  /** Turns settings saved or shared by an older version into the current ones, before unknown names are dropped. */
  upgrade?: (saved: Record<string, unknown>) => Record<string, unknown>
  /** For creators with text in a font of choice. */
  font?: {
    fallback: FontChoice
    /** Whether these settings use the font at all; without text it stays out of the link. */
    used?: (params: P) => boolean
  }
}

export interface CreatorSettings<P> extends SettingsStore<P> {
  shareUrl: (settings: Settings<P>) => string
}

export function createSettings<P extends object>({
  storageKey,
  hash,
  defaults,
  clean = (params) => params,
  upgrade = (saved) => saved,
  font,
}: Options<P>): CreatorSettings<P> {
  const paramsKey = `${storageKey}:params`
  const fontKey = `${storageKey}:font`
  const fallback = font?.fallback ?? DEFAULT_FONT
  return {
    defaults: { params: defaults, font: fallback },
    clean,
    load: () => ({
      params: loadStored(paramsKey, { ...defaults }, (_, saved) => clean(knownFrom(defaults, upgrade(saved as Record<string, unknown>)))),
      font: font ? loadFontChoice(fontKey, fallback) : fallback,
    }),
    save: (settings) => {
      saveStored(paramsKey, clean(settings.params))
      if (font) saveFontChoice(fontKey, settings.font)
    },
    shareUrl: (settings) => {
      const withFont = font && (font.used?.(settings.params) ?? true)
      return hashUrl(hash, {
        v: 1,
        p: changedFrom(defaults, settings.params),
        ...(withFont ? changedFont(settings.font, fallback) : {}),
      })
    },
    readShared: () => {
      const payload = readHash<P>(hash)
      if (!payload) return null
      return { params: clean(mergeKnown(defaults, upgrade((payload.p ?? {}) as Record<string, unknown>))), font: sharedFont(payload.f, fallback) }
    },
  }
}

/** The settings of a model among all top-level values of its .scad file. */
export function pickSettings<P extends object>(scad: Record<string, unknown>, names: readonly (keyof P & string)[]): P {
  return Object.fromEntries(names.filter((name) => name in scad).map((name) => [name, scad[name]])) as P
}

/** Defaults overlaid with saved settings; names that no longer exist don't linger. */
export function knownFrom<P extends object>(defaults: P, saved: unknown): P {
  return { ...defaults, ...Object.fromEntries(Object.entries(saved as object).filter(([key]) => key in defaults)) }
}

export interface SharePayload<P> {
  v: 1
  p?: Partial<P>
  f?: FontChoice
}

export function hashUrl(hash: string, payload: SharePayload<object>): string {
  const url = new URL(location.href)
  url.hash = `${hash}=${toBase64Url(JSON.stringify(payload))}`
  return url.toString()
}

export function readHash<P>(hash: string): SharePayload<P> | null {
  const prefix = `#${hash}=`
  // no location while the page is prerendered
  if (typeof location === 'undefined' || !location.hash.startsWith(prefix)) return null
  try {
    const payload = JSON.parse(fromBase64Url(location.hash.slice(prefix.length)))
    return payload.v === 1 ? payload : null
  } catch {
    return null
  }
}

/** The font for in a link, only when it isn't the default. */
export function changedFont(font: FontChoice, fallback: FontChoice): { f?: FontChoice } {
  return JSON.stringify(font) === JSON.stringify(fallback) ? {} : { f: font }
}

export function sharedFont(font: Partial<FontChoice> | undefined, fallback: FontChoice): FontChoice {
  return font?.id ? { ...fallback, ...font } : fallback
}
