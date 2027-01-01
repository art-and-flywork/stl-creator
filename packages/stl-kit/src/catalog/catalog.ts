import chairLegCapImage from './images/chair-leg-cap.png'
import honeycombTrayImage from './images/honeycomb-tray.png'
import iceCubeTrayImage from './images/ice-cube-tray.png'
import keyLabelImage from './images/key-label.png'
import keyTagImage from './images/key-tag.png'
import keycapsImage from './images/keycaps.png'
import keychainImage from './images/keychain.png'
import markerHolderImage from './images/marker-holder.png'
import onigiriImage from './images/onigiri.png'
import singleKeycapImage from './images/single-keycap.png'
import stackableBoxImage from './images/stackable-box.png'
import storageBoxImage from './images/storage-box.png'
import vaseImage from './images/vase.png'

// Every creator in this repo, for the index page and the "more creators"
// links. One place for names, search words and addresses. In production all
// apps are one site: the index at /, each creator under its own path (the
// app's Vite `base`; scripts/assemble-site.mjs puts them together).

export interface Creator {
  id: string
  name: string
  tagline: string
  /** Extra words people might search for. */
  keywords: string[]
  /** Fixed port of the app's dev server. */
  devPort: number
  /** Path on the site in production; also the app's Vite `base`. */
  path: string
  /** Thumbnail URL (made by scripts/thumbnails.sh). */
  image: string
}

export const CREATORS: Creator[] = [
  {
    id: 'vase',
    name: 'Custom vase',
    tagline: 'A printable vase in your own shape: tall or squat, bulging or pinched.',
    keywords: ['vase', 'stl', 'flowers', 'pot', 'plant', 'home', 'decoration', '3d print'],
    devPort: 5172,
    path: '/vase/',
    image: vaseImage,
  },
  {
    id: 'onigiri',
    name: 'Onigiri rice mold',
    tagline: 'Base, ring and press in one STL — pick size, height and corners.',
    keywords: ['onigiri', 'rice', 'mold', 'sushi', 'food', 'kitchen', 'triangle', 'stl', '3d print'],
    devPort: 5174,
    path: '/onigiri/',
    image: onigiriImage,
  },
  {
    id: 'ice-cube-tray',
    name: 'Ice cube tray',
    tagline: 'Ice cubes in your own size, as many as you like. Prints without supports.',
    keywords: ['ice', 'cube', 'tray', 'mold', 'freezer', 'water', 'drinks', 'kitchen', 'petg', 'tpu', 'stl', '3d print'],
    devPort: 5179,
    path: '/ice-cube-tray/',
    image: iceCubeTrayImage,
  },
  {
    id: 'storage-box',
    name: 'Storage box with lid',
    tagline: 'A box for your drawer in your own size, with its contents written on the lid.',
    keywords: ['storage', 'box', 'lid', 'drawer', 'container', 'organizer', 'kitchen', 'pantry', 'label', 'text', 'stl', '3d print'],
    devPort: 5177,
    path: '/storage-box/',
    image: storageBoxImage,
  },
  {
    id: 'stackable-box',
    name: 'Stackable box',
    tagline: 'A light, strong box that stacks, in your own size, with an optional lid.',
    keywords: ['stackable', 'stacking', 'storage', 'box', 'crate', 'bin', 'lid', 'container', 'organizer', 'pantry', 'kitchen', 'cans', 'hobby', 'label', 'hexagon', 'stl', '3d print'],
    devPort: 5184,
    path: '/stackable-box/',
    image: stackableBoxImage,
  },
  {
    id: 'honeycomb-tray',
    name: 'Honeycomb wall tray',
    tagline: 'A tray with clips for the honeycomb storage wall, in your own width, height and depth.',
    keywords: ['honeycomb', 'wall', 'storage', 'tray', 'box', 'bin', 'holder', 'organizer', 'hexagon', 'stl', '3d print'],
    devPort: 5175,
    path: '/honeycomb-tray/',
    image: honeycombTrayImage,
  },
  {
    id: 'marker-holder',
    name: 'Angled marker holder',
    tagline: 'Markers at an angle, on your desk or slid onto the honeycomb storage wall.',
    keywords: ['marker', 'pen', 'pencil', 'holder', 'stand', 'angle', 'desk', 'organizer', 'honeycomb', 'wall', 'storage', 'stl', '3d print'],
    devPort: 5176,
    path: '/marker-holder/',
    image: markerHolderImage,
  },
  {
    id: 'chair-leg-cap',
    name: 'Chair leg cap',
    tagline: 'A soft TPU cap that saves your floor, for straight and leaning chair legs.',
    keywords: ['chair', 'leg', 'foot', 'feet', 'cap', 'floor', 'protector', 'scratch', 'furniture', 'table', 'stool', 'home', 'tpu', 'stl', '3d print'],
    devPort: 5182,
    path: '/chair-leg-cap/',
    image: chairLegCapImage,
  },
  {
    id: 'keychain',
    name: 'Name keychain',
    tagline: 'Your name as a printable tag, in a font of your choice, with a hole for a key ring.',
    keywords: ['keychain', 'name', 'tag', 'label', 'text', 'gift', 'stl', '3d print'],
    devPort: 5173,
    path: '/keychain/',
    image: keychainImage,
  },
  {
    id: 'key-tag',
    name: 'Key tag with text',
    tagline: 'A printed key tag with raised text and edge, in two colours with one filament change.',
    keywords: ['key', 'label', 'tag', 'ring', 'fob', 'keychain', 'text', 'two-colour', 'color', 'stl', '3d print'],
    devPort: 5183,
    path: '/key-tag/',
    image: keyTagImage,
  },
  {
    id: 'key-label',
    name: 'Key tag for paper',
    tagline: 'A key tag that holds a paper name card, in your own size, with a closed or open back.',
    keywords: ['key', 'label', 'tag', 'ring', 'fob', 'keychain', 'paper', 'insert', 'window', 'name', 'stl', '3d print'],
    devPort: 5181,
    path: '/key-label/',
    image: keyLabelImage,
  },
  {
    id: 'keycaps',
    name: 'Sofle keycap set',
    tagline: 'Sculpted keycaps for a whole Sofle keyboard, with your own legends.',
    keywords: ['keycaps', 'keyboard', 'mechanical', 'sofle', 'split', 'set', 'legend', 'sculpted', 'stl', '3d print'],
    devPort: 5171,
    path: '/keycaps/',
    image: keycapsImage,
  },
  {
    id: 'single-keycap',
    name: 'Single keycap',
    tagline: 'One sculpted keycap with your own legend, for MX-style switches.',
    keywords: ['keycap', 'key', 'keyboard', 'mechanical', 'mx', 'cherry', 'spare', 'legend', 'sculpted', 'stl', '3d print'],
    devPort: 5178,
    path: '/single-keycap/',
    image: singleKeycapImage,
  },
]

/** The index page itself. */
export const INDEX = { devPort: 5170, path: '/' }

/** Each app runs on its own port during development. */
export function creatorUrl(c: { devPort: number; path: string }, dev: boolean = import.meta.env.DEV): string {
  return dev ? `http://localhost:${c.devPort}${c.path}` : c.path
}

export function indexUrl(dev: boolean = import.meta.env.DEV): string {
  return creatorUrl(INDEX, dev)
}

/** Creators that contain every word of the query in their name, tagline or keywords. */
export function searchCreators(list: Creator[], query: string): Creator[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  return list.filter((c) => {
    const text = [c.name, c.tagline, ...c.keywords].join(' ').toLowerCase()
    return words.every((word) => text.includes(word))
  })
}
