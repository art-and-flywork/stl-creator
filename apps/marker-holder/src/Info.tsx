import { COMMON_FAQ, Ext, Faq, InfoSheet, usageSection } from '@stl-creator/stl-kit'
import { CHANGELOG } from './changelog'

const WALL_URL = 'https://www.printables.com/model/152592-honeycomb-storage-wall'

const FAQ = [
  {
    q: 'What are the two parts?',
    a: 'The holder is a block with a grid of cells for your markers, at the angle you pick. The wall plate clips onto the honeycomb storage wall and has two tapered rails on the front. The holder slides down over those rails until it sits tight, and lifts off again to take it to your desk.',
  },
  {
    q: 'Do I need the wall plate?',
    a: 'No. The holder stands on its own on a table. Pick “Holder” under Parts to download just the block.',
  },
  {
    q: 'Which wall does the plate fit?',
    a: (
      <>
        The <Ext href={WALL_URL}>Honeycomb storage wall</Ext> by RostaP on Printables. The wall is their design; the
        plate uses the same clips as the honeycomb wall tray on this site.
      </>
    ),
  },
  {
    q: 'Why do the markers lean forward?',
    a: 'So you see the caps and their colour names from the front. Set the angle to 0 for markers standing straight up.',
  },
  {
    q: 'What thickness should I set?',
    a: 'Measure the thickest part of the end that goes in, without the cap: the diameter of a round marker, or the side of a square one. Each cell is 1 mm wider than that. If your caps are wider than the markers, make the dividers thicker so the caps don’t bump.',
  },
  {
    q: 'Why does the wall plate stick out above a small holder?',
    a: 'The four clips need a plate of at least 72 × 80 mm. A smaller holder still hangs on it; the plate is just a bit bigger.',
  },
  ...COMMON_FAQ,
]

/** About the angled marker holder creator, as a drawing sheet over it. */
export function Info({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <InfoSheet
      open={open}
      onClose={onClose}
      title="About the angled marker holder"
      lead={
        <>
          Set how many markers go side by side and in how many rows, how far they lean, how thick they are and how deep
          the cells are. You get a holder that stands on a table, and a wall plate for the{' '}
          <Ext href={WALL_URL}>Honeycomb storage wall</Ext> by RostaP that the holder slides onto. Download both in
          one STL, or each on its own.
        </>
      }
      sections={[
        {
          id: 'print-tips',
          title: 'Print tips',
          body: (
            <ul>
              <li>
                <strong>Print both parts standing.</strong> Print the STL as exported: the holder on its flat bottom,
                the wall plate upright with the clips pointing back. No supports needed.
              </li>
              <li>
                <strong>Low infill for the holder.</strong> The block is solid under the cells. 10–15% infill keeps it
                light and quick to print; 3 walls are plenty.
              </li>
              <li>
                <strong>Strong clips.</strong> The clips carry everything. Use 4 walls (perimeters) or more on the wall
                plate, so the clips are nearly solid.
              </li>
              <li>
                <strong>Fit of the rails.</strong> The grooves have 0.3 mm of room all round and taper like the rails, so the holder wedges tight as it slides down. If it is too tight,
                clean the grooves or scale the holder up by 1% in the slicer; if it rattles, print the wall plate at
                101%.
              </li>
              <li>
                <strong>Steep angles.</strong> The cells print without supports. Past about 45° the upper side of each cell
                overhangs more and can get a little rough; slow outer walls help.
              </li>
              <li>
                <strong>Filament.</strong> PLA is fine for the holder. PETG gives the clips a little flex, so they snap
                into the wall better and break less.
              </li>
            </ul>
          ),
        },
        { id: 'faq', title: 'FAQ', body: <Faq items={FAQ} /> },
        usageSection(),
        {
          id: 'credits',
          title: 'Credits',
          body: (
            <p>
              The honeycomb storage wall itself is designed by RostaP: <Ext href={WALL_URL}>Honeycomb storage wall on
              Printables</Ext>. This wall plate and its clips are made to fit it.
            </p>
          ),
        },
      ]}
      changelog={CHANGELOG}
      titleBlock={[
        { label: 'Title', value: 'Angled marker holder' },
        { label: 'Units', value: 'mm' },
        { label: 'License', value: 'CC BY-NC 4.0' },
      ]}
    />
  )
}
