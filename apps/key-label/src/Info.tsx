import { COMMON_FAQ, Faq, InfoSheet, usageSection } from '@stl-creator/stl-kit'
import { CHANGELOG } from './changelog'

const FAQ = [
  {
    q: 'How do I put the paper in?',
    a: 'Cut it to the size you set. Slide it in from the key ring side, down the slope and under the edges, until its end drops behind the small step.',
  },
  {
    q: 'How do I take the paper out?',
    a: 'Lift the end near the key ring over the small step with your nail and slide it out. With an open back you can also push it from behind.',
  },
  {
    q: 'Closed or open back?',
    a: 'A closed back protects the paper. With an open back you can write on both sides of the paper and use either side of the label as the front.',
  },
  {
    q: 'Can I protect the paper?',
    a: 'Yes. Cut a piece of clear plastic sheet to the same size and put it on top of the paper, or cover the paper with clear tape first.',
  },
  ...COMMON_FAQ,
]

/** About the key label creator, as a drawing sheet over it. */
export function Info({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <InfoSheet
      open={open}
      onClose={onClose}
      title="About the key label"
      lead="Set the size of your paper, choose a closed or open back, and pick the hole for your key ring. Download one STL, ready to print."
      sections={[
        {
          id: 'print-tips',
          title: 'Print tips',
          body: (
            <ul>
              <li>
                <strong>As exported.</strong> The label lies flat on its back. No supports needed.
              </li>
              <li>
                <strong>Layers.</strong> Use layers of 0.2 mm or thinner, so the edges that hold the paper come out
                clean.
              </li>
              <li>
                <strong>Material.</strong> PLA works. PETG is tougher on a busy key ring and in a hot car.
              </li>
              <li>
                <strong>Paper.</strong> Normal printer paper and thin card slide in. Cut it straight, so it does not jam.
              </li>
            </ul>
          ),
        },
        { id: 'faq', title: 'FAQ', body: <Faq items={FAQ} /> },
        usageSection(),
      ]}
      changelog={CHANGELOG}
      titleBlock={[
        { label: 'Title', value: 'Key label for paper' },
        { label: 'Units', value: 'mm' },
        { label: 'License', value: 'AGPL-3.0' },
      ]}
    />
  )
}
