import type { Changelog } from '@stl-creator/stl-kit'

// What changed in this creator, newest first, in plain words for visitors.
// Add an entry for every change a visitor can see or print, and bump the
// version: patch for fixes, minor for new settings, major for a new design.
export const CHANGELOG: Changelog = [
  {
    version: '1.3.5',
    date: '2026-12-27',
    changes: ['The logo is now at the top and takes you back to all models.'],
  },
  {
    version: '1.3.4',
    date: '2026-12-27',
    changes: ['Easier to read: new lettering for headings and text, with slightly larger labels.'],
  },
  {
    version: '1.3.3',
    date: '2026-12-25',
    changes: ['The note after a download now names the license.'],
  },
  {
    version: '1.3.2',
    date: '2026-12-23',
    changes: [
      'New license, the GNU AGPL-3.0: you may now also sell what you print.',
    ],
  },
  {
    version: '1.3.1',
    date: '2026-12-20',
    changes: [
      'Lower press handle by default: 15 mm instead of 25 mm.',
    ],
  },
  {
    version: '1.3.0',
    date: '2026-12-19',
    changes: [
      'New press handle: an arched grip with a round rim that prints without supports.',
      'Set how thick the handle is, from 3 to 7 mm (5 mm by default).',
      'Smoother rounded corners on bigger molds.',
    ],
  },
  {
    version: '1.2.0',
    date: '2026-10-21',
    changes: [
      'Set the length and height of the press handle.',
      'Simpler press handle: a plain rounded grip.',
    ],
  },
  {
    version: '1.1.0',
    date: '2026-10-21',
    changes: [
      'Set how soft the corners of the mold are.',
    ],
  },
  {
    version: '1.0.0',
    date: '2026-10-21',
    changes: [
      'First release: base, ring and press in one STL, with diameter, height and 3 to 5 corners.',
    ],
  },
]
