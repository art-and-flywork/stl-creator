import { describe, expect, it } from 'vitest'
import { fillRoot } from './prerender'

const PAGE = '<body><div id="root"></div></body>'

describe('fillRoot', () => {
  it('puts the markup in the root element, dollar signs included', () => {
    expect(fillRoot(PAGE, "<h1>A $& B $' C</h1>")).toBe(`<body><div id="root"><h1>A $& B $' C</h1></div></body>`)
  })

  it('fails the build when there is nothing to fill or show', () => {
    expect(() => fillRoot('<body></body>', '<h1>Vase</h1>')).toThrow('no <div id="root">')
    expect(() => fillRoot(PAGE, '')).toThrow('no h1')
  })

  it('fails the build when a page has more than one h1', () => {
    expect(() => fillRoot(PAGE, '<h1>Vase</h1><h1 class="b">About</h1>')).toThrow('2 h1s')
  })
})
