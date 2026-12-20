import type { Changelog } from '@stl-creator/stl-kit'

// What changed in this creator, newest first, in plain words for visitors.
// Add an entry for every change a visitor can see or print, and bump the
// version: patch for fixes, minor for new settings, major for a new design.
export const CHANGELOG: Changelog = [
  {
    version: '1.0.1',
    date: '2026-12-20',
    changes: ['Clearer description of the profile in the info sheet.'],
  },
  {
    version: '1.0.0',
    date: '2026-10-21',
    changes: [
      'First release: sculpted keycaps for the Sofle, one key or the whole set, with your own legends.',
    ],
  },
]
