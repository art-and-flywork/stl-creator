import type { Changelog } from '@stl-creator/stl-kit'

// What changed in this creator, newest first, in plain words for visitors.
// Add an entry for every change a visitor can see or print, and bump the
// version: patch for fixes, minor for new settings, major for a new design.
export const CHANGELOG: Changelog = [
  {
    version: '1.1.0',
    date: '2027-01-02',
    changes: [
      'New option: shallow grooves under the bottom, to help against corners that lift while printing.',
      'New option: a grip for your hand in the front, to lift a box when others stand close beside it.',
    ],
  },
  {
    version: '1.0.0',
    date: '2027-01-01',
    changes: [
      'First release: a box that stacks, in your own width, length and height.',
      'Holes in the walls save filament; closed corners and a stiff edge keep it strong.',
      'A lid that other boxes can stand on, a field for a label and an opening in the front, all optional.',
    ],
  },
]
