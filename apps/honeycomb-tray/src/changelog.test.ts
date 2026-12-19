import { checkChangelog } from '@stl-creator/stl-kit/changelog'
import { expect, it } from 'vitest'
import { CHANGELOG } from './changelog'

it('has a well-formed changelog, newest first', () => {
  expect(checkChangelog(CHANGELOG)).toEqual([])
})
