import { COMMON_FAQ, Ext, Faq, InfoSheet, usageSection } from '@stl-creator/stl-kit'
import { CHANGELOG } from './changelog'

const WALL_URL = 'https://www.printables.com/model/152592-honeycomb-storage-wall'

const FAQ = [
  {
    q: 'Which wall does this fit?',
    a: (
      <>
        The <Ext href={WALL_URL}>Honeycomb storage wall</Ext> by RostaP on Printables. The wall is their design; this
        creator only makes trays for it.
      </>
    ),
  },
  {
    q: 'Where do the clips go?',
    a: 'The holes in the wall are 41 mm apart side to side and 47.2 mm up and down. The four clips always land on those steps, as far apart as your tray allows. The hints under width and height show how many holes apart they are.',
  },
  {
    q: 'Why is the smallest tray 72 × 80 mm?',
    a: 'That is the smallest size where four clips still fit, one wall hole apart in both directions.',
  },
  {
    q: 'Why is the back plate taller than the tray?',
    a: 'It stands 30 mm above the front and sides, so the top clips sit higher and the tray hangs steady when it is full.',
  },
  {
    q: 'How big does the label get?',
    a: 'The label goes on the back plate above the tray, between the round corners. The text is scaled to fill that space as far as it fits, so short words get bigger letters. The preview under the text box shows the size in mm.',
  },
  {
    q: 'Can I make the front lower?',
    a: 'Yes, with “Lower front”. The sides then slope down from the back plate to the front. The front always keeps at least 25 mm, so things stay in.',
  },
  {
    q: 'What is the opening in the bottom for?',
    a: 'Dust, crumbs and small bits fall through instead of piling up. Make it as wide as the inside for a sleeve with feet, or set it to 0 for a closed bottom.',
  },
  ...COMMON_FAQ,
]

/** About the honeycomb wall tray creator, as a drawing sheet over it. */
export function Info({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <InfoSheet
      open={open}
      onClose={onClose}
      title="About the honeycomb wall tray"
      lead={
        <>
          Set the width, height and depth of a tray for the{' '}
          <Ext href={WALL_URL}>Honeycomb storage wall</Ext> by RostaP, how low the front is, how many dividers it
          has and how wide the opening in the bottom is, and put a label on top. The front gets a honeycomb pattern
          and the back gets four clips on the wall's hole grid. Download one STL, ready to print.
        </>
      }
      sections={[
        {
          id: 'print-tips',
          title: 'Print tips',
          body: (
            <ul>
              <li>
                <strong>Print it standing.</strong> Print the STL as exported: bottom on the bed, back plate upright.
                The clips then have their pointed side down, so every slope stays printable. No supports needed.
              </li>
              <li>
                <strong>Strong clips.</strong> The clips carry everything. Use 4 walls (perimeters) or more, so the
                clips are nearly solid. Infill of 15–20% is enough for the rest.
              </li>
              <li>
                <strong>Bed adhesion.</strong> A tall, shallow tray can wobble near the top of the print. Add a brim
                when the tray is more than about three times as tall as it is deep.
              </li>
              <li>
                <strong>Opening in the bottom.</strong> Its sides are at 45° and its top is a bridge. If a wide bridge
                sags on your printer, make the opening narrower or turn up the fan for bridges. Dividers over the
                opening bridge from front to back as well.
              </li>
              <li>
                <strong>Honeycomb front.</strong> A 0.4 mm nozzle and 0.2 mm layers print the holes cleanly. Slow
                outer walls help the small hexagons stay sharp.
              </li>
              <li>
                <strong>Label.</strong> The text is cut 1 mm deep. Bold fonts and letters of 8 mm or more print
                cleanest; thin script fonts can fill in.
              </li>
              <li>
                <strong>Filament.</strong> PLA works for light things. PETG is tougher and gives the clips a little
                flex, so they snap in better and break less.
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
              Printables</Ext>. This tray and its clips are made to fit it.
            </p>
          ),
        },
      ]}
      changelog={CHANGELOG}
      titleBlock={[
        { label: 'Title', value: 'Honeycomb wall tray' },
        { label: 'Units', value: 'mm' },
        { label: 'License', value: 'CC BY-NC 4.0' },
      ]}
    />
  )
}
