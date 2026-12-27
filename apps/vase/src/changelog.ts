import type { Changelog } from '@stl-creator/stl-kit'

// What changed in this creator, newest first, in plain words for visitors.
// Add an entry for every change a visitor can see or print, and bump the
// version: patch for fixes, minor for new settings, major for a new design.
export const CHANGELOG: Changelog = [
  {
    version: '1.1.4',
    date: '2026-12-27',
    changes: ['The logo is now at the top and takes you back to all models.'],
  },
  {
    version: '1.1.3',
    date: '2026-12-27',
    changes: ['Easier to read: new lettering for headings and text, with slightly larger labels.'],
  },
  {
    version: '1.1.2',
    date: '2026-12-25',
    changes: ['The note after a download now names the license.'],
  },
  {
    version: '1.1.1',
    date: '2026-12-23',
    changes: [
      'New license, the GNU AGPL-3.0: you may now also sell what you print.',
    ],
  },
  {
    version: '1.1.0',
    date: '2026-10-21',
    changes: [
      'Choose how many sides the vase has, from a faceted 4 to perfectly round.',
    ],
  },
  {
    version: '1.0.0',
    date: '2026-10-21',
    changes: [
      'First release: set the height, bottom and upper radius, wall thickness and bulges.',
    ],
  },
]
