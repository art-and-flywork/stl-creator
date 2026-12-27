import type { Changelog } from '@stl-creator/stl-kit'

// What changed in this creator, newest first, in plain words for visitors.
// Add an entry for every change a visitor can see or print, and bump the
// version: patch for fixes, minor for new settings, major for a new design.
export const CHANGELOG: Changelog = [
  {
    version: '1.0.5',
    date: '2026-12-27',
    changes: [
      'The wall plate is now exactly as tall as the back of the holder, so it no longer sticks out above it. On a low holder the plate has one row of clips instead of two.',
      'The top corners of the wall plate are now square, like the holder.',
    ],
  },
  {
    version: '1.0.4',
    date: '2026-12-27',
    changes: ['The logo is now at the top and takes you back to all models.'],
  },
  {
    version: '1.0.3',
    date: '2026-12-27',
    changes: ['Easier to read: new lettering for headings and text, with slightly larger labels.'],
  },
  {
    version: '1.0.2',
    date: '2026-12-25',
    changes: ['The note after a download now names the license.'],
  },
  {
    version: '1.0.1',
    date: '2026-12-23',
    changes: [
      'New license, the GNU AGPL-3.0: you may now also sell what you print.',
    ],
  },
  {
    version: '1.0.0',
    date: '2026-12-20',
    changes: [
      'First release: a block with rows of square cells that hold your markers at an angle, caps to the front, lattice windows in the outer walls and an angled bottom to save filament, and a wall plate with clips for the honeycomb storage wall.',
      'Two tapered rails on the back of the block slide down into grooves in the wall plate; the block also stands on its own on a table. The wall plate prints lying on its flat front.',
      'Set how many markers go side by side and in how many rows, the angle, the marker thickness, the dividers and how deep the cells are. Round and square markers both fit.',
    ],
  },
]
