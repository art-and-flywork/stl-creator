import { COMMON_FAQ, Faq, InfoSheet, usageSection } from '@stl-creator/stl-kit'
import { CHANGELOG } from './changelog'

const FAQ = [
  {
    q: 'How do I print two colours with one nozzle?',
    a: 'The text, the edge and the ring around the hole all start at the same height. In your slicer, go to the preview after slicing, drag the layer slider to the first layer above the tag thickness, and add a filament change or a pause there. The printer stops at that layer, you swap the filament, and it prints the rest in the second colour.',
  },
  {
    q: 'Can I print it in one colour?',
    a: 'Yes. The text stands out from the tag, so you can also read it in one colour.',
  },
  {
    q: 'Which font works best?',
    a: 'One with thick, even strokes. Thin strokes can disappear on a small tag. Check the sliced preview: every letter should be complete.',
  },
  {
    q: 'I want to change the text later. Is that possible?',
    a: 'Not on this tag, the text is printed. The “Key tag for paper” creator makes a tag with a paper card that you can replace.',
  },
  ...COMMON_FAQ,
]

/** About the key tag creator, as a drawing sheet over it. */
export function Info({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <InfoSheet
      open={open}
      onClose={onClose}
      title="About the key tag with text"
      lead="Type one or two lines, pick a font and set the size. The text and the edge are raised, so one filament change gives them their own colour. Download one STL, ready to print."
      sections={[
        {
          id: 'print-tips',
          title: 'Print tips',
          body: (
            <ul>
              <li>
                <strong>Print it flat,</strong> text up, as exported. No supports needed.
              </li>
              <li>
                <strong>Two colours.</strong> Add a filament change at the tag thickness (2 mm by default). The panel shows
                the layer for layers of 0.2 mm; with other layers, pick the first layer above that height.
              </li>
              <li>
                <strong>Light on dark.</strong> Light filament lets a dark colour under it show through. Raise the text by 0.8 mm
                or more, or print dark text on a light tag.
              </li>
              <li>
                <strong>Small letters.</strong> Short words get the biggest letters. For long words, make the tag longer or
                use two lines.
              </li>
              <li>
                <strong>Material.</strong> PLA works. PETG is tougher on a busy key ring and in a hot car. Use the same
                material for both colours, so they stick together.
              </li>
            </ul>
          ),
        },
        { id: 'faq', title: 'FAQ', body: <Faq items={FAQ} /> },
        usageSection(),
      ]}
      changelog={CHANGELOG}
      titleBlock={[
        { label: 'Title', value: 'Key tag with text' },
        { label: 'Units', value: 'mm' },
        { label: 'License', value: 'AGPL-3.0' },
      ]}
    />
  )
}
