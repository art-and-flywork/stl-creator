import { COMMON_FAQ, Faq, InfoSheet, usageSection } from '@stl-creator/stl-kit'
import { CHANGELOG } from './changelog'

const FAQ = [
  {
    q: 'PETG or TPU?',
    a: 'TPU bends, so you push each ice cube out from below. PETG is stiffer: twist the tray gently, or hold the bottom under the tap for a moment.',
  },
  {
    q: 'Is the ice exactly the size I set?',
    a: 'At the top, yes. Every ice cube gets a little narrower toward the bottom, so it lets go of the tray.',
  },
  {
    q: 'How far do I fill it?',
    a: 'Up to the top of the walls between the ice cubes. The outer edge is 3 mm higher, because water grows about 9% when it freezes.',
  },
  ...COMMON_FAQ,
]

/** About the ice cube tray creator, as a drawing sheet over it. */
export function Info({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <InfoSheet
      open={open}
      onClose={onClose}
      title="About the ice cube tray"
      lead="Set the width, length and height of one ice cube, and how many you want in each direction. Download one STL, ready to print."
      sections={[
        {
          id: 'print-tips',
          title: 'Print tips',
          body: (
            <ul>
              <li>
                <strong>As exported.</strong> The tray stands with its open side up. No supports needed.
              </li>
              <li>
                <strong>Watertight.</strong> The walls are 1.2 mm: three lines of a 0.4 mm nozzle. Print them with 3
                walls and 100% infill, and a little hotter or slower than usual if water seeps through.
              </li>
              <li>
                <strong>Small feet.</strong> Every cup stands on its own bottom. Clean the bed well, and add a brim
                for tall, narrow ice cubes.
              </li>
              <li>
                <strong>Food contact.</strong> Use a filament that its maker sells as food safe. Layer lines hold on
                to dirt, so wash the tray by hand after use and replace it when it no longer comes clean.
              </li>
            </ul>
          ),
        },
        { id: 'faq', title: 'FAQ', body: <Faq items={FAQ} /> },
        usageSection(),
      ]}
      changelog={CHANGELOG}
      titleBlock={[
        { label: 'Title', value: 'Ice cube tray' },
        { label: 'Units', value: 'mm' },
        { label: 'License', value: 'AGPL-3.0' },
      ]}
    />
  )
}
