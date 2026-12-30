import type { Changelog } from '@stl-creator/stl-kit'

// What changed in this creator, newest first, in plain words for visitors.
// Add an entry for every change a visitor can see or print, and bump the
// version: patch for fixes, minor for new settings, major for a new design.
export const CHANGELOG: Changelog = [
  {
    version: '1.1.0',
    date: '2026-12-30',
    changes: ['A new font list: 30 fonts that print well, each shown in its own letters. Fonts you chose before keep working.'],
  },
  {
    version: '1.0.5',
    date: '2026-12-27',
    changes: ['The logo is now at the top and takes you back to all models.'],
  },
  {
    version: '1.0.4',
    date: '2026-12-27',
    changes: ['Easier to read: new lettering for headings and text, with slightly larger labels.'],
  },
  {
    version: '1.0.3',
    date: '2026-12-25',
    changes: ['The note after a download now names the license.'],
  },
  {
    version: '1.0.2',
    date: '2026-12-25',
    changes: [
      'New license, the GNU AGPL-3.0: you may now also sell what you print.',
    ],
  },
  {
    version: '1.0.1',
    date: '2026-12-25',
    changes: ['Clearer description of the profile in the info sheet.'],
  },
  {
    version: '1.0.0',
    date: '2026-12-25',
    changes: [
      'First release as its own creator: one keycap with your own legend. It used to be part of the Sofle keycaps creator.',
    ],
  },
]
