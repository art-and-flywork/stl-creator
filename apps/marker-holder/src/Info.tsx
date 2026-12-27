import { COMMON_FAQ, Ext, Faq, InfoSheet, usageSection } from '@stl-creator/stl-kit'
import { CHANGELOG } from './changelog'

const WALL_URL = 'https://www.printables.com/model/152592-honeycomb-storage-wall'

const FAQ = [
  {
    q: 'What are the two parts?',
    a: 'The holder is a block with a grid of cells for your markers, at the angle you pick. The wall plate clips onto the honeycomb storage wall and has two tapered grooves in the front. The two rails on the back of the holder slide down into them until it sits tight, and lifts off again to take it to your desk.',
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
    q: 'Why do the markers lie at an angle?',
    a: 'So the caps point at you and you read their colour names from the front, while the markers rest in the cells and can’t slide out. A higher angle makes the holder taller and less deep.',
  },
  {
    q: 'What thickness should I set?',
    a: 'Measure the thickest part of the end that goes in, without the cap: the diameter of a round marker, or the side of a square one. Each cell is 1 mm wider than that. If your caps are wider than the markers, make the dividers thicker so the caps don’t bump.',
  },
  {
    q: 'Why is the wall plate wider than my holder?',
    a: 'Two clips side by side need a plate of at least 71 mm wide. A narrower holder still hangs on it. The plate is always as tall as the back of the holder.',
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
          Set how many markers go side by side and in how many rows, how steep they lie, how thick they are and how deep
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
                <strong>Lay the holder on its side.</strong> In the slicer, turn the holder 90° so one side lies on the
                bed. Then the cells print as upright walls with short bridges, without supports. Standing up, the
                underside of each cell overhangs too much below about 45°.
              </li>
              <li>
                <strong>Print the wall plate lying down.</strong> Turn it so the flat front with the grooves lies on the
                bed and the clips point up. That is quick and needs no supports. The rails on the holder stick out
                only 4 mm, so the holder still lies fine on its side.
              </li>
              <li>
                <strong>Low infill for the holder.</strong> The outer walls are open lattice, the rest of the block is solid between the cells. 10–15% infill keeps it
                light and quick to print; 3 walls are plenty.
              </li>
              <li>
                <strong>Strong clips.</strong> The clips carry everything. Use 4 walls (perimeters) or more on the wall
                plate, so the clips are nearly solid.
              </li>
              <li>
                <strong>Fit of the rails.</strong> The grooves have 0.3 mm of room all round and taper like the rails, so the holder wedges tight as it slides down. If it is too tight,
                clean the grooves or print the wall plate at 101% in the slicer; if it rattles, print the holder at
                101%.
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
        { label: 'License', value: 'AGPL-3.0' },
      ]}
    />
  )
}
