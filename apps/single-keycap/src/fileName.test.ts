import { expect, it } from 'vitest'
import { fileName } from './fileName'

it('names the file after the legend and row', () => {
  expect(fileName({ legend_text: 'F', row: 2 })).toBe('F-row2.stl')
  expect(fileName({ legend_text: '', row: 0 })).toBe('blank-row0.stl')
  expect(fileName({ legend_text: '←', row: 4 })).toBe('symbol-row4.stl')
})
