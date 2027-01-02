import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DEFAULT_FONT } from '../fonts/fonts'
import { toBase64Url } from '../share'
import { createSettings, pickSettings } from './createSettings'

const defaults = { width: 10, text: '' }
const font = { ...DEFAULT_FONT, id: 'pacifico', family: 'Pacifico' }
const store = createSettings({
  storageKey: 'box-stl',
  hash: 'box',
  defaults,
  clean: (p) => ({ ...p, width: Math.min(p.width, 50) }),
  font: { fallback: DEFAULT_FONT, used: (p) => p.text !== '' },
})

const open = (href: string) => vi.stubGlobal('location', new URL(href))
const stored = new Map<string, string>()

beforeEach(() => {
  stored.clear()
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => stored.get(key) ?? null,
    setItem: (key: string, value: string) => stored.set(key, value),
  })
  open('https://stl-creator.app/box/')
})
afterEach(() => vi.unstubAllGlobals())

describe('share links', () => {
  it('come back as the same settings', () => {
    const settings = { params: { width: 20, text: 'Tea' }, font }
    open(store.shareUrl(settings))
    expect(store.readShared(store.defaults)).toEqual(settings)
  })

  it('leave the font out when there is no text', () => {
    open(store.shareUrl({ params: { width: 20, text: '' }, font }))
    expect(store.readShared(store.defaults)?.font).toEqual(DEFAULT_FONT)
  })

  it('are kept in range', () => {
    open(`https://stl-creator.app/box/#box=${toBase64Url(JSON.stringify({ v: 1, p: { width: 999, other: 1 } }))}`)
    expect(store.readShared(store.defaults)?.params).toEqual({ width: 50, text: '' })
  })

  it('are ignored when broken, or for another creator', () => {
    open('https://stl-creator.app/box/#box=nonsense')
    expect(store.readShared(store.defaults)).toBeNull()
    open('https://stl-creator.app/box/#tray=e30')
    expect(store.readShared(store.defaults)).toBeNull()
  })
})

describe('saved settings', () => {
  it('come back, without settings that no longer exist', () => {
    stored.set('box-stl:params', JSON.stringify({ width: 30, old: true }))
    stored.set('box-stl:font', JSON.stringify(font))
    expect(store.load()).toEqual({ params: { width: 30, text: '' }, font })
  })

  it('are the defaults on a first visit', () => {
    expect(store.load()).toEqual(store.defaults)
  })
})

describe('pickSettings', () => {
  it('leaves the internals of the model out', () => {
    expect(pickSettings<typeof defaults>({ width: 1, text: 'a', eps: 0.01 }, ['width', 'text'])).toEqual({ width: 1, text: 'a' })
  })
})

describe('settings from an older version', () => {
  const renamed = createSettings({
    storageKey: 'box-stl',
    hash: 'box',
    defaults,
    upgrade: ({ size, ...saved }) => (size === undefined ? saved : { ...saved, width: size }),
  })

  it('are upgraded when loaded from the browser', () => {
    stored.set('box-stl:params', JSON.stringify({ size: 30, text: 'Tea' }))
    expect(renamed.load().params).toEqual({ width: 30, text: 'Tea' })
  })

  it('are upgraded when read from a link', () => {
    open(`https://stl-creator.app/box/#box=${toBase64Url(JSON.stringify({ v: 1, p: { size: 30 } }))}`)
    expect(renamed.readShared(renamed.defaults)?.params).toEqual({ width: 30, text: '' })
  })
})
