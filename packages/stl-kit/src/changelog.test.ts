import { describe, expect, it } from 'vitest'
import { checkChangelog, compareVersions, currentVersion, formatReleaseDate } from './changelog'

describe('changelog', () => {
  const good = [
    { version: '1.1.0', date: '2026-10-22', changes: ['New slider'] },
    { version: '1.0.0', date: '2026-10-21', changes: ['First release'] },
  ]

  it('takes the newest entry as the current version', () => {
    expect(currentVersion(good)).toBe('1.1.0')
  })

  it('accepts a well-formed changelog', () => {
    expect(checkChangelog(good)).toEqual([])
  })

  it('flags an empty changelog', () => {
    expect(checkChangelog([])).toEqual(['the changelog is empty'])
  })

  it('flags bad versions, dates and empty entries', () => {
    expect(checkChangelog([{ version: 'v1', date: '21-10-2026', changes: [] }])).toHaveLength(3)
  })

  it('flags entries out of order', () => {
    expect(checkChangelog([...good].reverse())).toEqual([
      '1.0.0 is not newer than 1.1.0',
      '1.0.0 is dated before 1.1.0',
    ])
  })

  it('compares versions by number, not text', () => {
    expect(compareVersions('1.10.0', '1.9.0')).toBeGreaterThan(0)
    expect(compareVersions('1.0.0', '1.0.0')).toBe(0)
  })

  it('formats dates the same in every time zone', () => {
    expect(formatReleaseDate('2026-10-21')).toBe('21 Oct 2026')
  })
})
