import { COMMON_FAQ, Faq, InfoSheet, usageSection } from '@stl-creator/stl-kit'
import { CHANGELOG } from './changelog'

const FAQ = [
  {
    q: 'Which size do I fill in for my drawer?',
    a: 'Measure the inside of the drawer and stay a few millimetres under it. Length, width and height are the outside of the closed box, lid included. The room inside the box is shown under the sliders.',
  },
  {
    q: 'The lid is too tight or too loose. What now?',
    a: 'Change “Room around the lid” by 0.05 or 0.1 mm and print only the lid again. More room makes it looser.',
  },
  {
    q: 'How deep should the text be?',
    a: 'With 0.2 mm layers, 0.6 mm is three layers and easy to read. A depth of 0.2 mm is one layer and hard to see.',
  },
  {
    q: 'How big does the text get?',
    a: 'As big as fits on the lid: nearly the full length, or 60% of the width for short words. The size in mm is shown under the text box.',
  },
  {
    q: 'Can I print one lid for a box I already have?',
    a: 'Yes. Keep the same sizes, change the text and choose “Lid” under Download.',
  },
  ...COMMON_FAQ,
]

/** About the storage box creator, as a drawing sheet over it. */
export function Info({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <InfoSheet
      open={open}
      onClose={onClose}
      title="About the storage box"
      lead="Set the length, width and height of a box with a lid, and write on the lid what is in it. Download the STL, ready to print."
      sections={[
        {
          id: 'print-tips',
          title: 'Print tips',
          body: (
            <ul>
              <li>
                <strong>Print it as exported.</strong> The box stands on its bottom, the lid lies upside down with the
                text on the bed. No supports needed.
              </li>
              <li>
                <strong>Too big for your bed?</strong> The box and the lid lie next to each other. Download them one at
                a time to print them separately.
              </li>
              <li>
                <strong>Check your printer's size.</strong> The sliders go up to 420 × 420 × 500 mm, which is more than
                most printers can make.
              </li>
              <li>
                <strong>Text.</strong> Fonts with an even stroke of 1 mm or more print cleanest. Clean the bed well:
                the top of the lid is the first layer.
              </li>
              <li>
                <strong>Tall boxes.</strong> Use a wall of 1.6 mm or more, and a brim when the box is narrow.
              </li>
              <li>
                <strong>Food.</strong> Printed plastic has fine grooves that are hard to clean. Keep food in its own
                wrapper.
              </li>
            </ul>
          ),
        },
        { id: 'faq', title: 'FAQ', body: <Faq items={FAQ} /> },
        usageSection(),
      ]}
      changelog={CHANGELOG}
      titleBlock={[
        { label: 'Title', value: 'Storage box with lid' },
        { label: 'Units', value: 'mm' },
        { label: 'License', value: 'CC BY-NC 4.0' },
      ]}
    />
  )
}
