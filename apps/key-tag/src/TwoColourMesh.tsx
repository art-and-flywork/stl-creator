import { PLASTIC } from '@stl-creator/stl-kit'
import { useMemo } from 'react'
import { type BufferGeometry, Color, MeshStandardMaterial } from 'three'

/** Second filament: everything raised. */
const RAISED = '#26313f'

/** Height where the raised parts start: the highest flat face below the top. */
function swapHeight(geometry: BufferGeometry): number {
  const { array } = geometry.getAttribute('position')
  const top = geometry.boundingBox?.max.z ?? 0
  let height = 0
  for (let i = 2; i < array.length; i += 3) if (array[i] > height && array[i] < top - 0.01) height = array[i]
  return height
}

/**
 * The tag as it looks after a filament change. The colour goes by height, not by
 * face: the outer wall runs through both colours. Read from the model itself, so it
 * is also right while a new one renders.
 */
export function TwoColourMesh({ geometry }: { geometry: BufferGeometry }) {
  const material = useMemo(() => {
    const plastic = new MeshStandardMaterial({ color: PLASTIC, roughness: 0.55, metalness: 0 })
    const swap = { value: swapHeight(geometry) }
    const raised = { value: new Color(RAISED) }
    plastic.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, { swapHeight: swap, raisedColour: raised })
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying float vHeight;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvHeight = position.z;')
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying float vHeight;\nuniform float swapHeight;\nuniform vec3 raisedColour;')
        .replace(
          '#include <color_fragment>',
          '#include <color_fragment>\nif (vHeight > swapHeight + 0.01) diffuseColor.rgb = raisedColour;',
        )
    }
    return plastic
  }, [geometry])

  return <mesh geometry={geometry} material={material} />
}
