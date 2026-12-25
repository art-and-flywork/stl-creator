import { describe, expect, it } from 'vitest'
import { DEFAULTS, modelFile, replaceParams, toDefines } from './params'

const names = (defines: string[]) => defines.map((d) => d.split('=')[0])

describe('toDefines', () => {
  it('passes only what the single key model uses', () => {
    const defines = names(toDefines(DEFAULTS, 'key'))
    expect(modelFile('key')).toBe('key.scad')
    expect(defines).toEqual(expect.arrayContaining(['legend_text', 'row', 'heights', 'stem_slop']))
    expect(defines).not.toContain('left')
    expect(defines).not.toContain('half')
  })

  it('passes only what the set model uses', () => {
    const defines = names(toDefines(DEFAULTS, 'set'))
    expect(modelFile('set')).toBe('layouts/sofle.scad')
    expect(defines).toEqual(expect.arrayContaining(['left', 'right', 'half', 'heights', 'stem_slop']))
    expect(defines).not.toContain('legend_text')
    expect(defines).not.toContain('row')
  })
})

describe('replaceParams', () => {
  const current = { ...DEFAULTS, left: [['X']], legend_text: 'Q', stem_slop: 0.9 }

  it('keeps the legends of the set when the single key is reset', () => {
    const next = replaceParams('key', DEFAULTS, current)
    expect(next).toEqual({ ...DEFAULTS, left: [['X']] })
  })

  it('keeps the single key when the set is reset', () => {
    expect(replaceParams('set', DEFAULTS, current)).toEqual({ ...DEFAULTS, legend_text: 'Q' })
  })
})
