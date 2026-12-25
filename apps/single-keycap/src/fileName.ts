import type { Params } from '@stl-creator/keycap-kit'

/** File name for the download, e.g. "F-row2.stl". */
export function fileName({ legend_text, row }: Pick<Params, 'legend_text' | 'row'>): string {
  const legend = legend_text.replace(/[^\w-]+/g, '') || (legend_text ? 'symbol' : 'blank')
  return `${legend}-row${row}.stl`
}
