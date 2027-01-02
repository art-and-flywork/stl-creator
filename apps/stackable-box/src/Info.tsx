import { COMMON_FAQ, Faq, InfoSheet, usageSection } from '@stl-creator/stl-kit'
import { CHANGELOG } from './changelog'

const FAQ = [
  {
    q: 'How much weight can a stack carry?',
    a: 'The default box is calculated for a stack of four, each filled with six food cans: about 9 kg on the bottom box. By calculation the corners can take several times that. It has not been tested to breaking, so try a stack on a low shelf first.',
  },
  {
    q: 'Which boxes fit on each other?',
    a: 'Boxes and lids with the same width, length, round corners, wall thickness and room between stacked boxes. The height, holes, label and grip can differ.',
  },
  {
    q: 'What fits in the default size?',
    a: 'Six standard food cans of 400 g (about 76 mm wide and 113 mm high), three by two, when you turn off “Grip for your hand”. With the grip there is no room for the front two. The box fits on a print bed of 250 × 220 mm.',
  },
  {
    q: 'How do I lift a box when others stand close beside it?',
    a: 'By the grip in the front: a notch in the top and a recess in the bottom edge. In a stack they form one opening for your fingers. The bottom stays closed, but the recess takes up to 14 mm of the floor at the front. Need that room? Turn off “Grip for your hand”.',
  },
  {
    q: 'Can I put a box on a lid?',
    a: 'Yes. The lid has the same edge as a box, so the next box stands in it.',
  },
  {
    q: 'Boxes are too tight or too loose on each other. What now?',
    a: 'Change “Room between stacked boxes” by 0.05 or 0.1 mm. More room makes it looser.',
  },
  {
    q: 'Small things fall through the holes. What now?',
    a: 'Make the holes smaller, down to 4 mm wide and about 6 mm high. That hardly takes more filament, but prints slower. For even smaller things turn the holes off: the default box then takes about 80 g more filament. The bottom is always closed.',
  },
  ...COMMON_FAQ,
]

/** About the stackable box creator, as a drawing sheet over it. */
export function Info({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <InfoSheet
      open={open}
      onClose={onClose}
      title="About the stackable box"
      lead="A box that stacks without parts sticking out. Holes save filament, closed corners and a stiff edge carry the load. Download the STL, ready to print."
      sections={[
        {
          id: 'print-tips',
          title: 'Print tips',
          body: (
            <ul>
              <li>
                <strong>Print it as exported.</strong> The box and the lid both stand on their bottom. No supports
                needed: every slope is 45 degrees.
              </li>
              <li>
                <strong>Settings.</strong> A 0.4 mm nozzle, 0.2 mm layers, 4 walls and 15% infill. The infill only goes
                in the bottom and makes it stiff with little filament.
              </li>
              <li>
                <strong>Filament.</strong> PETG is tough and can stand some warmth. PLA is stiffer and fine in a cool
                cupboard.
              </li>
              <li>
                <strong>Box and lid one at a time.</strong> Together they need a bed of about 240 × 340 mm in the
                default size.
              </li>
              <li>
                <strong>Corners that lift.</strong> Clean the bed and add a brim. The bottom has to be flat to stand
                well on the box below. Keep “Diamond lines under the
                bottom” on for a big box: less plastic lies flat on the bed, in short lines that pull less at the corners. The edge stays closed, so the box stacks the same.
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
        { label: 'Title', value: 'Stackable box' },
        { label: 'Units', value: 'mm' },
        { label: 'License', value: 'AGPL-3.0' },
      ]}
    />
  )
}
