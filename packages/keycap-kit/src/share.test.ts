import { fromBase64Url, toBase64Url } from '@stl-creator/stl-kit'
import { DEFAULT_FONT } from '@stl-creator/stl-kit/fonts'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { DEFAULTS } from './params'
import { keycapUrl, otherCreatorLink, readSharedSet, shareUrl } from './share'

const open = (href: string) => vi.stubGlobal('location', new URL(href))
const link = (payload: object) => `https://stl-creator.app/keycaps/#set=${toBase64Url(JSON.stringify(payload))}`

afterEach(() => vi.unstubAllGlobals())

describe('shared links', () => {
  it('come back as the same settings', () => {
    open('https://stl-creator.app/single-keycap/')
    const params = { ...DEFAULTS, legend_text: 'Ω', row: 3 }
    open(shareUrl({ mode: 'key', params, font: DEFAULT_FONT }))
    expect(readSharedSet()).toEqual({ mode: 'key', params, font: DEFAULT_FONT })
  })

  it('leave out what only the other creator uses', () => {
    open('https://stl-creator.app/keycaps/')
    const url = shareUrl({ mode: 'set', params: { ...DEFAULTS, legend_text: 'Q', half: 'left' }, font: DEFAULT_FONT })
    expect(JSON.parse(fromBase64Url(url.split('#set=')[1])).p).toEqual({ half: 'left' })
  })
})

describe('otherCreatorLink', () => {
  it('sends an old link for a single key from the set to the single keycap creator', () => {
    const old = link({ v: 1, m: 'key', p: { legend_text: 'A' } })
    open(old)
    expect(otherCreatorLink('set')).toBe(keycapUrl('key') + new URL(old).hash)
    expect(otherCreatorLink('key')).toBeNull()
  })

  it('leaves links for the set, broken links and no link alone', () => {
    open(link({ v: 1, m: 'set', p: {} }))
    expect(otherCreatorLink('set')).toBeNull()
    open('https://stl-creator.app/keycaps/#set=nonsense')
    expect(otherCreatorLink('set')).toBeNull()
    open('https://stl-creator.app/keycaps/')
    expect(otherCreatorLink('set')).toBeNull()
  })
})
