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
      'New: an optional paper cutter next to the tag. A frame with small teeth that perforates your paper to exactly the right size.',
      'The edges reach much further over the paper, so it stays in place better.',
      'The cap fits more tightly, and you can set how tight.',
      'The key label is now called key tag, and a picture shows it put together.',
      'New: border width and tag thickness.',
    ],
  },
  {
    version: '1.0.0',
    date: '2026-12-25',
    changes: ['First release: a key tag for a paper name card in your own size, with a cap and a closed or open back.'],
  },
]
