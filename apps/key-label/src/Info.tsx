import { COMMON_FAQ, Faq, InfoSheet, usageSection } from '@stl-creator/stl-kit'
import { CHANGELOG } from './changelog'

const FAQ = [
  {
    q: 'How do I get the paper to the right size?',
    a: 'Tick “Add a paper cutter” and print it with the label. You need only one for each paper size, so untick it for your next labels. Write or print your text first. Lay the paper on a piece of corrugated cardboard and put the cutter on it, teeth down, with your text in the middle of the window. Press firmly all around, one bit at a time, and tear the paper along the holes. For a cleaner edge, hold the cutter down and run a craft knife along the inside of the window, with your fingers out of its way.',
  },
  {
    q: 'How do I put the paper in?',
    a: 'Cut it to the size you set, for example with the paper cutter. Slide it in from the key ring side, under the edges. Slide the cap in after it, narrow end first and flat side up, until its wide end meets the label. Put the key ring through both holes.',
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
                <strong>Layers.</strong> Use layers of 0.12 mm and good cooling, so the sloping edges over the paper come out clean and the cap
                slides in. It fits tightly on purpose, most of all at the end. If it is too tight or too loose, change the slide
                tolerance a little.
              </li>
              <li>
                <strong>Paper cutter.</strong> Print it as exported, teeth up, with layers of 0.2 mm or thinner and a
                nozzle of 0.4 mm or smaller. PLA is best here: it is stiff and keeps the teeth sharp. Remove any strings
                between the teeth.
              </li>
              <li>
                <strong>Material.</strong> PLA works. PETG is tougher on a busy key ring and in a hot car.
              </li>
              <li>
                <strong>Paper.</strong> The standard paper thickness of 0.4 mm fits printer paper and thin card. Make it thicker for
                thick card or laminated paper. Cut the paper straight, so it does not jam.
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
              The handwritten note in the 3D view is set in{' '}
              <a href="https://fonts.google.com/specimen/Nothing+You+Could+Do">Nothing You Could Do</a> by Kimberly
              Geswein (SIL Open Font License 1.1).
            </p>
          ),
        },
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
