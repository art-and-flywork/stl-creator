import type { Changelog } from '@stl-creator/stl-kit'

// What changed in this creator, newest first, in plain words for visitors.
// Add an entry for every change a visitor can see or print, and bump the
// version: patch for fixes, minor for new settings, major for a new design.
export const CHANGELOG: Changelog = [
  {
    version: '1.0.0',
    date: '2026-12-20',
    changes: [
      'First release: a block for markers with the holes at an angle, and a wall plate with clips for the honeycomb storage wall.',
      'The block slides down over dovetail rails on the wall plate, or stands on its own on a table.',
      'Set how many markers go side by side and front to back, the angle, the marker thickness, the space between them and how deep they go in.',
    ],
  },
]
