import type { Changelog } from '@stl-creator/stl-kit'

// What changed in this creator, newest first, in plain words for visitors.
// Add an entry for every change a visitor can see or print, and bump the
// version: patch for fixes, minor for new settings, major for a new design.
export const CHANGELOG: Changelog = [
  {
    version: '1.1.0',
    date: '2026-12-26',
    changes: ['New: a paper cutter. A frame with small teeth that perforates your paper to exactly the right size. Choose it under Parts.'],
  },
  {
    version: '1.0.0',
    date: '2026-12-25',
    changes: ['First release: a key label for a paper name card in your own size, with a cap and a closed or open back.'],
  },
]
