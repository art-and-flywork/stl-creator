import { COMMON_FAQ, Faq, InfoSheet, usageSection } from '@stl-creator/stl-kit'
import { CHANGELOG } from './changelog'

const FAQ = [
  {
    q: 'How do I measure the leg?',
    a: 'Measure straight across the leg, just above the floor, with a caliper if you have one. Do not measure along the floor: a leaning leg is longer there. The creator works that out for you.',
  },
  {
    q: 'How do I find out how far the leg leans?',
    a: 'Hold your phone with a level app against the narrow side of the leg. You need the angle from straight up, so 0 is a leg that does not lean. If your app shows the angle from the floor, take 90 minus that number.',
  },
  {
    q: 'Can the old plastic cap stay on the leg?',
    a: 'Yes, it is even better: it covers the sharp end of a metal tube, so that does not cut into the sole. If it sticks out, measure across the old cap.',
  },
  {
    q: 'My chair has round or square legs. Does it work?',
    a: 'Yes. Set the width and thickness to the same size. Put the corner rounding at its highest for a round leg, or low for a square one. A square leg that leans towards its corner does not fit.',
  },
  {
    q: 'Do I need a left and a right version?',
    a: 'No. Turn the cap around for a leg that leans the other way. Print one for each leg.',
  },
  {
    q: 'The cap is too loose or too tight. What now?',
    a: 'Change the grip in steps of 0.2 mm. Print one cap and try it before you print the rest.',
  },
  ...COMMON_FAQ,
]

/** About the chair leg cap creator, as a drawing sheet over it. */
export function Info({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <InfoSheet
      open={open}
      onClose={onClose}
      title="About the chair leg cap"
      lead="Measure your chair leg, set how far it leans, and download one STL. The cap stands flat on the floor, also under a leaning leg."
      sections={[
        {
          id: 'print-tips',
          title: 'Print tips',
          body: (
            <ul>
              <li>
                <strong>As exported.</strong> The cap stands on its sole. The rounded edge and the ribs need no supports
                either.
              </li>
              <li>
                <strong>Material.</strong> Use TPU, 95A or softer. Hard plastic such as PLA does not stretch over the leg
                and can scratch the floor.
              </li>
              <li>
                <strong>Strong walls.</strong> Print the walls solid and give the sole 100% infill, so it does not wear
                through.
              </li>
              <li>
                <strong>Layers.</strong> Use layers of 0.2 mm or thinner, also for the first one, so the ribs come out
                clean.
              </li>
              <li>
                <strong>Less stringing.</strong> Dry the TPU, print slowly, and print the caps one by one if your
                printer can.
              </li>
              <li>
                <strong>Keep it clean.</strong> Sand under a cap scratches too. Wipe the sole now and then.
              </li>
            </ul>
          ),
        },
        { id: 'faq', title: 'FAQ', body: <Faq items={FAQ} /> },
        usageSection(),
      ]}
      changelog={CHANGELOG}
      titleBlock={[
        { label: 'Title', value: 'Chair leg cap' },
        { label: 'Units', value: 'mm' },
        { label: 'License', value: 'AGPL-3.0' },
      ]}
    />
  )
}
