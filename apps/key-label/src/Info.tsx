import { COMMON_FAQ, Faq, InfoSheet, usageSection } from '@stl-creator/stl-kit'
import { CHANGELOG } from './changelog'

const FAQ = [
  {
    q: 'How do I put the paper in?',
    a: 'Cut it to the size you set. Slide it in from the key ring side, under the edges. Slide the cap in after it, narrow end first and flat side up, until its wide end meets the label. Put the key ring through both holes.',
  },
  {
    q: 'How do I take the paper out?',
    a: 'Take the label off the key ring, slide the cap out and then the paper. The key ring keeps the cap in place, so it cannot open by itself.',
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
                <strong>As exported.</strong> The label and its cap lie flat next to each other. No supports needed.
              </li>
              <li>
                <strong>Layers.</strong> Use layers of 0.2 mm or thinner, so the edges come out clean and the cap
                slides in. It fits closely: if it is tight, scrape the edges of its first layer with a
                knife.
              </li>
              <li>
                <strong>Material.</strong> PLA works. PETG is tougher on a busy key ring and in a hot car.
              </li>
              <li>
                <strong>Paper.</strong> The standard slot of 0.4 mm fits printer paper and thin card. Make it thicker for
                thick card or laminated paper. Cut the paper straight, so it does not jam.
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
