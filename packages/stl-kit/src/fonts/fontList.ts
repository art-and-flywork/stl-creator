// The fonts visitors can choose from: a short list of Google Fonts that are easy
// to read on a print, plus the default font of every creator. Weights and styles
// are those of the Fontsource packages (latin). Saved settings and shared links
// can hold other fonts; those keep working (see FontPicker).

export interface FontFamily {
  /** Fontsource id. */
  id: string
  family: string
  weights: number[]
  italic: boolean
}

export interface FontGroup {
  name: string
  /** CSS generic family, for as long as the font itself isn't there. */
  generic: string
  fonts: FontFamily[]
}

export const FONT_GROUPS: FontGroup[] = [
  {
    name: 'Sans serif',
    generic: 'sans-serif',
    fonts: [
      { id: 'fredoka', family: 'Fredoka', weights: [300, 400, 500, 600, 700], italic: false },
      { id: 'nunito', family: 'Nunito', weights: [200, 300, 400, 500, 600, 700, 800, 900, 1000], italic: true },
      { id: 'poppins', family: 'Poppins', weights: [100, 200, 300, 400, 500, 600, 700, 800, 900], italic: true },
      { id: 'montserrat', family: 'Montserrat', weights: [100, 200, 300, 400, 500, 600, 700, 800, 900], italic: true },
      { id: 'roboto', family: 'Roboto', weights: [100, 200, 300, 400, 500, 600, 700, 800, 900], italic: true },
      { id: 'open-sans', family: 'Open Sans', weights: [300, 400, 500, 600, 700, 800], italic: true },
      { id: 'lexend', family: 'Lexend', weights: [100, 200, 300, 400, 500, 600, 700, 800, 900], italic: false },
      { id: 'quicksand', family: 'Quicksand', weights: [300, 400, 500, 600, 700], italic: false },
      { id: 'rubik', family: 'Rubik', weights: [300, 400, 500, 600, 700, 800, 900], italic: true },
      { id: 'oswald', family: 'Oswald', weights: [200, 300, 400, 500, 600, 700], italic: false },
      { id: 'bebas-neue', family: 'Bebas Neue', weights: [400], italic: false },
      { id: 'comfortaa', family: 'Comfortaa', weights: [300, 400, 500, 600, 700], italic: false },
    ],
  },
  {
    name: 'Monospace',
    generic: 'monospace',
    fonts: [
      { id: 'noto-sans-mono', family: 'Noto Sans Mono', weights: [100, 200, 300, 400, 500, 600, 700, 800, 900], italic: false },
      { id: 'jetbrains-mono', family: 'JetBrains Mono', weights: [100, 200, 300, 400, 500, 600, 700, 800], italic: true },
      { id: 'roboto-mono', family: 'Roboto Mono', weights: [100, 200, 300, 400, 500, 600, 700], italic: true },
      { id: 'ibm-plex-mono', family: 'IBM Plex Mono', weights: [100, 200, 300, 400, 500, 600, 700], italic: true },
      { id: 'space-mono', family: 'Space Mono', weights: [400, 700], italic: true },
      { id: 'courier-prime', family: 'Courier Prime', weights: [400, 700], italic: true },
    ],
  },
  {
    name: 'Handwriting',
    generic: 'cursive',
    fonts: [
      { id: 'playwrite-nl', family: 'Playwrite NL', weights: [100, 200, 300, 400], italic: false },
      { id: 'patrick-hand', family: 'Patrick Hand', weights: [400], italic: false },
      { id: 'kalam', family: 'Kalam', weights: [300, 400, 700], italic: false },
      { id: 'caveat', family: 'Caveat', weights: [400, 500, 600, 700], italic: false },
      { id: 'caveat-brush', family: 'Caveat Brush', weights: [400], italic: false },
      { id: 'permanent-marker', family: 'Permanent Marker', weights: [400], italic: false },
      { id: 'pacifico', family: 'Pacifico', weights: [400], italic: false },
      { id: 'lobster', family: 'Lobster', weights: [400], italic: false },
      { id: 'dancing-script', family: 'Dancing Script', weights: [400, 500, 600, 700], italic: false },
    ],
  },
  {
    name: 'Serif',
    generic: 'serif',
    fonts: [
      { id: 'roboto-slab', family: 'Roboto Slab', weights: [100, 200, 300, 400, 500, 600, 700, 800, 900], italic: false },
      { id: 'merriweather', family: 'Merriweather', weights: [300, 400, 500, 600, 700, 800, 900], italic: true },
      { id: 'playfair-display', family: 'Playfair Display', weights: [400, 500, 600, 700, 800, 900], italic: true },
    ],
  },
]

export const FONTS: FontFamily[] = FONT_GROUPS.flatMap((group) => group.fonts)

/** Another family in the weight and style closest to the current choice. */
export function switchFamily(font: FontFamily, { weight, italic }: { weight: number; italic: boolean }) {
  const closest = font.weights.reduce((best, w) => (Math.abs(w - weight) < Math.abs(best - weight) ? w : best))
  return { id: font.id, family: font.family, weight: closest, italic: italic && font.italic }
}

/** Stylesheet with only the letters of the font names, to show each name in its own font. */
export function namePreviewUrl(): string {
  const families = FONTS.map(({ family }) => `family=${family.replaceAll(' ', '+')}`)
  const letters = [...new Set(FONTS.map((f) => f.family).join(''))].sort().join('')
  return `https://fonts.googleapis.com/css2?${families.join('&')}&text=${encodeURIComponent(letters)}&display=swap`
}
