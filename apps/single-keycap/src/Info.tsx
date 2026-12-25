import { KEYCAP_FAQ, KeycapCredits, keycapSections } from '@stl-creator/keycap-kit'
import { COMMON_FAQ, Faq, InfoSheet, usageSection } from '@stl-creator/stl-kit'
import { CHANGELOG } from './changelog'

const FAQ = [
  ...KEYCAP_FAQ,
  {
    q: 'Can I make keycaps for my keyboard?',
    a: 'Yes, if it has MX-style switches: pick a row and a length for each key. For a Sofle, the Sofle keycap set creator makes all keys at once.',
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
      title="About the single keycap creator"
      lead="This creator makes one 3D-printable keycap in a sculpted profile. Type a legend, pick a font, change the shape, check the result in 3D and download an STL for your slicer."
      sections={[
        ...keycapSections('key'),
        { id: 'faq', title: 'FAQ', body: <Faq items={FAQ} /> },
        usageSection(),
        { id: 'made-with', title: 'Made with', body: <KeycapCredits mode="key" /> },
      ]}
      changelog={CHANGELOG}
      titleBlock={[
        { label: 'Title', value: 'Single keycap' },
        { label: 'Profile', value: 'Sculpted, per row' },
        { label: 'Units', value: 'mm' },
        { label: 'License', value: 'CC BY-NC 4.0' },
      ]}
    />
  )
}
