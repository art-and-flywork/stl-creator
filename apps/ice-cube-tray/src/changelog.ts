import type { Changelog } from '@stl-creator/stl-kit'

// What changed in this creator, newest first, in plain words for visitors.
// Add an entry for every change a visitor can see or print, and bump the
// version: patch for fixes, minor for new settings, major for a new design.
export const CHANGELOG: Changelog = [
  {
    version: '1.1.2',
    date: '2026-12-27',
    changes: ['The logo is now at the top and takes you back to all models.'],
  },
  {
    version: '1.1.1',
    date: '2026-12-27',
    changes: ['Easier to read: new lettering for headings and text, with slightly larger labels.'],
  },
  {
    version: '1.1.0',
    date: '2026-12-27',
    changes: [
      'Stronger tray: the rim now sticks out 5 mm all around, with a sloped underside that prints without supports.',
      'The whole tray is 10 mm wider and longer. The ice cubes stay the same size.',
    ],
  },
  {
    version: '1.0.1',
    date: '2026-12-25',
    changes: ['The note after a download now names the license.'],
  },
  {
    version: '1.0.0',
    date: '2026-12-25',
    changes: [
      'First release: an ice cube tray with your own ice cube size, columns and rows.',
    ],
  },
]
