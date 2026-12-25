import { KEYCAP_FAQ, KeycapCredits, keycapSections } from '@stl-creator/keycap-kit'
import { COMMON_FAQ, Faq, InfoSheet, usageSection } from '@stl-creator/stl-kit'
import { CHANGELOG } from './changelog'

const FAQ = [
  ...KEYCAP_FAQ,
  {
    q: 'Can I make keycaps for another keyboard?',
    a: 'The set is only laid out for the Sofle for now. For another keyboard, make the keys one by one with the single keycap creator.',
  },
  ...COMMON_FAQ,
]

interface Props {
  open: boolean
  onClose: () => void
}

/** About this keycap creator, as a drawing sheet over it. */
export function Info({ open, onClose }: Props) {
  return (
    <InfoSheet
      open={open}
      onClose={onClose}
      title="About the Sofle keycap set"
      lead="This creator makes a whole set of 3D-printable keycaps for the Sofle split keyboard, in a sculpted profile. Type your legends, pick a font, change the shape, check the result in 3D and download an STL for your slicer."
      sections={[
        ...keycapSections('set'),
        { id: 'faq', title: 'FAQ', body: <Faq items={FAQ} /> },
        usageSection(),
        { id: 'made-with', title: 'Made with', body: <KeycapCredits mode="set" /> },
      ]}
      changelog={CHANGELOG}
      titleBlock={[
        { label: 'Title', value: 'Sofle keycap set' },
        { label: 'Profile', value: 'Sculpted, per row' },
        { label: 'Units', value: 'mm' },
        { label: 'License', value: 'CC BY-NC 4.0' },
      ]}
    />
  )
}
