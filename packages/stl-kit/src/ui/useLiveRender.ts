import { useEffect, useRef, useState } from 'react'
import { Renderer, Superseded } from '../render/renderer'
import type { RenderStatus } from './StatusLine'

interface Options {
  spawnWorker: () => Worker
  file: string
  defines: string[]
  font?: Uint8Array
  /** False while something the render needs (a font) is still loading. */
  ready?: boolean
  /** Loader text, e.g. "Rendering the vase". */
  label: string
  /** Added to the warnings of every finished render. */
  warnings?: string[]
  /** Show OpenSCAD's own warnings too (jargon for visitors; on in development). */
  modelWarnings?: boolean
  /** Which kind of model this is, for the Viewer and the loader; comes back as `shownFrameKey` with its model. */
  frameKey?: string
  /** A guess for the first render of a `frameKey`, for the loader (ms). */
  expectedMs?: number
  /** Show the large loader in the middle, for models that take seconds. */
  big?: boolean
}

/** Re-renders shortly after the last change; the latest settings win. */
export function useLiveRender({
  spawnWorker,
  file,
  defines,
  font,
  ready = true,
  label,
  warnings = [],
  modelWarnings = import.meta.env.DEV,
  frameKey = '',
  expectedMs,
  big = false,
}: Options) {
  const [model, setModel] = useState<{ stl: ArrayBuffer; key: string; frameKey: string } | null>(null)
  const [status, setStatus] = useState<RenderStatus>({ kind: 'idle' })
  const renderer = useRef<Renderer | null>(null)
  const lastMs = useRef(1000)
  const msByFrame = useRef<Record<string, number>>({})
  const run = useRef(0)
  const key = JSON.stringify(defines)
  const extra = JSON.stringify(warnings)

  useEffect(() => {
    if (!ready) return
    renderer.current ??= new Renderer(spawnWorker)
    const timer = setTimeout(() => {
      setStatus({
        kind: 'rendering',
        label,
        expectedMs: msByFrame.current[frameKey] ?? expectedMs ?? lastMs.current,
        run: ++run.current,
        big,
      })
      renderer.current!.render({ file, defines: JSON.parse(key), font }).then(
        (result) => {
          lastMs.current = result.ms
          msByFrame.current[frameKey] = result.ms
          setModel({ stl: result.stl, key, frameKey })
          setStatus({
            kind: 'done',
            ms: result.ms,
            triangles: (result.stl.byteLength - 84) / 50,
            warnings: [...JSON.parse(extra), ...(modelWarnings ? result.logs.filter((l) => l.startsWith('WARNING')) : [])],
          })
        },
        (error: Error & { logs?: string[] }) => {
          if (error instanceof Superseded) return
          setStatus({ kind: 'error', message: error.message, logs: error.logs ?? [] })
        },
      )
    }, 120)
    return () => clearTimeout(timer)
  }, [spawnWorker, file, key, font, ready, label, extra, modelWarnings, frameKey, expectedMs, big])

  /** One render on the side, e.g. of parts to download that are not on screen. */
  const renderOnce = async (once: string[]): Promise<ArrayBuffer | null> => {
    renderer.current ??= new Renderer(spawnWorker)
    try {
      return (await renderer.current.render({ file, defines: once, font })).stl
    } catch (error) {
      if (!(error instanceof Superseded)) {
        const { message, logs = [] } = error as Error & { logs?: string[] }
        setStatus({ kind: 'error', message, logs })
      }
      return null
    }
  }

  return {
    stl: model?.stl ?? null,
    shownFrameKey: model?.frameKey ?? frameKey,
    status,
    // also while `stl` is still the model of earlier settings, so that one can't be downloaded
    busy: !ready || status.kind === 'rendering' || model?.key !== key,
    renderOnce,
  }
}
