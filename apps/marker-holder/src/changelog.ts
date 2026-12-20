import type { Changelog } from '@stl-creator/stl-kit'

// What changed in this creator, newest first, in plain words for visitors.
// Add an entry for every change a visitor can see or print, and bump the
// version: patch for fixes, minor for new settings, major for a new design.
export const CHANGELOG: Changelog = [
  {
    version: '1.0.0',
    date: '2026-12-20',
    changes: [
      'First release: a block with rows of square cells that hold your markers at an angle, caps to the front, lattice windows in the outer walls and an angled bottom to save filament, and a wall plate with clips for the honeycomb storage wall.',
      'The block slides down over two tapered rails on the wall plate, or stands on its own on a table.',
      'Set how many markers go side by side and in how many rows, the angle, the marker thickness, the dividers and how deep the cells are. Round and square markers both fit.',
    ],
  },
]
